import express from "express";
import WorkAssetListing from "../models/work/WorkAssetListing.js";
import { authenticateToken, attachUser } from "../middleware/authMiddleware.js";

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

function normalizeAssetType(value = "") {
  const key = cleanString(value).toLowerCase();
  if (["eshop", "e-shop"].includes(key)) return "eshop";
  if (["landing", "landing_page", "landing page"].includes(key)) return "landing_page";
  if (["funnel"].includes(key)) return "funnel";
  if (["saas", "saas projekt"].includes(key)) return "saas";
  if (["automation", "automatizace"].includes(key)) return "automation";
  if (["template", "šablona", "sablona"].includes(key)) return "template";
  if (["website", "web", "hotový web", "hotovy web"].includes(key)) return "website";
  return "other";
}

function normalizeProjectStatus(value = "") {
  const key = cleanString(value).toLowerCase();
  if (["hotovo", "ready", "hotovo k předání", "hotovo k predani"].includes(key)) return "ready";
  if (["aktivní", "aktivni", "active"].includes(key)) return "active";
  if (["rozpracováno", "rozpracovano", "in_progress"].includes(key)) return "in_progress";
  if (["vyžaduje dokončení", "vyzaduje dokonceni", "needs_finish"].includes(key)) return "needs_finish";
  return "other";
}

// =======================
// GET ASSET LIST
// =======================
router.get("/", async (req, res, next) => {
  try {
    const items = await WorkAssetListing.find({ status: "active" })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return res.json({ ok: true, items });
  } catch (err) {
    next(err);
  }
});

// =======================
// GET ASSET DETAIL
// =======================
router.get("/:id", async (req, res, next) => {
  try {
    const item = await WorkAssetListing.findById(req.params.id).lean();

    if (!item) {
      return res.status(404).json({ ok: false, message: "Asset nabídka nebyla nalezena." });
    }

    return res.json({ ok: true, item });
  } catch (err) {
    next(err);
  }
});

// =======================
// CREATE ASSET LISTING
// =======================
router.post("/", authenticateToken, attachUser, async (req, res, next) => {
  try {
    const ownerUserId = getUserId(req);
    if (!ownerUserId) {
      return res.status(401).json({ ok: false, message: "Nejprve se přihlas." });
    }

    const body = req.body || {};

    const item = await WorkAssetListing.create({
      ownerUserId,
      title: cleanString(body.title).slice(0, 180),
      description: cleanString(body.description).slice(0, 20000),
      assetType: normalizeAssetType(body.assetType),
      projectStatus: normalizeProjectStatus(body.projectStatus),
      priceText: cleanString(body.priceText || body.price).slice(0, 120),
      priceAmount: cleanNumber(body.priceAmount),
      currency: cleanString(body.currency, "CZK").toUpperCase().slice(0, 12),
      stack: cleanString(body.stack).slice(0, 500),
      previewUrl: cleanString(body.previewUrl).slice(0, 800),
      includes: cleanString(body.includes).slice(0, 12000),
      transferMethod: cleanString(body.transferMethod, "messenger_agreement"),
      coverUrl: cleanString(body.coverUrl).slice(0, 800),
      gallery: Array.isArray(body.gallery) ? body.gallery.slice(0, 12) : [],
      status: "active",
      contactMode: "trezzo_messenger",
    });

    return res.status(201).json({ ok: true, item });
  } catch (err) {
    next(err);
  }
});

export default router;
export { router as workAssetListingsRoutes };
