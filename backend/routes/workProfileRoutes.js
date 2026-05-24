// TM_WORK_PROFILE_ROUTES_V1
import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import WorkProfile from "../models/work/WorkProfile.js";
import { sendWorkWelcomeEmail } from "../services/workEmailNotificationService.js";
import { createWorkWelcomeNotification } from "../services/workInAppNotificationService.js";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOAD_ROOT = path.resolve(__dirname, "../uploads/work/profile");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { files: 1, fileSize: 8 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    const mime = String(file?.mimetype || "").toLowerCase();
    if (mime.startsWith("image/")) return cb(null, true);
    return cb(new Error("UNSUPPORTED_IMAGE_TYPE"), false);
  },
});

function userId(req) {
  return String(req?.user?._id || req?.user?.id || req?.auth?.userId || "").trim();
}

function userEmail(req) {
  return String(req?.user?.email || "").trim().toLowerCase();
}

function cleanStr(v, max = 240) {
  return String(v || "").trim().slice(0, max);
}

function cleanUpper(v, fallback, allowed) {
  const x = cleanStr(v, 40).toUpperCase();
  return allowed.includes(x) ? x : fallback;
}

function cleanLinks(v) {
  const arr = Array.isArray(v) ? v : [];
  const out = [];
  const seen = new Set();
  for (const item of arr) {
    const x = cleanStr(item, 400);
    if (!x || seen.has(x)) continue;
    seen.add(x);
    out.push(x);
    if (out.length >= 24) break;
  }
  return out;
}

function cleanJobs(v) {
  const arr = Array.isArray(v) ? v : [];
  return arr.slice(0, 30).map((x) => ({
    role: cleanStr(x?.role, 160),
    company: cleanStr(x?.company, 160),
    period: cleanStr(x?.period, 80),
    description: cleanStr(x?.description, 1200),
  }));
}

function cleanEducation(v) {
  const arr = Array.isArray(v) ? v : [];
  return arr.slice(0, 30).map((x) => ({
    school: cleanStr(x?.school, 180),
    field: cleanStr(x?.field, 180),
    period: cleanStr(x?.period, 80),
  }));
}

function dto(doc) {
  const x = doc && doc.toObject ? doc.toObject() : doc || {};
  return {
    id: x._id ? String(x._id) : null,
    userId: x.userId ? String(x.userId) : null,
    email: x.email || "",
    displayName: x.displayName || "",
    handle: x.handle || "",
    headline: x.headline || "",
    bio: x.bio || "",
    location: x.location || "",
    availability: x.availability || "OPEN",
    avatarUrl: x.avatarUrl || "",
    coverUrl: x.coverUrl || "",
    website: x.website || "",
    emailPublic: x.emailPublic || "",
    phonePublic: x.phonePublic || "",
    links: Array.isArray(x.links) ? x.links : [],
    visibility: x.visibility || "PUBLIC",
    jobs: Array.isArray(x.jobs) ? x.jobs : [],
    education: Array.isArray(x.education) ? x.education : [],
    updatedAt: x.updatedAt || null,
    createdAt: x.createdAt || null,
  };
}

async function ensureMine(req) {
  const uid = userId(req);
  if (!uid) return null;

  const existing = await WorkProfile.findOne({ userId: uid });
  if (existing) {
    existing.email = userEmail(req);
    await existing.save();
    return { doc: existing, created: false };
  }

  const doc = await WorkProfile.create({
    userId: uid,
    email: userEmail(req),
    displayName: cleanStr(req?.user?.displayName || req?.user?.name || "", 160),
  });

  return { doc, created: true };
}

router.get("/me", async (req, res) => {
  try {
    const result = await ensureMine(req);
    const doc = result?.doc || null;
    if (!doc) return res.status(401).json({ ok: false, message: "UNAUTHORIZED" });

    /* TM_WORK_PROFILE_WELCOME_EMAIL_V1 */
    if (result?.created) {
      try {
        await sendWorkWelcomeEmail({
          to: userEmail(req),
          displayName: cleanStr(doc.displayName || req?.user?.displayName || req?.user?.name || "", 160),
        });
      } catch (mailErr) {
        console.warn("[WORK_EMAIL] welcome email failed:", mailErr?.message || mailErr);
      }
    }
    /* /TM_WORK_PROFILE_WELCOME_EMAIL_V1 */

    /* TM_WORK_INAPP_WELCOME_NOTIFY_V1 */
    if (result?.created) {
      try {
        await createWorkWelcomeNotification({ user: req.user, profile: doc });
      } catch (notifErr) {
        console.warn("[WORK_NOTIFY] welcome notification failed:", notifErr?.message || notifErr);
      }
    }
    /* /TM_WORK_INAPP_WELCOME_NOTIFY_V1 */

    return res.json({ ok: true, profile: dto(doc) });
  } catch (e) {
    return res.status(500).json({ ok: false, message: "WORK_PROFILE_LOAD_FAILED" });
  }
});

router.patch("/me", async (req, res) => {
  try {
    const uid = userId(req);
    if (!uid) return res.status(401).json({ ok: false, message: "UNAUTHORIZED" });

    const body = req.body && typeof req.body === "object" ? req.body : {};
    const set = {
      email: userEmail(req),
      displayName: cleanStr(body.displayName, 160),
      handle: cleanStr(body.handle, 80).toLowerCase().replace(/^@+/, ""),
      headline: cleanStr(body.headline || body.workHeadline, 180),
      bio: cleanStr(body.bio, 1200),
      location: cleanStr(body.location, 140),
      availability: cleanUpper(body.availability, "OPEN", ["OPEN", "FREELANCE", "HIRES", "BUSY", "HIDDEN"]),
      avatarUrl: cleanStr(body.avatarUrl, 800),
      coverUrl: cleanStr(body.coverUrl, 800),
      website: cleanStr(body.website, 400),
      emailPublic: cleanStr(body.emailPublic, 160),
      phonePublic: cleanStr(body.phonePublic, 80),
      links: cleanLinks(body.links),
      visibility: cleanUpper(body.visibility, "PUBLIC", ["PUBLIC", "CONTACTS", "PRIVATE"]),
      jobs: cleanJobs(body.jobs),
      education: cleanEducation(body.education),
    };

    const doc = await WorkProfile.findOneAndUpdate(
      { userId: uid },
      { $set: set, $setOnInsert: { userId: uid } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );

    return res.json({ ok: true, profile: dto(doc) });
  } catch (e) {
    return res.status(500).json({ ok: false, message: "WORK_PROFILE_SAVE_FAILED" });
  }
});

async function saveImage(req, res, kind) {
  try {
    const uid = userId(req);
    if (!uid) return res.status(401).json({ ok: false, message: "UNAUTHORIZED" });
    if (!req.file) return res.status(400).json({ ok: false, message: "FILE_REQUIRED" });

    const extRaw = String(path.extname(req.file.originalname || "") || "").toLowerCase();
    const ext = [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(extRaw) ? extRaw : ".jpg";
    const dir = path.join(UPLOAD_ROOT, uid);
    fs.mkdirSync(dir, { recursive: true });

    const filename = `${kind}-${Date.now()}${ext}`;
    fs.writeFileSync(path.join(dir, filename), req.file.buffer);

    const url = `/uploads/work/profile/${encodeURIComponent(uid)}/${encodeURIComponent(filename)}`;
    const field = kind === "avatar" ? "avatarUrl" : "coverUrl";
    const doc = await WorkProfile.findOneAndUpdate(
      { userId: uid },
      { $set: { [field]: url, email: userEmail(req) }, $setOnInsert: { userId: uid } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    );

    return res.json({ ok: true, url, [field]: url, profile: dto(doc) });
  } catch (e) {
    return res.status(500).json({ ok: false, message: "WORK_PROFILE_UPLOAD_FAILED" });
  }
}

router.post("/me/avatar", upload.single("file"), (req, res) => saveImage(req, res, "avatar"));
router.post("/me/cover", upload.single("file"), (req, res) => saveImage(req, res, "cover"));

export default router;
