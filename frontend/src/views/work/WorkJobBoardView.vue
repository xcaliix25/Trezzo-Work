<template>
  <section class="wjb-page">
    <div class="wjb-ambient wjb-ambient--one"></div>
    <div class="wjb-ambient wjb-ambient--two"></div>

    <div class="wjb-shell">
      <aside class="wjb-filter" aria-label="Filtry pracovních nabídek">
        <div class="wjb-filter__hero">
          <div class="wjb-logo">💼</div>
          <div>
            <span class="wjb-kicker">Trezzo Jobs</span>
            <h1>Práce</h1>
          </div>
        </div>

        <p class="wjb-filter__lead">
          Najdi práci, zakázku nebo remote příležitost podle typu, lokality a mzdy.
        </p>

        <div class="wjb-filter__stats">
          <div>
            <strong>{{ jobs.length }}</strong>
            <span>Celkem</span>
          </div>
          <div>
            <strong>{{ filteredJobs.length }}</strong>
            <span>Vybráno</span>
          </div>
        </div>

        <label class="wjb-field">
          <span>Hledat</span>
          <input v-model="q" placeholder="Pozice, firma, lokalita…" />
        </label>

        <label class="wjb-field">
          <span>Typ práce</span>
          <select v-model="type">
            <option value="all">Všechny typy</option>
            <option value="fulltime">Plný úvazek</option>
            <option value="parttime">Částečný úvazek</option>
            <option value="contract">Kontrakt</option>
            <option value="remote">Remote</option>
            <option value="other">Ostatní</option>
          </select>
        </label>

        <label class="wjb-field">
          <span>Řazení</span>
          <select v-model="sort">
            <option value="newest">Nejnovější</option>
            <option value="salary">Nejvyšší mzda</option>
            <option value="company">Firma A–Z</option>
          </select>
        </label>

        <button type="button" class="wjb-primary" @click="goCreate">
          <span>+</span>
          Vystavit nabídku
        </button>
      </aside>

      <main class="wjb-main">
        <header class="wjb-head">
          <div>
            <span class="wjb-eyebrow">Pracovní nabídky</span>
            <h2>Aktuální příležitosti</h2>
            <p>{{ filteredJobs.length }} aktivních nabídek podle zvolených filtrů</p>
          </div>

          <button type="button" class="wjb-ghost" @click="loadJobs">
            Obnovit
          </button>
        </header>

        <div class="wjb-toolbar">
          <span>💡 Vyber nabídku a otevři detail</span>
          <span>Mzda · Lokalita · Typ spolupráce</span>
        </div>

        <div v-if="loading" class="wjb-empty">
          <strong>Načítám nabídky…</strong>
          <span>Chvilku strpení.</span>
        </div>

        <div v-else-if="error" class="wjb-empty wjb-empty--error">
          <strong>Nepodařilo se načíst nabídky</strong>
          <span>{{ error }}</span>
        </div>

        <div v-else-if="!filteredJobs.length" class="wjb-empty">
          <strong>Žádné nabídky podle filtrů</strong>
          <span>Zkus upravit hledání, typ práce nebo řazení.</span>
        </div>

        <section v-else class="wjb-list">
          <article
            v-for="job in filteredJobs"
            :key="job.id"
            class="wjb-card"
            @click="openJob(job)"
          >
            <div class="wjb-card__logo">{{ job.companyInitial }}</div>

            <div class="wjb-card__body">
              <div class="wjb-card__top">
                <div>
                  <span class="wjb-card__company">{{ job.company }} · {{ job.location }}</span>
                  <h3>{{ job.title }}</h3>
                </div>

                <strong>{{ job.salaryLabel }}</strong>
              </div>

              <p class="wjb-card__desc">{{ job.description }}</p>

              <div class="wjb-tags">
                <span>{{ job.typeLabel }}</span>
                <span>{{ job.createdLabel }}</span>
                <span>Detail nabídky →</span>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const q = ref("");
const type = ref("all");
const sort = ref("newest");
const loading = ref(false);
const error = ref("");
const jobs = ref([]);

function jobTypeLabel(value = "") {
  const key = String(value || "").toLowerCase();
  if (key === "fulltime") return "Plný úvazek";
  if (key === "parttime") return "Částečný úvazek";
  if (key === "contract") return "Kontrakt";
  if (key === "remote") return "Remote";
  return "Ostatní";
}

function salaryLabel(job = {}) {
  const from = Number(job.salaryFrom || 0);
  const to = Number(job.salaryTo || 0);
  const currency = String(job.currency || "CZK").trim() || "CZK";

  if (from > 0 && to > 0)
    return `${from.toLocaleString("cs-CZ")} – ${to.toLocaleString("cs-CZ")} ${currency}`;
  if (from > 0) return `Od ${from.toLocaleString("cs-CZ")} ${currency}`;
  if (to > 0) return `Do ${to.toLocaleString("cs-CZ")} ${currency}`;
  return "Mzda neuvedena";
}

function createdLabel(job = {}) {
  const raw = job.createdAt || job.updatedAt || "";
  const date = raw ? new Date(raw) : null;
  if (!date || Number.isNaN(date.getTime())) return "Nově";
  return date.toLocaleDateString("cs-CZ");
}

function normalizeJob(raw = {}) {
  const id = String(raw._id || raw.id || "").trim();

  return {
    id,
    title: String(raw.title || "Pracovní nabídka").trim(),
    company: String(raw.company || "Ověřený zadavatel").trim(),
    companyInitial:
      String(raw.company || "T")
        .trim()
        .slice(0, 1)
        .toUpperCase() || "T",
    location: String(raw.location || "Lokalita neuvedena").trim(),
    jobType: String(raw.jobType || "other").trim(),
    typeLabel: jobTypeLabel(raw.jobType),
    salaryLabel: salaryLabel(raw),
    salaryMax: Math.max(
      Number(raw.salaryFrom || 0),
      Number(raw.salaryTo || 0),
      0,
    ),
    description: String(
      raw.description || "Popis nabídky zatím není doplněn.",
    ).trim(),
    createdLabel: createdLabel(raw),
    createdAt: raw.createdAt || raw.updatedAt || "",
  };
}

async function loadJobs() {
  loading.value = true;
  error.value = "";

  try {
    const res = await fetch("/api/work/jobs", {
      method: "GET",
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(
        String(data?.message || "Pracovní nabídky se nepodařilo načíst."),
      );
    }

    jobs.value = Array.isArray(data?.items)
      ? data.items.map(normalizeJob).filter((job) => job.id)
      : [];
  } catch (err) {
    error.value = String(
      err?.message || "Pracovní nabídky se nepodařilo načíst.",
    );
    jobs.value = [];
  } finally {
    loading.value = false;
  }
}

const filteredJobs = computed(() => {
  const needle = String(q.value || "")
    .trim()
    .toLowerCase();

  const list = jobs.value.filter((job) => {
    if (type.value !== "all" && job.jobType !== type.value) return false;
    if (!needle) return true;

    return [
      job.title,
      job.company,
      job.location,
      job.description,
      job.typeLabel,
    ]
      .join(" ")
      .toLowerCase()
      .includes(needle);
  });

  return [...list].sort((a, b) => {
    if (sort.value === "salary") return b.salaryMax - a.salaryMax;
    if (sort.value === "company")
      return a.company.localeCompare(b.company, "cs");
    return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
  });
});

function openJob(job) {
  if (!job?.id) return;
  router.push(`/prace/nabidky/${encodeURIComponent(job.id)}`).catch(() => {});
}

/* TM_WORK_JOB_BOARD_CREATE_GUARD_V1 */
function hasAuthHint() {
  try {
    const appUser =
      window.__TREZZO_APP__?.currentUser ||
      window.__TREZZO_APP__?.auth?.currentUser ||
      null;

    if (appUser && typeof appUser === "object") return true;

    return !!(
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
        ...query,
      },
    })
    .catch(() => {});
}
/* /TM_WORK_JOB_BOARD_CREATE_GUARD_V1 */

function goCreate() {
  if (!hasAuthHint()) {
    goLoginFor("/prace/vytvorit", { action: "create-work-job" });
    return;
  }

  router.push("/prace/vytvorit").catch(() => {});
}

onMounted(loadJobs);
</script>

<style scoped>
/* TM_WORK_JOB_BOARD_PRO_VIEW_V3 */
.wjb-page {
  position: relative;
  min-height: calc(100vh - 86px);
  overflow: hidden;
  padding: 34px 28px 84px;
  color: #eef4ff;
  background:
    radial-gradient(circle at 12% -10%, rgba(59, 130, 246, 0.36), transparent 34%),
    radial-gradient(circle at 92% 0%, rgba(124, 58, 237, 0.3), transparent 32%),
    linear-gradient(135deg, #050816 0%, #07111f 48%, #120b24 100%);
}

.wjb-ambient {
  position: absolute;
  pointer-events: none;
  border-radius: 999px;
  filter: blur(46px);
  opacity: 0.62;
}

.wjb-ambient--one {
  width: 280px;
  height: 280px;
  left: 8%;
  top: 8%;
  background: rgba(37, 99, 235, 0.32);
}

.wjb-ambient--two {
  width: 320px;
  height: 320px;
  right: 9%;
  bottom: 8%;
  background: rgba(168, 85, 247, 0.22);
}

.wjb-shell {
  position: relative;
  z-index: 1;
  width: min(1520px, 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  gap: 22px;
  align-items: start;
}

.wjb-filter,
.wjb-main,
.wjb-card,
.wjb-toolbar,
.wjb-empty {
  border: 1px solid rgba(191, 219, 254, 0.14);
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.72)),
    rgba(2, 6, 23, 0.82);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.34);
  backdrop-filter: blur(18px);
}

.wjb-filter {
  position: sticky;
  top: 112px;
  display: grid;
  gap: 18px;
  padding: 26px;
  border-radius: 32px;
}

.wjb-filter__hero {
  display: flex;
  gap: 14px;
  align-items: center;
}

.wjb-logo {
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  border-radius: 20px;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: #ffffff;
  font-size: 24px;
  box-shadow: 0 18px 40px rgba(37, 99, 235, 0.28);
}

.wjb-kicker,
.wjb-eyebrow {
  display: inline-flex;
  color: #60a5fa;
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.wjb-filter h1,
.wjb-head h2,
.wjb-card h3,
.wjb-card strong,
.wjb-empty strong {
  margin: 0;
  color: #ffffff;
}

.wjb-filter h1 {
  margin-top: 4px;
  font-size: clamp(30px, 4vw, 44px);
  line-height: 0.95;
  letter-spacing: -0.05em;
}

.wjb-filter__lead,
.wjb-head p,
.wjb-card p,
.wjb-empty span {
  margin: 0;
  color: #a9b8d6;
}

.wjb-filter__lead {
  line-height: 1.65;
}

.wjb-filter__stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.wjb-filter__stats div {
  min-height: 82px;
  display: grid;
  align-content: center;
  gap: 4px;
  border-radius: 22px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(191, 219, 254, 0.1);
}

.wjb-filter__stats strong {
  color: #ffffff;
  font-size: 28px;
  line-height: 1;
}

.wjb-filter__stats span {
  color: #a9b8d6;
  font-size: 12px;
  font-weight: 850;
}

.wjb-field {
  display: grid;
  gap: 8px;
}

.wjb-field span {
  color: #c7d2fe;
  font-size: 13px;
  font-weight: 950;
}

.wjb-field input,
.wjb-field select {
  width: 100%;
  min-height: 54px;
  border-radius: 18px;
  border: 1px solid rgba(191, 219, 254, 0.14);
  background: rgba(8, 14, 25, 0.92);
  padding: 0 15px;
  color: #f8fafc;
  outline: none;
  font-weight: 800;
}

.wjb-field input:focus,
.wjb-field select:focus {
  border-color: rgba(96, 165, 250, 0.58);
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.16);
}

.wjb-primary,
.wjb-ghost {
  min-height: 52px;
  border-radius: 999px;
  border: 0;
  padding: 0 18px;
  font-weight: 950;
  cursor: pointer;
}

.wjb-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #ffffff;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  box-shadow: 0 18px 44px rgba(37, 99, 235, 0.28);
}

.wjb-primary span {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
}

.wjb-ghost {
  color: #eef4ff;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(191, 219, 254, 0.14);
}

.wjb-main {
  border-radius: 34px;
  padding: 28px;
}

.wjb-head {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  margin-bottom: 16px;
}

.wjb-head h2 {
  margin-top: 6px;
  font-size: clamp(28px, 4vw, 46px);
  line-height: 1;
  letter-spacing: -0.055em;
}

.wjb-head p {
  margin-top: 10px;
}

.wjb-toolbar {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 18px;
  border-radius: 22px;
  padding: 13px 16px;
  color: #dbeafe;
  font-size: 13px;
  font-weight: 900;
}

.wjb-list {
  display: grid;
  gap: 16px;
}

.wjb-card {
  display: grid;
  grid-template-columns: 66px minmax(0, 1fr);
  gap: 18px;
  padding: 20px;
  border-radius: 28px;
  cursor: pointer;
  transition:
    transform 0.16s ease,
    border-color 0.16s ease,
    background 0.16s ease;
}

.wjb-card:hover {
  transform: translateY(-3px);
  border-color: rgba(96, 165, 250, 0.42);
  background:
    linear-gradient(180deg, rgba(30, 41, 59, 0.94), rgba(15, 23, 42, 0.78)),
    rgba(2, 6, 23, 0.86);
}

.wjb-card__logo {
  width: 66px;
  height: 66px;
  display: grid;
  place-items: center;
  border-radius: 23px;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: #ffffff;
  font-size: 21px;
  font-weight: 950;
  box-shadow: 0 18px 38px rgba(37, 99, 235, 0.24);
}

.wjb-card__top {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  align-items: flex-start;
}

.wjb-card__company {
  display: block;
  margin-bottom: 6px;
  color: #93c5fd;
  font-size: 13px;
  font-weight: 900;
}

.wjb-card h3 {
  font-size: clamp(20px, 2vw, 26px);
  line-height: 1.12;
  letter-spacing: -0.035em;
}

.wjb-card strong {
  white-space: nowrap;
  border-radius: 999px;
  padding: 10px 13px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(191, 219, 254, 0.12);
  font-size: 13px;
}

.wjb-card__desc {
  margin-top: 13px !important;
  color: #b6c5e4;
  line-height: 1.65;
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.wjb-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 16px;
}

.wjb-tags span {
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  color: #dbeafe;
  border: 1px solid rgba(191, 219, 254, 0.12);
  padding: 8px 11px;
  font-size: 12px;
  font-weight: 900;
}

.wjb-empty {
  display: grid;
  gap: 6px;
  border-radius: 26px;
  padding: 24px;
}

.wjb-empty--error {
  border-color: rgba(248, 113, 113, 0.26);
  background:
    linear-gradient(180deg, rgba(127, 29, 29, 0.32), rgba(15, 23, 42, 0.72)),
    rgba(2, 6, 23, 0.82);
}

@media (max-width: 980px) {
  .wjb-page {
    padding: 18px 14px 70px;
  }

  .wjb-shell {
    grid-template-columns: 1fr;
  }

  .wjb-filter {
    position: relative;
    top: auto;
  }
}

@media (max-width: 640px) {
  .wjb-main,
  .wjb-filter {
    padding: 18px;
    border-radius: 26px;
  }

  .wjb-head,
  .wjb-card__top {
    display: grid;
  }

  .wjb-card {
    grid-template-columns: 1fr;
  }

  .wjb-card__logo {
    width: 58px;
    height: 58px;
  }

  .wjb-card strong {
    white-space: normal;
    width: fit-content;
  }

  .wjb-toolbar {
    display: grid;
  }
}

/* TM_WORK_JOB_BOARD_DESKTOP_WIDTH_V1 */
@media (min-width: 1281px) {
  .wjb-page {
    padding: 34px clamp(28px, 5vw, 82px) 84px;
  }

  .wjb-shell {
    width: min(1640px, 100%);
    grid-template-columns: 330px minmax(760px, 1fr);
    gap: 28px;
  }

  .wjb-main {
    min-height: 420px;
  }

  .wjb-card {
    grid-template-columns: 72px minmax(0, 1fr);
    padding: 24px;
  }

  .wjb-card__logo {
    width: 72px;
    height: 72px;
  }
}

/* TM_WORK_JOB_BOARD_MEDIUM_RESPONSIVE_FIX_V1 */
@media (min-width: 981px) and (max-width: 1280px) {
  .wjb-page {
    padding: 28px 24px 76px;
    overflow-x: hidden;
  }

  .wjb-shell {
    width: min(980px, 100%);
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .wjb-filter {
    position: relative;
    top: auto;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    align-items: start;
  }

  .wjb-filter__hero,
  .wjb-filter__lead,
  .wjb-filter__stats,
  .wjb-primary {
    grid-column: 1 / -1;
  }

  .wjb-main {
    min-width: 0;
  }

  .wjb-toolbar {
    overflow: hidden;
  }

  .wjb-card {
    min-width: 0;
  }
}
/* /TM_WORK_JOB_BOARD_MEDIUM_RESPONSIVE_FIX_V1 */
/* /TM_WORK_JOB_BOARD_DESKTOP_WIDTH_V1 */
/* /TM_WORK_JOB_BOARD_PRO_VIEW_V3 */
</style>
