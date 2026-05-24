<template>
  <section class="wjd-page">
    <div class="wjd-shell">
      <header class="wjd-hero">
        <div class="wjd-hero__nav">
          <button type="button" class="wjd-btn wjd-btn--ghost" @click="goBackSafe">
            ← Zpět
          </button>
          <button type="button" class="wjd-btn wjd-btn--ghost" @click="goToWorkListings">
            💼 Nabídky
          </button>
          <button type="button" class="wjd-btn wjd-btn--ghost" @click="goToSocialHome">
            🏠 Domů
          </button>
        </div>

        <div class="wjd-hero__content">
          <div>
            <p class="wjd-eyebrow">Trezzo Práce · detail nabídky</p>
            <h1>{{ jobTitle }}</h1>
            <p>
              Detail reálné pracovní nabídky z databáze Trezza. Připraveno pro
              kandidátskou reakci, CV, motivační dopis a budoucí firemní inbox.
            </p>
          </div>

          <aside class="wjd-statusCard">
            <span>{{ jobTypeLabel }}</span>
            <strong>{{ salaryLabel }}</strong>
            <small>{{ locationLabel }}</small>
          </aside>
        </div>
      </header>

      <section v-if="loading" class="wjd-panel wjd-empty">
        Načítám pracovní nabídku…
      </section>

      <section v-else-if="error" class="wjd-panel wjd-empty wjd-empty--error">
        {{ error }}
      </section>

      <template v-else>
        <section class="wjd-grid">
          <article class="wjd-panel wjd-main">
            <div class="wjd-company">
              <!-- TM_WORK_JOB_DETAIL_DTO_POLISH_V1 -->
              <div class="wjd-company__logo">
                <img
                  v-if="companyLogoUrl"
                  :src="companyLogoUrl"
                  alt=""
                  loading="lazy"
                />
                <span v-else>{{ companyLogo }}</span>
              </div>
              <!-- /TM_WORK_JOB_DETAIL_DTO_POLISH_V1 -->
              <div>
                <strong>{{ companyLabel }}</strong>
                <span>{{ locationLabel }}</span>
              </div>
            </div>

            <div class="wjd-section">
              <h2>Popis pozice</h2>
              <p class="wjd-text">{{ descriptionLabel }}</p>
            </div>

            <div class="wjd-section">
              <h2>Parametry</h2>
              <div class="wjd-facts">
                <article>
                  <span>Typ</span>
                  <strong>{{ jobTypeLabel }}</strong>
                </article>
                <article>
                  <span>Mzda</span>
                  <strong>{{ salaryLabel }}</strong>
                </article>
                <article>
                  <span>Lokalita</span>
                  <strong>{{ locationLabel }}</strong>
                </article>
                <article>
                  <span>Publikováno</span>
                  <strong>{{ createdLabel }}</strong>
                </article>
              </div>
            </div>
          </article>

          <aside class="wjd-panel wjd-apply">
            <p class="wjd-eyebrow">Reakce kandidáta</p>
            <h2>Odpovědět na nabídku</h2>
            <p>
              Odpověď se bezpečně odešle zadavateli nabídky. Připoj krátkou zprávu, zkušenosti nebo odkaz na portfolio.
            </p>

            <form class="wjd-applyForm" @submit.prevent="submitApplication">
              <label class="wjd-field">
                <span>E-mail kandidáta</span>
                <input
                  v-model.trim="applyForm.email"
                  type="email"
                  maxlength="180"
                  placeholder="např. kandidat@email.cz"
                />
              </label>

              <label class="wjd-field">
                <span>Zpráva pro zadavatele</span>
                <textarea
                  v-model.trim="applyForm.message"
                  rows="6"
                  maxlength="50000"
                  required
                  placeholder="Napiš krátkou reakci, zkušenosti, dostupnost nebo odkaz na portfolio…"
                ></textarea>
              </label>

              <div v-if="applyError" class="wjd-applyNotice wjd-applyNotice--error">
                {{ applyError }}
              </div>
              <div v-if="applySuccess" class="wjd-applyNotice wjd-applyNotice--success">
                {{ applySuccess }}
              </div>

              <div class="wjd-apply__actions">
                <button
                  type="submit"
                  class="wjd-btn wjd-btn--primary"
                  :disabled="applying"
                >
                  {{ applying ? "Odesílám…" : "Odeslat reakci" }}
                </button>
                <button type="button" class="wjd-btn wjd-btn--ghost" @click="goToCvBuilder">
                  Vytvořit CV
                </button>
                <button type="button" class="wjd-btn wjd-btn--ghost" @click="goToMotivationLetter">
                  Motivační dopis
                </button>
              </div>
            </form>
          </aside>
        </section>
      </template>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const error = ref("");
const job = ref(null);
const applying = ref(false);
const applyError = ref("");
const applySuccess = ref("");

const applyForm = reactive({
  email: "",
  message: "",
});

const jobId = computed(() => String(route.params.id || route.query.jobId || "").trim());

/* TM_WORK_JOB_DETAIL_DTO_POLISH_V1 */
function firstText(...values) {
  for (const value of values) {
    const text = String(value || "").trim();
    if (text) return text;
  }
  return "";
}

function normalizeJobDetailDto(raw = {}) {
  const source = raw && typeof raw === "object" ? raw : {};
  const company = firstText(
    source.company,
    source.companyName,
    source.company?.name,
    source.authorName,
    source.ownerName,
    "Ověřený zadavatel",
  );

  return {
    ...source,
    _id: firstText(source._id, source.id),
    id: firstText(source.id, source._id),
    title: firstText(source.title, source.name, "Detail pracovní nabídky"),
    company,
    companyName: company,
    logoUrl: firstText(
      source.logoUrl,
      source.companyLogoUrl,
      source.companyLogo,
      source.employerLogo,
      source.company?.logoUrl,
      source.imageUrl,
      source.coverUrl,
    ),
    location: firstText(source.location, source.city, source.region, "Lokalita neuvedena"),
    description: firstText(source.description, source.summary, "Popis nabídky zatím není doplněn."),
    jobType: firstText(source.jobType, source.type, source.employment, "fulltime"),
    salaryFrom: Number(source.salaryFrom || source.salary_from || source.salary_from_czk || 0) || 0,
    salaryTo: Number(source.salaryTo || source.salary_to || source.salary_to_czk || 0) || 0,
    currency: firstText(source.currency, "CZK"),
    applicantsCount: Number(source.applicantsCount || 0) || 0,
  };
}

const normalizedJob = computed(() => normalizeJobDetailDto(job.value || {}));
const jobTitle = computed(() => normalizedJob.value.title);
const companyLabel = computed(() => normalizedJob.value.company);
const locationLabel = computed(() => normalizedJob.value.location);
const descriptionLabel = computed(() => normalizedJob.value.description);
const companyLogoUrl = computed(() => normalizedJob.value.logoUrl);
const companyLogo = computed(() => companyLabel.value.slice(0, 1).toUpperCase() || "T");
/* /TM_WORK_JOB_DETAIL_DTO_POLISH_V1 */

function formatJobType(value = "") {
  const key = String(value || "").trim().toLowerCase();
  if (key === "fulltime" || key === "full-time") return "Plný úvazek";
  if (key === "parttime" || key === "part-time") return "Částečný úvazek";
  if (key === "contract") return "Kontrakt";
  if (key === "remote") return "Vzdáleně";
  return "Ostatní";
}

const jobTypeLabel = computed(() => formatJobType(normalizedJob.value.jobType));

const salaryLabel = computed(() => {
  const from = Number(normalizedJob.value.salaryFrom || 0);
  const to = Number(normalizedJob.value.salaryTo || 0);
  const currency = String(normalizedJob.value.currency || "CZK").trim() || "CZK";

  if (from > 0 && to > 0) return `${from.toLocaleString("cs-CZ")} – ${to.toLocaleString("cs-CZ")} ${currency}`;
  if (from > 0) return `Od ${from.toLocaleString("cs-CZ")} ${currency}`;
  if (to > 0) return `Do ${to.toLocaleString("cs-CZ")} ${currency}`;
  return "Mzda neuvedena";
});

const createdLabel = computed(() => {
  const value = job.value?.createdAt || job.value?.updatedAt || "";
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "nově";
  return date.toLocaleDateString("cs-CZ", { day: "2-digit", month: "2-digit", year: "numeric" });
});

async function loadJobDetail() {
  if (!jobId.value) {
    error.value = "Chybí ID pracovní nabídky.";
    return;
  }

  loading.value = true;
  error.value = "";

  try {
    const res = await fetch(`/api/work/jobs/${encodeURIComponent(jobId.value)}`, {
      method: "GET",
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(String(data?.message || "Pracovní nabídku se nepodařilo načíst."));
    }

    job.value = data?.item || null;
  } catch (err) {
    error.value = String(err?.message || "Pracovní nabídku se nepodařilo načíst.");
    job.value = null;
  } finally {
    loading.value = false;
  }
}

function goBackSafe() {
  try {
    if (window.history.length > 1) {
      router.back();
      return;
    }
  } catch (_) {}
  goToWorkListings();
}

function goToWorkListings() {
  router.push("/prace/nabidky").catch(() => {});
}

/* TM_WORK_PUBLIC_ACTIONS_GUARD_V1 */
function hasAuthHint() {
  try {
    const appUser = window.__TREZZO_APP__?.currentUser || window.__TREZZO_APP__?.auth?.currentUser || null;
    if (appUser && typeof appUser === "object") return true;

    return !!(
      window.localStorage.getItem("trezzo_user") ||
      window.localStorage.getItem("tm_user") ||
      window.localStorage.getItem("trezzo_token") ||
      window.localStorage.getItem("tm_token")
    );
  } catch (_) {
    return false;
  }
}

function goLoginFor(path, query = {}) {
  router
    .push({
      path: "/login",
      query: {
        redirect: path,
        from: "work-public",
        ...query,
      },
    })
    .catch(() => {});
}

function requireAuthFor(path, query = {}) {
  if (hasAuthHint()) {
    router.push({ path, query }).catch(() => {});
    return true;
  }

  goLoginFor(path, query);
  return false;
}
/* /TM_WORK_PUBLIC_ACTIONS_GUARD_V1 */

function goToSocialHome() {
  router.push("/prace").catch(() => {});
}

function goToCvBuilder() {
  requireAuthFor("/prace/cv", { from: "job-detail", jobId: jobId.value });
}

function goToMotivationLetter() {
  requireAuthFor("/prace/motivacni", { from: "job-detail", jobId: jobId.value });
}

/* TM_WORK_JOB_DETAIL_APPLY_UI_V1 */
async function submitApplication() {
  if (applying.value) return;

  if (!hasAuthHint()) {
    goLoginFor(route.fullPath || "/prace/nabidky", {
      action: "apply-job",
      jobId: jobId.value,
    });
    return;
  }

  applyError.value = "";
  applySuccess.value = "";

  const message = String(applyForm.message || "").trim();
  const candidateEmail = String(applyForm.email || "").trim();

  if (!jobId.value) {
    applyError.value = "Chybí ID pracovní nabídky.";
    return;
  }

  if (!message) {
    applyError.value = "Napiš prosím zprávu pro zadavatele.";
    return;
  }

  applying.value = true;

  try {
    const res = await fetch(`/api/work/jobs/${encodeURIComponent(jobId.value)}/apply`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        message,
        candidateEmail,
        candidate: {
          source: "work_job_detail",
          jobId: jobId.value,
          jobTitle: jobTitle.value,
          company: companyLabel.value,
        },
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(String(data?.message || "Reakci se nepodařilo odeslat."));
    }

    applySuccess.value = "Reakce byla odeslána zadavateli.";
    applyForm.message = "";
    await loadJobDetail();
  } catch (err) {
    applyError.value = String(err?.message || "Reakci se nepodařilo odeslat.");
  } finally {
    applying.value = false;
  }
}
/* /TM_WORK_JOB_DETAIL_APPLY_UI_V1 */

onMounted(loadJobDetail);
</script>

<style scoped>
.wjd-page {
  min-height: 100%;
  padding: 24px;
  color: #edf3ff;
  background:
    radial-gradient(circle at 10% -8%, rgba(59, 130, 246, 0.2), transparent 34%),
    radial-gradient(circle at 88% 0%, rgba(168, 85, 247, 0.18), transparent 30%),
    linear-gradient(135deg, #07111f 0%, #0b1020 52%, #120b24 100%);
}

.wjd-shell {
  max-width: 1360px;
  margin: 0 auto;
  display: grid;
  gap: 22px;
}

.wjd-hero,
.wjd-panel {
  border: 1px solid rgba(148, 163, 184, 0.16);
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.84), rgba(15, 23, 42, 0.58)),
    rgba(2, 6, 23, 0.74);
  border-radius: 30px;
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.28);
}

.wjd-hero {
  padding: 30px;
}

.wjd-hero__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 26px;
}

.wjd-hero__content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 24px;
  align-items: end;
}

.wjd-eyebrow {
  margin: 0 0 10px;
  color: #bfdbfe;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.wjd-hero h1 {
  margin: 0 0 12px;
  font-size: clamp(34px, 4vw, 64px);
  line-height: 0.94;
  letter-spacing: -0.06em;
  color: #ffffff;
}

.wjd-hero p,
.wjd-panel p {
  color: #a9b8d6;
}

.wjd-statusCard {
  border: 1px solid rgba(147, 197, 253, 0.18);
  border-radius: 24px;
  padding: 20px;
  background: rgba(15, 23, 42, 0.72);
  display: grid;
  gap: 8px;
}

.wjd-statusCard span,
.wjd-statusCard small {
  color: #9fb0cf;
}

.wjd-statusCard strong {
  color: #ffffff;
  font-size: 22px;
}

.wjd-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 22px;
  align-items: start;
}

.wjd-panel {
  padding: 26px;
}

.wjd-company {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
}

/* TM_WORK_JOB_DETAIL_DTO_POLISH_V1 */
.wjd-company__logo img{
  width:100%;
  height:100%;
  object-fit:cover;
  display:block;
}

.wjd-company__logo span{
  display:grid;
  place-items:center;
  width:100%;
  height:100%;
}

.wjd-company__logo {
  width: 58px;
  height: 58px;
  border-radius: 20px;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 950;
  color: #ffffff;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
}

.wjd-company strong {
  display: block;
  color: #ffffff;
  font-size: 20px;
}

.wjd-company span {
  color: #9fb0cf;
}

.wjd-section + .wjd-section {
  margin-top: 28px;
}

.wjd-section h2,
.wjd-apply h2 {
  margin: 0 0 12px;
  color: #ffffff;
  font-size: 26px;
}

.wjd-text {
  white-space: pre-line;
  line-height: 1.72;
}

.wjd-facts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.wjd-facts article {
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 20px;
  padding: 16px;
  background: rgba(2, 6, 23, 0.34);
}

.wjd-facts span {
  display: block;
  color: #8fa2c4;
  font-size: 12px;
  margin-bottom: 8px;
}

.wjd-facts strong {
  color: #ffffff;
}

.wjd-apply {
  position: sticky;
  top: 18px;
}

.wjd-apply code {
  color: #bfdbfe;
}

.wjd-apply__actions {
  display: grid;
  gap: 10px;
  margin-top: 20px;
}

/* TM_WORK_JOB_DETAIL_APPLY_UI_STYLE_V1 */
.wjd-applyForm {
  display: grid;
  gap: 14px;
  margin-top: 18px;
}

.wjd-field {
  display: grid;
  gap: 8px;
}

.wjd-field span {
  color: #bfdbfe;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.wjd-field input,
.wjd-field textarea {
  width: 100%;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.72);
  color: #ffffff;
  padding: 13px 14px;
  outline: none;
  font: inherit;
}

.wjd-field textarea {
  resize: vertical;
  min-height: 132px;
}

.wjd-applyNotice {
  border-radius: 16px;
  padding: 12px 14px;
  font-weight: 800;
}

.wjd-applyNotice--error {
  border: 1px solid rgba(248, 113, 113, 0.28);
  background: rgba(127, 29, 29, 0.28);
  color: #fecaca;
}

.wjd-applyNotice--success {
  border: 1px solid rgba(74, 222, 128, 0.28);
  background: rgba(20, 83, 45, 0.28);
  color: #bbf7d0;
}

.wjd-btn:disabled {
  opacity: 0.58;
  cursor: wait;
}
/* /TM_WORK_JOB_DETAIL_APPLY_UI_STYLE_V1 */

.wjd-btn {
  appearance: none;
  min-height: 46px;
  border-radius: 999px;
  border: 1px solid rgba(126, 147, 255, 0.22);
  padding: 0 18px;
  color: #edf3ff;
  cursor: pointer;
  font-weight: 900;
}

.wjd-btn--ghost {
  background: rgba(255, 255, 255, 0.07);
}

.wjd-btn--primary {
  border-color: rgba(96, 165, 250, 0.44);
  background: linear-gradient(135deg, #2563eb, #7c3aed);
}

.wjd-empty {
  text-align: center;
  color: #a9b8d6;
}

.wjd-empty--error {
  color: #fecaca;
}

@media (max-width: 900px) {
  .wjd-hero__content,
  .wjd-grid {
    grid-template-columns: 1fr;
  }

  .wjd-apply {
    position: static;
  }
}

@media (max-width: 640px) {
  .wjd-page {
    padding: 14px;
  }

  .wjd-hero,
  .wjd-panel {
    border-radius: 24px;
    padding: 20px;
  }

  .wjd-facts {
    grid-template-columns: 1fr;
  }
}

/* TM_WORK_JOB_DETAIL_LIGHT_DESIGN_V1 */
/* Work-style světlý detail nabídky */
.wjd-page{
  min-height:100vh !important;
  padding:32px 22px 64px !important;
  color:#080d1c !important;
  background:
    radial-gradient(circle at 14% 0%, rgba(91,92,240,.12), transparent 30%),
    radial-gradient(circle at 88% 8%, rgba(37,99,235,.10), transparent 28%),
    linear-gradient(180deg,#fbfcff 0%,#f5f7fb 44%,#ffffff 100%) !important;
}

.wjd-shell{
  width:min(1360px, calc(100% - 24px)) !important;
  max-width:none !important;
  margin:0 auto !important;
  gap:18px !important;
}

.wjd-hero,
.wjd-panel{
  border:1px solid #e5eaf3 !important;
  background:#ffffff !important;
  color:#080d1c !important;
  box-shadow:0 24px 70px rgba(15,23,42,.08) !important;
  backdrop-filter:none !important;
}

.wjd-hero{
  position:relative !important;
  overflow:hidden !important;
  min-height:300px !important;
  padding:32px !important;
  border-radius:34px !important;
  background:
    linear-gradient(90deg, rgba(2,6,23,.94) 0%, rgba(9,13,26,.91) 48%, rgba(67,56,202,.86) 100%),
    radial-gradient(circle at 72% 18%, rgba(99,102,241,.50), transparent 34%) !important;
}

.wjd-hero::before{
  content:"" !important;
  position:absolute !important;
  inset:0 !important;
  background:
    radial-gradient(circle at 72% 26%, rgba(255,255,255,.14), transparent 18%),
    linear-gradient(120deg, transparent 0 54%, rgba(255,255,255,.08) 54% 55%, transparent 55%) !important;
  pointer-events:none !important;
}

.wjd-hero > *{
  position:relative !important;
  z-index:1 !important;
}

.wjd-hero__nav{
  margin-bottom:34px !important;
}

.wjd-eyebrow{
  width:fit-content !important;
  border:1px solid rgba(255,255,255,.16) !important;
  border-radius:999px !important;
  padding:8px 12px !important;
  background:rgba(255,255,255,.10) !important;
  color:#dbeafe !important;
  letter-spacing:.17em !important;
}

.wjd-hero h1{
  max-width:780px !important;
  margin:22px 0 14px !important;
  color:#ffffff !important;
  font-size:clamp(44px,5.2vw,76px) !important;
  line-height:.92 !important;
  letter-spacing:-.07em !important;
  font-weight:950 !important;
}

.wjd-hero h1::after{
  content:"" !important;
  display:block !important;
  width:132px !important;
  height:8px !important;
  margin-top:18px !important;
  border-radius:999px !important;
  background:linear-gradient(90deg,#6254ff,#8b5cf6) !important;
}

.wjd-hero p{
  max-width:760px !important;
  color:rgba(226,232,240,.82) !important;
  font-size:17px !important;
  line-height:1.62 !important;
  font-weight:650 !important;
}

.wjd-statusCard{
  border:1px solid rgba(255,255,255,.14) !important;
  border-radius:26px !important;
  padding:22px !important;
  background:rgba(255,255,255,.10) !important;
  color:#ffffff !important;
  box-shadow:0 18px 48px rgba(0,0,0,.18) !important;
}

.wjd-statusCard span,
.wjd-statusCard small{
  color:rgba(226,232,240,.78) !important;
}

.wjd-statusCard strong{
  color:#ffffff !important;
  font-size:28px !important;
  line-height:1.12 !important;
}

.wjd-grid{
  grid-template-columns:minmax(0,1fr) 360px !important;
  gap:18px !important;
}

.wjd-main,
.wjd-apply{
  border-radius:30px !important;
  padding:24px !important;
}

.wjd-company{
  margin-bottom:26px !important;
}

.wjd-company__logo{
  width:58px !important;
  height:58px !important;
  border-radius:20px !important;
  background:linear-gradient(135deg,#6254ff,#4f46e5) !important;
  color:#ffffff !important;
  box-shadow:0 16px 34px rgba(79,70,229,.28) !important;
}

.wjd-company strong,
.wjd-section h2,
.wjd-apply h2,
.wjd-facts strong{
  color:#080d1c !important;
}

.wjd-company span,
.wjd-panel p,
.wjd-text,
.wjd-facts span{
  color:#667085 !important;
}

.wjd-section h2,
.wjd-apply h2{
  letter-spacing:-.04em !important;
  font-weight:950 !important;
}

.wjd-text{
  font-size:16px !important;
  line-height:1.7 !important;
  font-weight:650 !important;
}

.wjd-facts{
  gap:12px !important;
}

.wjd-facts article{
  border:1px solid #e5eaf3 !important;
  border-radius:22px !important;
  background:#fbfcff !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.9) !important;
}

.wjd-apply{
  position:sticky !important;
  top:96px !important;
}

.wjd-apply .wjd-eyebrow{
  border-color:rgba(99,102,241,.16) !important;
  background:rgba(99,102,241,.08) !important;
  color:#4f46e5 !important;
}

.wjd-apply code{
  color:#4f46e5 !important;
  background:#eef2ff !important;
  border-radius:8px !important;
  padding:2px 6px !important;
}

.wjd-field span{
  color:#334155 !important;
  font-weight:950 !important;
}

.wjd-field input,
.wjd-field textarea{
  border:1px solid #dfe5ef !important;
  background:#ffffff !important;
  color:#080d1c !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.9) !important;
}

.wjd-field input::placeholder,
.wjd-field textarea::placeholder{
  color:#7b8798 !important;
  opacity:1 !important;
}

.wjd-field input:focus,
.wjd-field textarea:focus{
  border-color:rgba(99,102,241,.42) !important;
  box-shadow:0 0 0 4px rgba(99,102,241,.10) !important;
}

.wjd-btn{
  border:1px solid #dfe5ef !important;
  background:#ffffff !important;
  color:#080d1c !important;
  box-shadow:0 10px 24px rgba(15,23,42,.08) !important;
}

.wjd-btn--primary{
  border-color:rgba(165,180,252,.50) !important;
  background:linear-gradient(135deg,#6254ff,#4f46e5) !important;
  color:#ffffff !important;
  box-shadow:0 16px 36px rgba(79,70,229,.28) !important;
}

.wjd-applyNotice--error{
  background:#fef2f2 !important;
  color:#991b1b !important;
  border-color:#fecaca !important;
}

.wjd-applyNotice--success{
  background:#f0fdf4 !important;
  color:#166534 !important;
  border-color:#bbf7d0 !important;
}

@media (max-width:900px){
  .wjd-shell{
    width:min(100%, calc(100% - 18px)) !important;
  }

  .wjd-grid,
  .wjd-hero__content{
    grid-template-columns:1fr !important;
  }

  .wjd-apply{
    position:relative !important;
    top:auto !important;
  }
}

@media (max-width:640px){
  .wjd-page{
    padding:12px !important;
  }

  .wjd-shell{
    width:100% !important;
  }

  .wjd-hero,
  .wjd-panel{
    border-radius:26px !important;
    padding:22px !important;
  }

  .wjd-hero h1{
    font-size:clamp(36px,11vw,50px) !important;
    line-height:.96 !important;
  }

  .wjd-statusCard strong{
    font-size:24px !important;
  }
}
/* /TM_WORK_JOB_DETAIL_LIGHT_DESIGN_V1 */

</style>
