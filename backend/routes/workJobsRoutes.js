import express from "express";
import JobListing from "../models/work/JobListing.js";
import PersonalDocument from "../models/work/PersonalDocument.js";
import WorkProfile from "../models/work/WorkProfile.js";
import User from "../models/User.js";
import {
  sendWorkJobApplicationEmail,
  sendWorkJobPublishedEmail,
  sendWorkNewJobAvailableEmail,
} from "../services/workEmailNotificationService.js";
import { authenticateToken, attachUser } from "../middleware/authMiddleware.js";
import {
  createWorkJobApplicationNotification,
  createWorkJobPublishedNotification,
  createWorkNewJobAvailableNotification,
} from "../services/workInAppNotificationService.js";

const router = express.Router();

function getUserId(req) {
  return req.user?._id || req.user?.id || null;
}

function cleanString(value, fallback = "") {
  return String(value || fallback).trim();
}

function cleanNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

/* TM_WORK_JOBS_PROFILE_LINK_V1 */
function cleanObjectIdLike(value) {
  const s = cleanString(value).trim();
  return /^[0-9a-fA-F]{24}$/.test(s) ? s : "";
}

async function ensureEmployerWorkProfile(req, employerUserId) {
  const uid = cleanObjectIdLike(employerUserId);
  if (uid.length === 0) return null;

  const email = cleanString(req?.user?.email || "").toLowerCase().slice(0, 180);
  const displayName = cleanString(req?.user?.displayName || req?.user?.name || "", 160);

  return WorkProfile.findOneAndUpdate(
    { userId: uid },
    {
      $set: { email },
      $setOnInsert: {
        userId: uid,
        displayName,
        availability: "HIRES",
        visibility: "PUBLIC",
      },
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  ).lean();
}
/* /TM_WORK_JOBS_PROFILE_LINK_V1 */

/* TM_WORK_NEW_JOB_BROADCAST_E2E_V1 */
function workEmailNotificationsAllowed(profile, key = "newJobs") {
  const meta = profile?.meta && typeof profile.meta === "object" ? profile.meta : {};
  const cfg = meta.emailNotifications && typeof meta.emailNotifications === "object"
    ? meta.emailNotifications
    : {};
  if (cfg.enabled === false) return false;
  if (cfg[key] === false) return false;
  return true;
}

async function notifyWorkProfilesAboutNewJob({ job, employerUserId }) {
  const employerId = String(employerUserId || "").trim();
  const recipients = await WorkProfile.find({
    email: { $type: "string", $ne: "" },
    visibility: { $in: ["PUBLIC", "CONTACTS"] },
    availability: { $in: ["OPEN", "FREELANCE"] },
    ...(employerId ? { userId: { $ne: employerId } } : {}),
  })
    .select("email displayName userId availability visibility meta")
    .sort({ updatedAt: -1 })
    .limit(80)
    .lean();

  let sent = 0;
  let skipped = 0;
  let failed = 0;
  const seen = new Set();

  for (const profile of recipients) {
    const email = cleanString(profile?.email || "").toLowerCase();
    if (!email || seen.has(email)) {
      skipped += 1;
      continue;
    }
    seen.add(email);

    if (!workEmailNotificationsAllowed(profile, "newJobs")) {
      skipped += 1;
      continue;
    }

    try {
      await sendWorkNewJobAvailableEmail({
        to: email,
        job,
        recipientName: cleanString(profile?.displayName || "", 160),
      });

      await createWorkNewJobAvailableNotification({
        profile,
        job,
        actorUserId: employerUserId,
      });
      sent += 1;
    } catch (mailErr) {
      failed += 1;
      console.warn("[WORK_EMAIL] new job broadcast recipient failed:", {
        email,
        jobId: String(job?._id || ""),
        error: mailErr?.message || String(mailErr),
      });
    }
  }

  console.log("[WORK_EMAIL] new job broadcast done", {
    jobId: String(job?._id || ""),
    recipients: recipients.length,
    sent,
    skipped,
    failed,
  });

  return { recipients: recipients.length, sent, skipped, failed };
}
/* /TM_WORK_NEW_JOB_BROADCAST_E2E_V1 */

// =======================
// GET JOB LIST
// =======================
router.get("/", async (req, res, next) => {
  try {
    const items = await JobListing.find({
      status: "active",
    })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return res.json({ ok: true, items });
  } catch (err) {
    next(err);
  }
});

// =======================
// GET JOB APPLICATIONS (firma)
// =======================
router.get("/:id/applications", authenticateToken, attachUser, async (req, res, next) => {
  try {
    const employerUserId = getUserId(req);
    if (!employerUserId) {
      return res.status(401).json({ ok: false, message: "Nejprve se přihlas." });
    }

    const job = await JobListing.findOne({
      _id: req.params.id,
      employerUserId,
    }).lean();

    if (!job) {
      return res.status(404).json({ ok: false, message: "Nabídka nebyla nalezena nebo k ní nemáš přístup." });
    }

    /* TM_WORK_JOB_APPLICATIONS_LEGACY_FETCH_FIX_V1 */
    const items = await PersonalDocument.find({
      jobListingId: req.params.id,
      direction: "candidate_to_employer",
      archivedAt: null,
      visibility: "private",
    })
      .sort({ createdAt: -1 })
      .limit(300)
      .lean();

    return res.json({
      ok: true,
      job,
      items: items.map((item) => ({
        ...item,
        employerUserId: item.employerUserId || employerUserId,
        jobTitle: item.jobTitle || job.title || "",
        company: item.company || job.company || "",
      })),
    });
    /* /TM_WORK_JOB_APPLICATIONS_LEGACY_FETCH_FIX_V1 */
  } catch (err) {
    next(err);
  }
});

// =======================
// APPLY TO JOB (candidate)
// =======================
/* TM_WORK_JOB_APPLY_ROUTE_V1 */
router.post("/:id/apply", authenticateToken, attachUser, async (req, res, next) => {
  try {
    const candidateUserId = getUserId(req);
    if (!candidateUserId) {
      return res.status(401).json({ ok: false, message: "Nejprve se přihlas." });
    }

    const job = await JobListing.findOne({
      _id: req.params.id,
      status: "active",
    }).lean();

    if (!job) {
      return res.status(404).json({ ok: false, message: "Pracovní nabídka nebyla nalezena nebo už není aktivní." });
    }

    const body = req.body || {};
    const message = cleanString(body.message).slice(0, 50000);
    const candidateEmail = cleanString(body.candidateEmail || req.user?.email).toLowerCase().slice(0, 180);

    const application = await PersonalDocument.create({
      ownerUserId: candidateUserId,
      type: "work_document",
      title: cleanString(body.title, `Reakce na nabídku – ${job.title || "Pracovní nabídka"}`).slice(0, 180),
      format: "json",
      content: {
        source: "work_job_apply",
        jobListingId: String(job._id || req.params.id),
        jobTitle: job.title || "",
        company: job.company || "",
        candidateSnapshot: body.candidate || {},
        cvDocumentId: cleanString(body.cvDocumentId).slice(0, 80),
        motivationDocumentId: cleanString(body.motivationDocumentId).slice(0, 80),
      },
      plainText: message,
      direction: "candidate_to_employer",
      status: "sent",
      jobListingId: job._id,
      candidateUserId,
      employerUserId: job.employerUserId || null,
      candidateEmail,
      employerEmail: cleanString(body.employerEmail || "").toLowerCase().slice(0, 180),
      jobTitle: cleanString(job.title).slice(0, 180),
      company: cleanString(job.company).slice(0, 180),
      message,
      visibility: "private",
    });

    await JobListing.updateOne(
      { _id: job._id },
      { $inc: { applicantsCount: 1 } },
    );

    /* TM_WORK_JOB_APPLY_EMAIL_NOTIFY_V1 */
    try {
      const employer = job.employerUserId
        ? await User.findById(job.employerUserId)
            .select("email displayName companyName")
            .lean()
        : null;

      const employerEmail = cleanString(employer?.email || "").toLowerCase();
      if (employerEmail) {
        await sendWorkJobApplicationEmail({
          to: employerEmail,
          job,
          application,
          candidate: {
            email: candidateEmail,
            displayName:
              cleanString(req.user?.displayName || req.user?.name || "") ||
              cleanString(body.candidate?.displayName || body.candidate?.name || ""),
          },
        });
      } else {
        console.warn("[WORK_EMAIL] employer email missing for job application", {
          jobId: String(job._id || req.params.id),
          employerUserId: String(job.employerUserId || ""),
        });
      }
    } catch (mailErr) {
      console.warn("[WORK_EMAIL] job application email failed:", mailErr?.message || mailErr);
    }
    /* /TM_WORK_JOB_APPLY_EMAIL_NOTIFY_V1 */

    /* TM_WORK_INAPP_JOB_APPLICATION_NOTIFY_V1 */
    try {
      const employer = job.employerUserId
        ? await User.findById(job.employerUserId)
            .select("email displayName companyName")
            .lean()
        : null;

      if (employer?._id) {
        await createWorkJobApplicationNotification({
          employer,
          job,
          application,
          candidate: {
            userId: candidateUserId,
            email: candidateEmail,
            displayName:
              cleanString(req.user?.displayName || req.user?.name || "") ||
              cleanString(body.candidate?.displayName || body.candidate?.name || ""),
          },
        });
      }
    } catch (notifErr) {
      console.warn("[WORK_NOTIFY] job application notification failed:", notifErr?.message || notifErr);
    }
    /* /TM_WORK_INAPP_JOB_APPLICATION_NOTIFY_V1 */

    return res.status(201).json({ ok: true, item: application });
  } catch (err) {
    next(err);
  }
});
/* /TM_WORK_JOB_APPLY_ROUTE_V1 */

/* TM_WORK_JOBS_EMPLOYER_SAAS_V1 */
router.get("/me", authenticateToken, attachUser, async (req, res, next) => {
  try {
    const employerUserId = getUserId(req);
    if (!employerUserId) {
      return res.status(401).json({ ok: false, message: "Nejprve se přihlas." });
    }

    const status = cleanString(req.query?.status || "all").toLowerCase();
    const query = { employerUserId };
    if (["draft", "active", "closed"].includes(status)) query.status = status;

    const items = await JobListing.find(query)
      .sort({ updatedAt: -1, createdAt: -1 })
      .limit(300)
      .lean();

    return res.json({ ok: true, items });
  } catch (err) {
    next(err);
  }
});

router.patch("/:id/status", authenticateToken, attachUser, async (req, res, next) => {
  try {
    const employerUserId = getUserId(req);
    if (!employerUserId) {
      return res.status(401).json({ ok: false, message: "Nejprve se přihlas." });
    }

    const status = cleanString(req.body?.status).toLowerCase();
    if (!["draft", "active", "closed"].includes(status)) {
      return res.status(400).json({ ok: false, message: "Neplatný stav nabídky." });
    }

    const item = await JobListing.findOneAndUpdate(
      { _id: req.params.id, employerUserId },
      { $set: { status } },
      { new: true },
    ).lean();

    if (!item) {
      return res.status(404).json({ ok: false, message: "Nabídka nebyla nalezena nebo k ní nemáš přístup." });
    }

    return res.json({ ok: true, item });
  } catch (err) {
    next(err);
  }
});
/* /TM_WORK_JOBS_EMPLOYER_SAAS_V1 */

/* TM_WORK_PUBLIC_JOBS_BY_USER_V1 */
router.get("/by-user/:userId", async (req, res, next) => {
  try {
    const employerUserId = cleanObjectIdLike(req.params.userId);
    if (employerUserId.length === 0) {
      return res.status(400).json({ ok: false, message: "Neplatné ID profilu." });
    }

    const items = await JobListing.find({
      employerUserId,
      status: "active",
    })
      .sort({ updatedAt: -1, createdAt: -1 })
      .limit(100)
      .lean();

    return res.json({ ok: true, items });
  } catch (err) {
    next(err);
  }
});
/* /TM_WORK_PUBLIC_JOBS_BY_USER_V1 */

// =======================
// GET JOB DETAIL
// =======================
router.get("/:id", async (req, res, next) => {
  try {
    const item = await JobListing.findById(req.params.id).lean();

    if (!item) {
      return res.status(404).json({ ok: false, message: "Job nebyl nalezen." });
    }

    return res.json({ ok: true, item });
  } catch (err) {
    next(err);
  }
});

// =======================
// CREATE JOB (firma)
// =======================
router.post("/", authenticateToken, attachUser, async (req, res, next) => {
  try {
    const employerUserId = getUserId(req);
    if (!employerUserId) {
      return res.status(401).json({ ok: false, message: "Nejprve se přihlas." });
    }

    const body = req.body || {};

    /* TM_WORK_JOB_CREATE_ENSURE_PROFILE_V1 */
    await ensureEmployerWorkProfile(req, employerUserId);
    /* /TM_WORK_JOB_CREATE_ENSURE_PROFILE_V1 */

    const job = await JobListing.create({
      employerUserId,
      title: cleanString(body.title).slice(0, 180),
      description: cleanString(body.description).slice(0, 20000),
      company: cleanString(body.company).slice(0, 180),
      logoUrl: cleanString(body.logoUrl || body.companyLogo || body.employerLogo).slice(0, 600),
      location: cleanString(body.location).slice(0, 180),
      salaryFrom: cleanNumber(body.salaryFrom),
      salaryTo: cleanNumber(body.salaryTo),
      jobType: cleanString(body.jobType, "fulltime"),
      status: "active",
    });

    /* TM_WORK_JOB_PUBLISHED_EMAIL_NOTIFY_V1 */
    try {
      const employerEmail = cleanString(req.user?.email || "").toLowerCase();
      if (employerEmail) {
        await sendWorkJobPublishedEmail({
          to: employerEmail,
          job,
          displayName: cleanString(req.user?.displayName || req.user?.name || ""),
        });
      } else {
        console.warn("[WORK_EMAIL] job published email skipped: employer email missing", {
          jobId: String(job?._id || ""),
          employerUserId: String(employerUserId || ""),
        });
      }
    } catch (mailErr) {
      console.warn("[WORK_EMAIL] job published email failed:", mailErr?.message || mailErr);
    }
    /* /TM_WORK_JOB_PUBLISHED_EMAIL_NOTIFY_V1 */

    /* TM_WORK_INAPP_JOB_PUBLISHED_NOTIFY_V1 */
    try {
      await createWorkJobPublishedNotification({ user: req.user, job });
    } catch (notifErr) {
      console.warn("[WORK_NOTIFY] job published notification failed:", notifErr?.message || notifErr);
    }
    /* /TM_WORK_INAPP_JOB_PUBLISHED_NOTIFY_V1 */

    /* TM_WORK_NEW_JOB_BROADCAST_ROUTE_V1 */
    try {
      await notifyWorkProfilesAboutNewJob({ job, employerUserId });
    } catch (mailErr) {
      console.warn("[WORK_EMAIL] new job broadcast failed:", mailErr?.message || mailErr);
    }
    /* /TM_WORK_NEW_JOB_BROADCAST_ROUTE_V1 */

    return res.status(201).json({ ok: true, item: job });
  } catch (err) {
    next(err);
  }
});

export default router;
