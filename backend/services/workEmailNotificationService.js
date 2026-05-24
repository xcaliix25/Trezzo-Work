import { sendEmail } from "./emailService.js";

const BRAND = "Trezzo Work";

function cleanText(value = "", max = 1000) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function cleanEmail(value = "") {
  return String(value || "").trim().toLowerCase();
}

function escapeHtml(value = "") {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function frontendBaseUrl() {
  return String(
    process.env.FRONTEND_URL ||
      process.env.FRONTEND_BASE_URL ||
      process.env.APP_FRONTEND_URL ||
      "https://trezzo.cz",
  ).replace(/\/+$/, "");
}

function workUrl(path = "/work") {
  const p = String(path || "/work");
  return `${frontendBaseUrl()}${p.startsWith("/") ? p : `/${p}`}`;
}

/* TM_WORK_EMAIL_NOTIFICATION_SERVICE_V1 */
export async function sendWorkWelcomeEmail({ to, displayName = "" } = {}) {
  const email = cleanEmail(to);
  if (!email) return { ok: false, skipped: true, reason: "missing_to" };

  const safeName = cleanText(displayName, 120) || "vítej";
  const url = workUrl("/work");

  return await sendEmail({
    to: email,
    subject: "Vítej v Trezzo Work",
    text: [
      `Ahoj ${safeName},`,
      "",
      "vítej v pracovním portálu Trezzo Work.",
      "Najdeš tu pracovní nabídky, freelance projekty, CV nástroje, motivační dopisy a pracovní profil.",
      "",
      `Otevřít Trezzo Work: ${url}`,
    ].join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.55;color:#111827">
        <h2>Vítej v Trezzo Work</h2>
        <p>Ahoj ${escapeHtml(safeName)},</p>
        <p>vítej v pracovním portálu <strong>Trezzo Work</strong>.</p>
        <p>Najdeš tu pracovní nabídky, freelance projekty, CV nástroje, motivační dopisy a pracovní profil.</p>
        <p>
          <a href="${escapeHtml(url)}" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#111827;color:#fff;text-decoration:none;font-weight:700">
            Otevřít Trezzo Work
          </a>
        </p>
      </div>
    `,
    category: "work_welcome",
    meta: { scope: "work", type: "welcome" },
  });
}

export async function sendWorkJobApplicationEmail({
  to,
  job,
  application,
  candidate,
} = {}) {
  const email = cleanEmail(to);
  if (!email) return { ok: false, skipped: true, reason: "missing_to" };

  const jobTitle = cleanText(job?.title || application?.jobTitle || "Pracovní nabídka", 180);
  const company = cleanText(job?.company || application?.company || "", 180);
  const candidateEmail = cleanEmail(candidate?.email || application?.candidateEmail || "");
  const candidateName = cleanText(candidate?.displayName || candidate?.name || candidateEmail || "Kandidát", 180);
  const message = cleanText(application?.message || application?.plainText || "", 1200);
  const jobId = cleanText(job?._id || job?.id || application?.jobListingId || "", 120);
  const url = jobId ? workUrl(`/prace/nabidky/${encodeURIComponent(jobId)}`) : workUrl("/prace/profil");

  return await sendEmail({
    to: email,
    subject: `Nová reakce na nabídku: ${jobTitle}`,
    text: [
      `Na Trezzo Work přišla nová reakce na nabídku: ${jobTitle}`,
      company ? `Firma: ${company}` : "",
      `Kandidát: ${candidateName}`,
      candidateEmail ? `E-mail: ${candidateEmail}` : "",
      "",
      message ? `Zpráva: ${message}` : "",
      "",
      `Otevřít detail: ${url}`,
    ].filter(Boolean).join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.55;color:#111827">
        <p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#64748b">${BRAND}</p>
        <h2>Nová reakce na pracovní nabídku</h2>
        <p><strong>Nabídka:</strong> ${escapeHtml(jobTitle)}</p>
        ${company ? `<p><strong>Firma:</strong> ${escapeHtml(company)}</p>` : ""}
        <p><strong>Kandidát:</strong> ${escapeHtml(candidateName)}</p>
        ${candidateEmail ? `<p><strong>E-mail:</strong> ${escapeHtml(candidateEmail)}</p>` : ""}
        ${message ? `<div style="margin:16px 0;padding:14px 16px;border-radius:16px;background:#f8fafc;border:1px solid #e5e7eb"><strong>Zpráva:</strong><br>${escapeHtml(message)}</div>` : ""}
        <p>
          <a href="${escapeHtml(url)}" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#111827;color:#fff;text-decoration:none;font-weight:700">
            Otevřít v Trezzo Work
          </a>
        </p>
      </div>
    `,
    category: "work_job_application",
    meta: {
      scope: "work",
      type: "job_application",
      jobId,
      candidateEmail,
    },
  });
}
  
export async function sendWorkJobPublishedEmail({
  to,
  job,
  displayName = "",
} = {}) {
  const email = cleanEmail(to);
  if (!email) return { ok: false, skipped: true, reason: "missing_to" };

  const safeName = cleanText(displayName, 120) || "uživateli";
  const jobTitle = cleanText(job?.title || "Nová pracovní nabídka", 180);
  const company = cleanText(job?.company || "", 180);
  const location = cleanText(job?.location || "", 180);
  const jobId = cleanText(job?._id || job?.id || "", 120);
  const url = jobId ? workUrl(`/prace/nabidky/${encodeURIComponent(jobId)}`) : workUrl("/prace/nabidky");

  return await sendEmail({
    to: email,
    subject: `Pracovní nabídka je publikovaná: ${jobTitle}`,
    text: [
      `Ahoj ${safeName},`,
      "",
      "tvoje pracovní nabídka byla publikovaná na Trezzo Work.",
      `Nabídka: ${jobTitle}`,
      company ? `Firma: ${company}` : "",
      location ? `Lokalita: ${location}` : "",
      "",
      `Otevřít nabídku: ${url}`,
    ].filter(Boolean).join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.55;color:#111827">
        <p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#64748b">${BRAND}</p>
        <h2>Pracovní nabídka je publikovaná</h2>
        <p>Ahoj ${escapeHtml(safeName)},</p>
        <p>tvoje pracovní nabídka je aktivní na <strong>Trezzo Work</strong>.</p>
        <p><strong>Nabídka:</strong> ${escapeHtml(jobTitle)}</p>
        ${company ? `<p><strong>Firma:</strong> ${escapeHtml(company)}</p>` : ""}
        ${location ? `<p><strong>Lokalita:</strong> ${escapeHtml(location)}</p>` : ""}
        <p>
          <a href="${escapeHtml(url)}" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#111827;color:#fff;text-decoration:none;font-weight:700">
            Otevřít nabídku
          </a>
        </p>
      </div>
    `,
    category: "work_job_published",
    meta: {
      scope: "work",
      type: "job_published",
      jobId,
    },
  });
}
  
export async function sendWorkNewJobAvailableEmail({
  to,
  job,
  recipientName = "",
} = {}) {
  const email = cleanEmail(to);
  if (!email) return { ok: false, skipped: true, reason: "missing_to" };

  const safeName = cleanText(recipientName, 120) || "uživateli";
  const jobTitle = cleanText(job?.title || "Nová pracovní nabídka", 180);
  const company = cleanText(job?.company || "", 180);
  const location = cleanText(job?.location || "", 180);
  const jobType = cleanText(job?.jobType || "", 80);
  const jobId = cleanText(job?._id || job?.id || "", 120);
  const url = jobId ? workUrl(`/prace/nabidky/${encodeURIComponent(jobId)}`) : workUrl("/prace/nabidky");

  return await sendEmail({
    to: email,
    subject: `Nová pracovní nabídka na Trezzo Work: ${jobTitle}`,
    text: [
      `Ahoj ${safeName},`,
      "",
      "na Trezzo Work přibyla nová pracovní nabídka.",
      `Nabídka: ${jobTitle}`,
      company ? `Firma: ${company}` : "",
      location ? `Lokalita: ${location}` : "",
      jobType ? `Typ: ${jobType}` : "",
      "",
      `Otevřít nabídku: ${url}`,
    ].filter(Boolean).join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.55;color:#111827">
        <p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#64748b">${BRAND}</p>
        <h2>Nová pracovní nabídka</h2>
        <p>Ahoj ${escapeHtml(safeName)},</p>
        <p>na <strong>Trezzo Work</strong> přibyla nová pracovní nabídka.</p>
        <p><strong>Nabídka:</strong> ${escapeHtml(jobTitle)}</p>
        ${company ? `<p><strong>Firma:</strong> ${escapeHtml(company)}</p>` : ""}
        ${location ? `<p><strong>Lokalita:</strong> ${escapeHtml(location)}</p>` : ""}
        ${jobType ? `<p><strong>Typ:</strong> ${escapeHtml(jobType)}</p>` : ""}
        <p>
          <a href="${escapeHtml(url)}" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#111827;color:#fff;text-decoration:none;font-weight:700">
            Zobrazit nabídku
          </a>
        </p>
      </div>
    `,
    category: "work_new_job_available",
    meta: {
      scope: "work",
      type: "new_job_available",
      jobId,
    },
  });
}
  
export async function sendWorkApplicationResponseEmail({
  to,
  job,
  application,
  responseMessage = "",
  status = "",
  recipientName = "",
} = {}) {
  const email = cleanEmail(to);
  if (!email) return { ok: false, skipped: true, reason: "missing_to" };

  const safeName = cleanText(recipientName, 120) || "uživateli";
  const jobTitle = cleanText(job?.title || application?.jobTitle || "Pracovní nabídka", 180);
  const company = cleanText(job?.company || application?.company || "", 180);
  const safeStatus = cleanText(status || application?.status || "updated", 80);
  const safeMessage = cleanText(responseMessage || application?.employerResponseMessage || application?.responseMessage || "", 4000);
  const jobId = cleanText(job?._id || job?.id || application?.jobListingId || "", 120);
  const url = jobId ? workUrl(`/prace/nabidky/${encodeURIComponent(jobId)}`) : workUrl("/prace/profil");

  return await sendEmail({
    to: email,
    subject: `Nová odpověď k pracovní reakci: ${jobTitle}`,
    text: [
      `Ahoj ${safeName},`,
      "",
      "firma aktualizovala tvoji reakci na pracovní nabídku.",
      `Nabídka: ${jobTitle}`,
      company ? `Firma: ${company}` : "",
      `Stav: ${safeStatus}`,
      safeMessage ? `Zpráva: ${safeMessage}` : "",
      "",
      `Otevřít detail: ${url}`,
    ].filter(Boolean).join("\n"),
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.55;color:#111827">
        <p style="font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#64748b">${BRAND}</p>
        <h2>Nová odpověď k pracovní reakci</h2>
        <p>Ahoj ${escapeHtml(safeName)},</p>
        <p>firma aktualizovala tvoji reakci na pracovní nabídku.</p>
        <p><strong>Nabídka:</strong> ${escapeHtml(jobTitle)}</p>
        ${company ? `<p><strong>Firma:</strong> ${escapeHtml(company)}</p>` : ""}
        <p><strong>Stav:</strong> ${escapeHtml(safeStatus)}</p>
        ${safeMessage ? `<p><strong>Zpráva:</strong><br>${escapeHtml(safeMessage)}</p>` : ""}
        <p>
          <a href="${escapeHtml(url)}" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#111827;color:#fff;text-decoration:none;font-weight:700">
            Otevřít detail
          </a>
        </p>
      </div>
    `,
    category: "work_application_response",
    meta: {
      scope: "work",
      type: "application_response",
      jobId,
      applicationId: cleanText(application?._id || application?.id || "", 120),
      status: safeStatus,
    },
  });
}
/* /TM_WORK_EMAIL_NOTIFICATION_SERVICE_V1 */
