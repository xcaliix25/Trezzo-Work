import express from "express";
import PersonalDocument from "../models/work/PersonalDocument.js";
import JobListing from "../models/work/JobListing.js";
import User from "../models/User.js";
import { sendWorkApplicationResponseEmail } from "../services/workEmailNotificationService.js";
import { createWorkApplicationResponseNotification } from "../services/workInAppNotificationService.js";

const router = express.Router();

function getUserId(req) {
  return req.user?._id || req.user?.id || null;
}

function cleanString(value, fallback = "") {
  return String(value || fallback).trim();
}

function cleanEnum(value, allowed, fallback) {
  const v = cleanString(value, fallback);
  return allowed.includes(v) ? v : fallback;
}

function cleanObjectIdLike(value) {
  const v = cleanString(value);
  return /^[a-fA-F0-9]{24}$/.test(v) ? v : null;
}

function cleanEmail(value) {
  return cleanString(value).toLowerCase().slice(0, 180);
}

function cleanAttachments(value) {
  const list = Array.isArray(value) ? value : [];

  return list
    .slice(0, 12)
    .map((item) => {
      const x = item && typeof item === "object" ? item : {};

      return {
        kind: cleanString(x.kind, "file").slice(0, 40),
        name: cleanString(
          x.name || x.originalName || x.filename,
          "příloha",
        ).slice(0, 180),
        url: cleanString(x.url || x.fileUrl || x.path).slice(0, 1000),
        mimeType: cleanString(x.mimeType || x.type).slice(0, 160),
        sizeBytes: Number.isFinite(Number(x.sizeBytes || x.size))
          ? Math.max(0, Math.floor(Number(x.sizeBytes || x.size)))
          : 0,
      };
    })
    .filter((x) => x.name || x.url);
}


/* TM_WORK_APPLICATION_RESPONSE_EMAIL_E2E_V1 */
function __workCleanString(value, fallback = "") {
  return String(value || fallback).trim();
}

function __workUserId(req) {
  return String(req?.user?._id || req?.user?.id || req?.auth?.userId || "").trim();
}

async function __workNotifyCandidateAboutResponse({ doc, patch, req }) {
  const candidateUserId = __workCleanString(doc?.candidateUserId || "");
  let candidateEmail = __workCleanString(doc?.candidateEmail || doc?.ownerEmail || doc?.email || "").toLowerCase();
  let candidateName = __workCleanString(
    doc?.content?.candidateSnapshot?.displayName ||
    doc?.content?.candidateSnapshot?.name ||
    ""
  );

  /* TM_WORK_RESPONSE_CANDIDATE_USER_EMAIL_FIX_V1 */
  if ((!candidateEmail || !candidateName) && candidateUserId) {
    try {
      const candidateUser = await User.findById(candidateUserId)
        .select("email displayName name")
        .lean();

      if (!candidateEmail) {
        candidateEmail = __workCleanString(candidateUser?.email || "").toLowerCase();
      }

      if (!candidateName) {
        candidateName = __workCleanString(candidateUser?.displayName || candidateUser?.name || "");
      }
    } catch (userErr) {
      console.warn("[WORK_EMAIL] candidate user lookup failed:", userErr?.message || userErr);
    }
  }
  /* /TM_WORK_RESPONSE_CANDIDATE_USER_EMAIL_FIX_V1 */

  const jobId = __workCleanString(doc?.jobListingId || doc?.content?.jobListingId || "");
  const job = jobId ? await JobListing.findById(jobId).lean().catch(() => null) : null;

  const responseMessage = __workCleanString(
    patch?.employerResponseMessage ||
    patch?.responseMessage ||
    patch?.message ||
    doc?.employerResponseMessage ||
    doc?.responseMessage ||
    ""
  );

  if (candidateEmail) {
    await sendWorkApplicationResponseEmail({
      to: candidateEmail,
      job: job || {
        _id: jobId,
        title: doc?.jobTitle || doc?.content?.jobTitle || "",
        company: doc?.company || doc?.content?.company || "",
      },
      application: doc,
      status: __workCleanString(patch?.status || doc?.status || ""),
      responseMessage,
      recipientName: candidateName,
    });
  } else {
    console.warn("[WORK_EMAIL] application response email skipped: candidate email missing", {
      applicationId: String(doc?._id || ""),
      candidateUserId,
    });
  }

  /* TM_WORK_INAPP_APPLICATION_RESPONSE_NOTIFY_V1 */
  try {
    await createWorkApplicationResponseNotification({
      candidateUserId: doc?.candidateUserId,
      candidateEmail,
      job: job || {
        _id: jobId,
        title: doc?.jobTitle || doc?.content?.jobTitle || "",
        company: doc?.company || doc?.content?.company || "",
      },
      application: doc,
      actorUserId: __workUserId(req),
      status: __workCleanString(patch?.status || doc?.status || ""),
    });
  } catch (notifErr) {
    console.warn("[WORK_NOTIFY] application response notification failed:", notifErr?.message || notifErr);
  }
  /* /TM_WORK_INAPP_APPLICATION_RESPONSE_NOTIFY_V1 */

  console.log("[WORK_EMAIL] application response notify processed", {
    applicationId: String(doc?._id || ""),
    jobId,
    to: candidateEmail,
    candidateUserId,
    actorUserId: __workUserId(req),
  });
}

/* /TM_WORK_APPLICATION_RESPONSE_EMAIL_E2E_V1 */

router.get("/me", async (req, res, next) => {
  try {
    const ownerUserId = getUserId(req);
    if (!ownerUserId) {
      return res
        .status(401)
        .json({ ok: false, message: "Nejprve se přihlas." });
    }

    const items = await PersonalDocument.find({
      ownerUserId,
      visibility: "private",
      archivedAt: null,
    })
      .sort({ updatedAt: -1, createdAt: -1 })
      .limit(100)
      .lean();

    return res.json({ ok: true, items });
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const ownerUserId = getUserId(req);
    if (!ownerUserId) {
      return res
        .status(401)
        .json({ ok: false, message: "Nejprve se přihlas." });
    }

    const body = req.body || {};
    const direction = cleanEnum(
      body.direction,
      ["personal", "candidate_to_employer", "employer_to_candidate"],
      "personal",
    );

    // TM_WORK_RESOLVE_JOB_FOR_APPLICATION_V1
    const jobListingId = cleanObjectIdLike(body.jobListingId);
    const linkedJob = jobListingId
      ? await JobListing.findById(jobListingId).lean().catch(() => null)
      : null;

    const doc = await PersonalDocument.create({
      ownerUserId,
      type: cleanEnum(
        body.type,
        [
          "motivation_letter",
          "cover_letter",
          "cv",
          "personal_note",
          "work_document",
          "other",
        ],
        "work_document",
      ),
      title: cleanString(body.title, "Nový osobní dokument").slice(0, 180),
      templateId: cleanString(body.templateId).slice(0, 80),
      format: cleanEnum(body.format, ["text", "html", "json"], "json"),
      content:
        body.content && typeof body.content === "object" ? body.content : {},
      plainText: cleanString(body.plainText).slice(0, 50000),

      // TM_WORK_PERSONAL_DOCUMENT_ROUTE_FIELDS_V4
      direction,
      status: cleanEnum(
        body.status,
        ["draft", "sent", "received", "read", "accepted", "rejected", "archived"],
        direction === "personal" ? "draft" : "sent",
      ),
      jobListingId,
      candidateUserId:
        cleanObjectIdLike(body.candidateUserId) ||
        (direction === "candidate_to_employer" ? ownerUserId : null),
      employerUserId:
        cleanObjectIdLike(body.employerUserId) ||
        (direction === "candidate_to_employer" && linkedJob?.employerUserId
          ? linkedJob.employerUserId
          : direction === "employer_to_candidate"
            ? ownerUserId
            : null),
      candidateEmail: cleanEmail(body.candidateEmail),
      employerEmail: cleanEmail(body.employerEmail),
      jobTitle: cleanString(body.jobTitle || linkedJob?.title).slice(0, 180),
      company: cleanString(body.company || linkedJob?.company).slice(0, 180),
      message: cleanString(body.message).slice(0, 12000),
      attachments: cleanAttachments(body.attachments),

      visibility: "private",
    });

    // TM_WORK_JOB_APPLICANT_INCREMENT_V2
    if (direction === "candidate_to_employer" && jobListingId) {
      await JobListing.findByIdAndUpdate(jobListingId, {
        $inc: { applicantsCount: 1 },
      }).catch(() => null);
    }

    return res.status(201).json({ ok: true, item: doc });
  } catch (err) {
    next(err);
  }
});

// TM_WORK_PERSONAL_DOCUMENT_DELETE_V1
router.delete("/:id", async (req, res, next) => {
  try {
    const ownerUserId = getUserId(req);
    if (!ownerUserId) {
      return res
        .status(401)
        .json({ ok: false, message: "Nejprve se přihlas." });
    }

    const item = await PersonalDocument.findOneAndUpdate(
      {
        _id: req.params.id,
        ownerUserId,
        visibility: "private",
        archivedAt: null,
      },
      {
        $set: {
          archivedAt: new Date(),
        },
      },
      { new: true },
    ).lean();

    if (!item) {
      return res
        .status(404)
        .json({ ok: false, message: "Dokument nebyl nalezen." });
    }

    return res.json({ ok: true, itemId: String(item._id || req.params.id) });
  } catch (err) {
    next(err);
  }
});

router.get("/:id/download", async (req, res, next) => {
  try {
    const ownerUserId = getUserId(req);
    if (!ownerUserId) {
      return res
        .status(401)
        .json({ ok: false, message: "Nejprve se přihlas." });
    }

    const item = await PersonalDocument.findOne({
      _id: req.params.id,
      ownerUserId,
      visibility: "private",
      archivedAt: null,
    }).lean();

    if (!item) {
      return res
        .status(404)
        .json({ ok: false, message: "Dokument nebyl nalezen." });
    }

    const safeTitle = cleanString(item.title, "osobni-dokument")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase();

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${safeTitle || "osobni-dokument"}.txt"`,
    );

    return res.send(item.plainText || item.message || "");
  } catch (err) {
    next(err);
  }
});


/* TM_WORK_APPLICATION_RESPONSE_ROUTE_V1 */
router.patch("/:id/response", async (req, res, next) => {
  try {
    const employerUserId = __workUserId(req);
    if (!employerUserId) {
      return res.status(401).json({ ok: false, message: "UNAUTHORIZED" });
    }

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const responseMessage = __workCleanString(body.responseMessage || body.message || "", 50000);
    const status = __workCleanString(body.status || "replied", 80).toLowerCase();

    const allowed = ["sent", "viewed", "replied", "accepted", "rejected", "archived"];
    const safeStatus = allowed.includes(status) ? status : "replied";

    /* TM_WORK_RESPONSE_LEGACY_EMPLOYER_FIX_V2 */
    const existingDoc = await PersonalDocument.findOne({
      _id: req.params.id,
      direction: "candidate_to_employer",
      archivedAt: null,
    }).lean();

    if (!existingDoc) {
      return res.status(404).json({ ok: false, message: "Reakce nebyla nalezena nebo k ní nemáš přístup." });
    }

    const existingEmployerId = __workCleanString(existingDoc.employerUserId || "");
    const linkedJobId = __workCleanString(existingDoc.jobListingId || existingDoc.content?.jobListingId || "");
    const linkedJob = linkedJobId
      ? await JobListing.findById(linkedJobId).select("_id employerUserId title company").lean().catch(() => null)
      : null;
    const linkedEmployerId = __workCleanString(linkedJob?.employerUserId || "");

    const hasAccess =
      existingEmployerId === employerUserId ||
      linkedEmployerId === employerUserId;

    if (!hasAccess) {
      return res.status(404).json({ ok: false, message: "Reakce nebyla nalezena nebo k ní nemáš přístup." });
    }

    /* TM_WORK_RESPONSE_CANDIDATE_BACKFILL_V1 */
    const candidateUserIdForBackfill = __workCleanString(existingDoc.candidateUserId || "");
    let candidateEmailForBackfill = __workCleanString(existingDoc.candidateEmail || "").toLowerCase();
    let candidateNameForBackfill = __workCleanString(
      existingDoc.content?.candidateSnapshot?.displayName ||
      existingDoc.content?.candidateSnapshot?.name ||
      ""
    );

    if ((!candidateEmailForBackfill || !candidateNameForBackfill) && candidateUserIdForBackfill) {
      try {
        const candidateUser = await User.findById(candidateUserIdForBackfill)
          .select("email displayName name")
          .lean();

        if (!candidateEmailForBackfill) {
          candidateEmailForBackfill = __workCleanString(candidateUser?.email || "").toLowerCase();
        }

        if (!candidateNameForBackfill) {
          candidateNameForBackfill = __workCleanString(candidateUser?.displayName || candidateUser?.name || "");
        }
      } catch (userErr) {
        console.warn("[WORK_RESPONSE] candidate backfill lookup failed:", userErr?.message || userErr);
      }
    }
    /* /TM_WORK_RESPONSE_CANDIDATE_BACKFILL_V1 */

    const doc = await PersonalDocument.findOneAndUpdate(
      {
        _id: req.params.id,
        direction: "candidate_to_employer",
        archivedAt: null,
      },
      {
        $set: {
          employerUserId,
          candidateEmail: candidateEmailForBackfill || existingDoc.candidateEmail || "",
          "content.candidateSnapshot.email": candidateEmailForBackfill || existingDoc.content?.candidateSnapshot?.email || "",
          "content.candidateSnapshot.displayName": candidateNameForBackfill || existingDoc.content?.candidateSnapshot?.displayName || "",
          jobTitle: existingDoc.jobTitle || linkedJob?.title || "",
          company: existingDoc.company || linkedJob?.company || "",
          status: safeStatus,
          employerResponseMessage: responseMessage,
          employerRespondedAt: new Date(),
        },
      },
      { new: true },
    ).lean();
    /* /TM_WORK_RESPONSE_LEGACY_EMPLOYER_FIX_V2 */

    try {
      await __workNotifyCandidateAboutResponse({
        doc,
        patch: { status: safeStatus, responseMessage },
        req,
      });
    } catch (mailErr) {
      console.warn("[WORK_EMAIL] application response email failed:", mailErr?.message || mailErr);
    }

    return res.json({ ok: true, item: doc });
  } catch (err) {
    next(err);
  }
});
/* /TM_WORK_APPLICATION_RESPONSE_ROUTE_V1 */

export default router;
