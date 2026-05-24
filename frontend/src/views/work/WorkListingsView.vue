<template>
  <section class="wl-page">
    <div class="wl-shell">
      <header class="wl-hero">
        <div class="wl-hero__nav">
          <button type="button" class="wl-backBtn" @click="goBackSafe()">
            ← Zpět
          </button>
          <button type="button" class="wl-backBtn" @click="goToSocialHome()">
            🏠 Domů
          </button>
          <button type="button" class="wl-createBtn" @click="goToWorkCreate()">
            ＋ Vytvořit pracovní nabídku
          </button>
        </div>

        <div class="wl-hero__content">
          <div class="wl-hero__eyebrow">Trezzo Práce · reálné nabídky</div>
          <h1>Pracovní nabídky</h1>
          <p>
            Přehled aktivních pracovních pozic z databáze Trezza. Stránka je
            připravená na velké množství nabídek, rychlé filtrování a chytré
            řazení.
          </p>

          <div class="wl-hero__chips">
            <span class="wl-chip">Reálné nabídky</span>
            <span class="wl-chip">Aktivní pozice</span>
            <span class="wl-chip">Vzdáleně / hybridně</span>
            <span class="wl-chip">Firmy a zadavatelé</span>
          </div>
        </div>

        <div class="wl-hero__stats">
          <article class="wl-statCard">
            <strong>{{ items.length }}</strong>
            <span>aktivních nabídek</span>
          </article>
          <article class="wl-statCard">
            <strong>{{ filteredItems.length }}</strong>
            <span>zobrazeno po filtrech</span>
          </article>
          <article class="wl-statCard">
            <strong>{{ remoteCount }}</strong>
            <span>vzdálené nabídky</span>
          </article>
        </div>
      </header>

      <section class="wl-panel wl-filterBoard">
        <div class="wl-panel__head wl-panel__head--split">
          <div>
            <h2>Filtrovat nabídky</h2>
            <p>
              Rychlé hledání, filtr typu práce a chytré řazení pro větší
              množství nabídek.
            </p>
          </div>

          <button type="button" class="wl-createBtn" @click="goToWorkCreate()">
            ＋ Přidat pracovní nabídku
          </button>
        </div>

        <div class="wl-filters">
          <div class="wl-filterPills">
            <span v-for="pill in filterPills" :key="pill" class="wl-pill">
              {{ pill }}
            </span>
          </div>

          <div class="wl-searchRow">
            <label class="wl-searchBox">
              <span>Hledat</span>
              <input
                v-model="search"
                type="text"
                placeholder="Např. Vue, remote, Praha, frontend, marketing"
              />
            </label>

            <label class="wl-selectBox">
              <span>Region</span>
              <select v-model="region">
                <option value="all">Všechny regiony</option>
                <option value="cz">Česko</option>
                <option value="remote">Pouze remote</option>
              </select>
            </label>

            <label class="wl-selectBox">
              <span>Typ</span>
              <select v-model="employment">
                <option value="all">Všechny typy</option>
                <option value="full-time">Plný úvazek</option>
                <option value="part-time">Částečný úvazek</option>
                <option value="contract">Kontrakt</option>
                <option value="remote">Vzdáleně</option>
                <option value="other">Ostatní</option>
              </select>
            </label>

            <label class="wl-selectBox">
              <span>Řazení</span>
              <select v-model="sortMode">
                <option value="smart">Chytré doporučení</option>
                <option value="newest">Nejnovější</option>
                <option value="salary_high">Nejvyšší mzda</option>
                <option value="salary_low">Nejnižší mzda</option>
                <option value="company">Firma A–Z</option>
              </select>
            </label>

            <label class="wl-selectBox">
              <span>Chytrý filtr</span>
              <select v-model="smartFilter">
                <option value="all">Všechny nabídky</option>
                <option value="recommended">Doporučené</option>
                <option value="remote">Vzdáleně</option>
                <option value="fresh">Nové nabídky</option>
                <option value="high_salary">Vyšší mzda</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section v-if="showCreatePanel" class="wl-panel wl-createPanel">
        <!-- TM_WORK_LISTINGS_CREATE_PANEL_V1 -->
        <div class="wl-panel__head wl-panel__head--split">
          <div>
            <h2>Vytvořit pracovní nabídku</h2>
            <p>
              Reálný publikační formulář. Po uložení se nabídka zapíše do
              <code>/api/work/jobs</code> a hned se zobrazí v pracovním feedu.
            </p>
          </div>

          <button type="button" class="wl-linkBtn" @click="closeCreatePanel()">
            Zavřít
          </button>
        </div>

        <form class="wl-createForm" @submit.prevent="submitJobListing">
          <label class="wl-formField wl-formField--wide">
            <span>Název pozice</span>
            <input
              v-model.trim="jobForm.title"
              type="text"
              maxlength="180"
              required
            />
          </label>

          <label class="wl-formField">
            <span>Firma / zadavatel</span>
            <input
              v-model.trim="jobForm.company"
              type="text"
              maxlength="180"
              required
            />
          </label>

          <label class="wl-formField">
            <span>Lokalita</span>
            <input
              v-model.trim="jobForm.location"
              type="text"
              maxlength="180"
            />
          </label>

          <label class="wl-formField">
            <span>Typ spolupráce</span>
            <select v-model="jobForm.jobType">
              <option value="fulltime">Plný úvazek</option>
              <option value="parttime">Částečný úvazek</option>
              <option value="contract">Kontrakt</option>
              <option value="remote">Remote</option>
              <option value="other">Ostatní</option>
            </select>
          </label>

          <label class="wl-formField">
            <span>Mzda od</span>
            <input
              v-model="jobForm.salaryFrom"
              type="number"
              min="0"
              step="1000"
            />
          </label>

          <label class="wl-formField">
            <span>Mzda do</span>
            <input
              v-model="jobForm.salaryTo"
              type="number"
              min="0"
              step="1000"
            />
          </label>

          <label class="wl-formField wl-formField--wide">
            <span>Popis nabídky</span>
            <textarea
              v-model.trim="jobForm.description"
              maxlength="20000"
              rows="7"
              required
            ></textarea>
          </label>

          <div
            v-if="createError"
            class="wl-createMessage wl-createMessage--error"
          >
            {{ createError }}
          </div>
          <div
            v-if="createSuccess"
            class="wl-createMessage wl-createMessage--success"
          >
            {{ createSuccess }}
          </div>

          <div class="wl-createActions">
            <button type="button" class="wl-linkBtn" @click="resetJobForm()">
              Vyčistit
            </button>
            <button type="submit" class="wl-createBtn" :disabled="creating">
              {{ creating ? "Publikuji…" : "Publikovat nabídku" }}
            </button>
          </div>
        </form>
        <!-- /TM_WORK_LISTINGS_CREATE_PANEL_V1 -->
      </section>

      <section class="wl-panel wl-resultsBoard">
        <div class="wl-panel__head wl-panel__head--split">
          <div>
            <h2>Aktivní pracovní nabídky</h2>
            <p>
              Kompaktní přehled aktivních pracovních nabídek. Kliknutím otevřeš
              konkrétní nabídku.
            </p>
          </div>

          <button type="button" class="wl-linkBtn" @click="loadWorkJobs()">
            ↻ Obnovit
          </button>
        </div>

        <div v-if="loading" class="wl-emptyState">
          Načítám reálné pracovní nabídky…
        </div>

        <div v-else-if="error" class="wl-emptyState wl-emptyState--error">
          {{ error }}
        </div>

        <div v-else-if="!filteredItems.length" class="wl-emptyState">
          Zatím tu nejsou žádné reálné pracovní nabídky podle zvolených filtrů.
        </div>

        <div v-else class="wl-grid">
          <article
            v-for="item in filteredItems"
            :key="item.id"
            class="wl-card"
            @click="selectListing(item)"
          >
            <div class="wl-card__top">
              <div class="wl-card__brand">
                <div class="wl-card__logo">{{ item.logo }}</div>
                <div>
                  <strong>{{ item.company }}</strong>
                  <span>{{ item.location }}</span>
                </div>
              </div>
              <span class="wl-badge">{{ item.badge }}</span>
            </div>

            <h3>{{ item.title }}</h3>
            <div v-if="item.smartBadges?.length" class="wl-smartBadges">
              <span
                v-for="badge in item.smartBadges"
                :key="badge"
                class="wl-smartBadge"
              >
                {{ badge }}
              </span>
            </div>
            <p>{{ item.summary }}</p>

            <div class="wl-card__tags">
              <span v-for="tag in item.tags" :key="tag" class="wl-miniTag">
                {{ tag }}
              </span>
            </div>

            <div class="wl-card__meta">
              <strong>{{ item.price }}</strong>
              <span>{{ item.time }}</span>
            </div>
          </article>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const search = ref("");
const region = ref("all");
const employment = ref("all");
const sortMode = ref("smart");
const smartFilter = ref("all");
const loading = ref(false);
const error = ref("");
const apiItems = ref([]);
const creating = ref(false);
const createError = ref("");
const createSuccess = ref("");

const jobForm = reactive({
  title: "",
  company: "",
  location: "",
  jobType: "fulltime",
  salaryFrom: "",
  salaryTo: "",
  description: "",
});

const showCreatePanel = computed(
  () => String(route.query.create || "") === "1",
);

const filterPills = [
  "Vzdáleně",
  "Plný úvazek",
  "Částečný úvazek",
  "Kontrakt",
  "Aktivní nabídky",
  "Chytré řazení",
  "Doporučené",
  "Vyšší mzda",
];

function normalizeJobType(value = "") {
  const key = String(value || "")
    .trim()
    .toLowerCase();
  if (key === "fulltime") return "full-time";
  if (key === "parttime") return "part-time";
  if (key === "contract") return "contract";
  if (key === "remote") return "remote";
  return "other";
}

function formatJobTypeLabel(value = "") {
  const key = String(value || "")
    .trim()
    .toLowerCase();
  if (key === "full-time") return "Plný úvazek";
  if (key === "part-time") return "Částečný úvazek";
  if (key === "contract") return "Kontrakt";
  if (key === "remote") return "Vzdáleně";
  return "Ostatní";
}

function salaryMaxValue(item = {}) {
  const raw = item?.raw || item || {};
  const to = Number(raw.salaryTo || 0);
  const from = Number(raw.salaryFrom || 0);
  return Math.max(to, from, 0);
}

function normalizeText(value = "") {
  return String(value || "")
    .trim()
    .toLowerCase();
}

function isFreshJob(raw = {}) {
  const value = raw.createdAt || raw.updatedAt || "";
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return false;
  const ageMs = Date.now() - date.getTime();
  return ageMs >= 0 && ageMs <= 1000 * 60 * 60 * 24 * 14;
}

function getSmartBadges(raw = {}, jobType = "") {
  const badges = [];
  const maxSalary = salaryMaxValue(raw);
  const haystack = normalizeText(
    [raw.title, raw.company, raw.location, raw.description, raw.jobType]
      .filter(Boolean)
      .join(" "),
  );

  if (
    jobType === "remote" ||
    haystack.includes("remote") ||
    haystack.includes("vzdálen")
  )
    badges.push("Vzdáleně");
  if (isFreshJob(raw)) badges.push("Nové");
  if (maxSalary >= 70000) badges.push("Vyšší mzda");
  if (haystack.includes("senior")) badges.push("Senior");
  if (haystack.includes("junior")) badges.push("Junior");
  if (haystack.includes("vue") || haystack.includes("frontend"))
    badges.push("Frontend");

  return badges.slice(0, 4);
}

function getSmartScore(item = {}, q = "") {
  const raw = item.raw || {};
  let score = 0;
  const text = normalizeText(
    [
      item.title,
      item.company,
      item.location,
      item.summary,
      item.badge,
      ...(Array.isArray(item.tags) ? item.tags : []),
    ].join(" "),
  );

  if (item.employment === "remote" || item.region === "remote") score += 30;
  if (isFreshJob(raw)) score += 25;
  if (salaryMaxValue(item) >= 70000) score += 20;
  if (String(item.company || "").trim()) score += 8;
  if (
    String(item.location || "").trim() &&
    item.location !== "Lokalita neuvedena"
  )
    score += 8;

  if (q) {
    for (const word of q.split(/\s+/).filter(Boolean)) {
      if (text.includes(word)) score += 18;
    }
  }

  return score;
}

function formatSalary(item = {}) {
  const from = Number(item.salaryFrom || 0);
  const to = Number(item.salaryTo || 0);
  const currency = String(item.currency || "CZK").trim() || "CZK";

  if (from > 0 && to > 0) {
    return `${from.toLocaleString("cs-CZ")} – ${to.toLocaleString("cs-CZ")} ${currency}`;
  }
  if (from > 0) return `Od ${from.toLocaleString("cs-CZ")} ${currency}`;
  if (to > 0) return `Do ${to.toLocaleString("cs-CZ")} ${currency}`;
  return "Mzda neuvedena";
}

function formatTime(raw = {}) {
  const value = raw.createdAt || raw.updatedAt || "";
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "nově";
  return date.toLocaleDateString("cs-CZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function normalizeApiJob(raw = {}) {
  const id = String(raw._id || raw.id || "").trim();
  const jobType = normalizeJobType(raw.jobType);
  const title = String(raw.title || "Pracovní nabídka").trim();
  const company = String(raw.company || "Ověřený zadavatel").trim();
  const location = String(raw.location || "Lokalita neuvedena").trim();
  const description = String(raw.description || "").trim();

  return {
    id: id || `api_${Date.now()}`,
    company,
    logo: company.slice(0, 1).toUpperCase() || "T",
    location,
    badge: formatJobTypeLabel(jobType),
    title,
    summary: description || "Reálná pracovní nabídka z Trezzo databáze.",
    price: formatSalary(raw),
    time: formatTime(raw),
    region: jobType === "remote" ? "remote" : "cz",
    employment: jobType,
    tags: [formatJobTypeLabel(jobType), location].filter(Boolean),
    smartBadges: getSmartBadges(raw, jobType),
    raw,
  };
}

async function loadWorkJobs() {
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

    const list = Array.isArray(data?.items) ? data.items : [];
    apiItems.value = list.map((item) => normalizeApiJob(item));
  } catch (err) {
    error.value = String(
      err?.message || "Pracovní nabídky se nepodařilo načíst.",
    );
    apiItems.value = [];
  } finally {
    loading.value = false;
  }
}

const items = computed(() => {
  // TM_WORK_LISTINGS_REAL_JOBS_ONLY_V3
  return Array.isArray(apiItems.value) ? apiItems.value : [];
});

const remoteCount = computed(
  () =>
    items.value.filter(
      (item) => item.region === "remote" || item.employment === "remote",
    ).length,
);

const filteredItems = computed(() => {
  const q = String(search.value || "")
    .trim()
    .toLowerCase();
  const selectedRegion = String(region.value || "all").trim();
  const selectedEmployment = String(employment.value || "all").trim();
  const selectedSmartFilter = String(smartFilter.value || "all").trim();

  const list = items.value.filter((item) => {
    if (selectedRegion !== "all" && item.region !== selectedRegion)
      return false;
    if (selectedEmployment !== "all" && item.employment !== selectedEmployment)
      return false;

    if (selectedSmartFilter === "recommended" && getSmartScore(item, q) < 30)
      return false;
    if (
      selectedSmartFilter === "remote" &&
      item.region !== "remote" &&
      item.employment !== "remote"
    )
      return false;
    if (selectedSmartFilter === "fresh" && !isFreshJob(item.raw || {}))
      return false;
    if (selectedSmartFilter === "high_salary" && salaryMaxValue(item) < 70000)
      return false;

    if (!q) return true;

    const haystack = [
      item.company,
      item.location,
      item.badge,
      item.title,
      item.summary,
      ...(Array.isArray(item.tags) ? item.tags : []),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });

  return [...list].sort((a, b) => {
    if (sortMode.value === "smart")
      return getSmartScore(b, q) - getSmartScore(a, q);
    if (sortMode.value === "salary_high")
      return salaryMaxValue(b) - salaryMaxValue(a);
    if (sortMode.value === "salary_low")
      return salaryMaxValue(a) - salaryMaxValue(b);
    if (sortMode.value === "company")
      return String(a.company || "").localeCompare(
        String(b.company || ""),
        "cs",
      );
    return String(b.raw?.createdAt || "").localeCompare(
      String(a.raw?.createdAt || ""),
    );
  });
});

function goBackSafe() {
  try {
    if (window.history.length > 1) {
      router.back();
      return;
    }
  } catch (_) {}
  router.push("/prace").catch(() => {});
}

function goToSocialHome() {
  router.push("/prace").catch(() => {});
}

function goToWorkCreate(type = "job-offer") {
  const nextType = String(type || "job-offer").trim() || "job-offer";
  router
    .push({
      path: "/prace/nabidky",
      query: { create: "1", type: nextType, from: "work-listings" },
    })
    .catch(() => {});
}

function closeCreatePanel() {
  router.replace({ path: "/prace/nabidky", query: {} }).catch(() => {});
}

function resetJobForm() {
  jobForm.title = "";
  jobForm.company = "";
  jobForm.location = "";
  jobForm.jobType = "fulltime";
  jobForm.salaryFrom = "";
  jobForm.salaryTo = "";
  jobForm.description = "";
  createError.value = "";
  createSuccess.value = "";
}

function cleanSalary(value = "") {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

async function submitJobListing() {
  createError.value = "";
  createSuccess.value = "";

  const payload = {
    title: String(jobForm.title || "").trim(),
    company: String(jobForm.company || "").trim(),
    location: String(jobForm.location || "").trim(),
    jobType: String(jobForm.jobType || "fulltime").trim(),
    salaryFrom: cleanSalary(jobForm.salaryFrom),
    salaryTo: cleanSalary(jobForm.salaryTo),
    description: String(jobForm.description || "").trim(),
  };

  if (!payload.title || !payload.company || !payload.description) {
    createError.value = "Vyplň název pozice, firmu a popis nabídky.";
    return;
  }

  creating.value = true;

  try {
    const res = await fetch("/api/work/jobs", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(
        String(data?.message || "Nabídku se nepodařilo publikovat."),
      );
    }

    createSuccess.value = "Nabídka byla publikována.";
    resetJobForm();
    await loadWorkJobs();

    router
      .replace({
        path: "/prace/nabidky",
        query: data?.item?._id ? { jobId: String(data.item._id) } : {},
      })
      .catch(() => {});
  } catch (err) {
    createError.value = String(
      err?.message || "Nabídku se nepodařilo publikovat.",
    );
  } finally {
    creating.value = false;
  }
}

function selectListing(item = {}) {
  const id = String(item?.id || item?._id || item?.raw?._id || "").trim();
  if (id) {
    router
      .push({ path: `/prace/nabidky/${encodeURIComponent(id)}` })
      .catch(() => {});
    return;
  }

  goToWorkCreate("job-offer");
}

onMounted(loadWorkJobs);
</script>

<style scoped>
.wl-page {
  min-height: 100%;
  padding: 24px;
  color: #edf3ff;
  background:
    radial-gradient(
      circle at 14% -4%,
      rgba(59, 130, 246, 0.2),
      transparent 34%
    ),
    radial-gradient(
      circle at 92% 4%,
      rgba(168, 85, 247, 0.18),
      transparent 32%
    ),
    linear-gradient(135deg, #07111f 0%, #0b1020 48%, #120b24 100%);
}

.wl-shell {
  max-width: 1440px;
  margin: 0 auto;
  display: grid;
  gap: 22px;
}

.wl-hero,
.wl-panel,
.wl-card {
  border: 1px solid rgba(148, 163, 184, 0.16);
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.82), rgba(15, 23, 42, 0.58)),
    rgba(2, 6, 23, 0.74);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 24px 70px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(18px);
}

.wl-hero {
  border-radius: 34px;
  padding: 34px;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(320px, 0.65fr);
  gap: 22px;
}

.wl-hero__nav {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.wl-hero__eyebrow {
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-weight: 900;
  color: #bfdbfe;
  margin-bottom: 12px;
}

.wl-hero h1 {
  margin: 0 0 12px;
  font-size: clamp(34px, 5vw, 56px);
  line-height: 1.02;
  color: #ffffff;
}

.wl-hero p,
.wl-panel__head p,
.wl-card p {
  color: #a9b8d6;
}

.wl-hero__chips,
.wl-filterPills,
.wl-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.wl-hero__chips {
  margin-top: 18px;
}

.wl-chip,
.wl-badge,
.wl-miniTag,
.wl-pill {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(191, 219, 254, 0.14);
  background: rgba(255, 255, 255, 0.055);
  color: #e8f0ff;
  font-size: 13px;
  font-weight: 800;
}

.wl-hero__stats {
  display: grid;
  gap: 14px;
}

.wl-statCard {
  border-radius: 26px;
  padding: 22px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.wl-statCard strong {
  display: block;
  font-size: 34px;
  color: #ffffff;
}

.wl-statCard span {
  display: block;
  margin-top: 6px;
  color: #9fb0cf;
}

.wl-panel {
  border-radius: 30px;
  padding: 28px;
}

.wl-panel__head h2 {
  margin: 0 0 8px;
  font-size: 28px;
  color: #ffffff;
}

.wl-panel__head--split {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
  flex-wrap: wrap;
}

.wl-filters {
  margin-top: 22px;
  display: grid;
  gap: 18px;
}

.wl-searchRow {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(220px, 0.4fr) minmax(
      220px,
      0.4fr
    );
  gap: 14px;
}

.wl-searchBox,
.wl-selectBox {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wl-searchBox span,
.wl-selectBox span {
  font-size: 13px;
  font-weight: 900;
  color: #cdd9f3;
}

.wl-searchBox input,
.wl-selectBox select {
  appearance: none;
  outline: none;
  width: 100%;
  min-height: 56px;
  border-radius: 18px;
  border: 1px solid rgba(191, 219, 254, 0.12);
  background: rgba(8, 14, 25, 0.86);
  color: #edf3ff;
  padding: 0 18px;
  font-size: 16px;
}

.wl-emptyState {
  margin-top: 20px;
  border-radius: 26px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(10, 18, 43, 0.62);
  color: #c8d6f4;
  padding: 26px;
  font-weight: 850;
}

.wl-emptyState--error {
  color: #fecaca;
  border-color: rgba(248, 113, 113, 0.22);
}

.wl-grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.wl-card {
  border-radius: 28px;
  padding: 22px;
  cursor: pointer;
  transition:
    transform 160ms ease,
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.wl-card:hover {
  transform: translateY(-3px);
  border-color: rgba(96, 165, 250, 0.34);
}

.wl-card__top,
.wl-card__meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.wl-card__brand {
  display: flex;
  gap: 12px;
  align-items: center;
}

.wl-card__logo {
  width: 50px;
  height: 50px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #2563eb, #7c3aed);
  color: #ffffff;
  font-weight: 950;
  font-size: 18px;
}

.wl-card__brand strong,
.wl-card h3 {
  color: #ffffff;
}

.wl-card__brand span {
  display: block;
  margin-top: 4px;
  color: #9fb0cf;
  font-size: 14px;
}

.wl-card h3 {
  margin: 20px 0 12px;
  font-size: 24px;
  line-height: 1.14;
}

.wl-miniTag {
  min-height: 32px;
  padding: 0 12px;
  font-size: 12px;
}

.wl-card__meta {
  margin-top: 18px;
  align-items: center;
}

.wl-card__meta strong {
  color: #ffffff;
  font-size: 20px;
}

.wl-card__meta span {
  color: #90a3c3;
}

.wl-backBtn,
.wl-createBtn,
.wl-linkBtn {
  appearance: none;
  border-radius: 999px;
  border: 1px solid rgba(126, 147, 255, 0.22);
  min-height: 42px;
  padding: 0 16px;
  font-weight: 850;
  cursor: pointer;
  color: #eaf1ff;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 12px 28px rgba(0, 0, 0, 0.18);
}

.wl-createBtn,
.wl-linkBtn {
  background: linear-gradient(
    135deg,
    rgba(37, 99, 235, 0.92),
    rgba(124, 58, 237, 0.9)
  );
}

.wl-backBtn {
  background: rgba(15, 23, 42, 0.72);
}

.wl-pill {
  pointer-events: none;
  opacity: 0.92;
}

@media (max-width: 1180px) {
  .wl-hero,
  .wl-grid,
  .wl-searchRow {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 760px) {
  .wl-page {
    padding: 14px;
  }

  .wl-hero,
  .wl-panel,
  .wl-card {
    border-radius: 24px;
  }

  .wl-hero,
  .wl-panel {
    padding: 20px;
  }

  .wl-hero h1 {
    font-size: 34px;
  }

  .wl-panel__head h2 {
    font-size: 24px;
  }

  .wl-card h3 {
    font-size: 21px;
  }
}

/* TM_WORK_LISTINGS_FRONTEND_COMPACT_V1 */
.wl-page {
  padding: 18px;
}

.wl-shell {
  gap: 14px;
}

.wl-hero {
  min-height: 0;
  padding: 22px;
  border-radius: 26px;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: start;
}

.wl-hero h1 {
  font-size: clamp(28px, 3.2vw, 42px);
  margin-bottom: 8px;
}

.wl-hero p {
  max-width: 760px;
  margin: 0;
}

.wl-hero__chips {
  margin-top: 12px;
}

.wl-hero__stats {
  grid-template-columns: 1fr;
  gap: 10px;
}

.wl-statCard {
  padding: 14px 16px;
  border-radius: 18px;
}

.wl-statCard strong {
  font-size: 26px;
}

.wl-statCard span {
  font-size: 13px;
}

.wl-panel {
  padding: 20px;
  border-radius: 24px;
}

.wl-panel__head h2 {
  font-size: 22px;
}

.wl-panel__head p {
  margin: 0;
}

.wl-filters {
  margin-top: 14px;
  gap: 12px;
}

.wl-searchRow {
  grid-template-columns: minmax(260px, 1fr) 170px 190px 170px;
  gap: 10px;
}

.wl-searchBox input,
.wl-selectBox select {
  min-height: 46px;
  border-radius: 14px;
  font-size: 14px;
}

.wl-chip,
.wl-badge,
.wl-miniTag,
.wl-pill {
  min-height: 30px;
  padding: 0 11px;
  font-size: 12px;
}

.wl-emptyState {
  margin-top: 14px;
  padding: 18px;
  border-radius: 18px;
}

.wl-grid {
  margin-top: 14px;
  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
  gap: 12px;
}

.wl-card {
  padding: 16px;
  border-radius: 20px;
}

.wl-card__logo {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  font-size: 16px;
}

.wl-card h3 {
  margin: 14px 0 8px;
  font-size: 19px;
}

.wl-card p {
  margin: 0;
  max-height: 3.05em;
  line-height: 1.5;
  overflow: hidden;
}

.wl-card__tags {
  margin-top: 12px;
  gap: 6px;
}

.wl-card__meta {
  margin-top: 12px;
}

.wl-card__meta strong {
  font-size: 16px;
}

@media (max-width: 1180px) {
  .wl-hero,
  .wl-searchRow {
    grid-template-columns: 1fr;
  }
}

/* TM_WORK_LISTINGS_SMART_CLASSIFIER_V2 */
.wl-smartBadges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: -2px 0 9px;
}

.wl-smartBadge {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.16);
  border: 1px solid rgba(96, 165, 250, 0.18);
  color: #bfdbfe;
  font-size: 11px;
  font-weight: 900;
}

/* TM_WORK_LISTINGS_CREATE_PANEL_STYLE_V1 */
.wl-createForm {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.wl-formField {
  display: grid;
  gap: 8px;
}

.wl-formField--wide,
.wl-createMessage,
.wl-createActions {
  grid-column: 1 / -1;
}

.wl-formField span {
  color: #bfdbfe;
  font-size: 13px;
  font-weight: 900;
}

.wl-formField input,
.wl-formField select,
.wl-formField textarea {
  width: 100%;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 18px;
  background: rgba(15, 23, 42, 0.82);
  color: #f8fafc;
  padding: 13px 14px;
  outline: none;
}

.wl-formField textarea {
  resize: vertical;
  min-height: 160px;
}

.wl-createMessage {
  border-radius: 18px;
  padding: 13px 14px;
  font-weight: 800;
}

.wl-createMessage--error {
  border: 1px solid rgba(248, 113, 113, 0.32);
  background: rgba(127, 29, 29, 0.24);
  color: #fecaca;
}

.wl-createMessage--success {
  border: 1px solid rgba(34, 197, 94, 0.3);
  background: rgba(20, 83, 45, 0.24);
  color: #bbf7d0;
}

.wl-createActions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  flex-wrap: wrap;
}

.wl-createBtn:disabled {
  opacity: 0.62;
  cursor: wait;
}

@media (max-width: 760px) {
  .wl-createForm {
    grid-template-columns: 1fr;
  }
}
/* /TM_WORK_LISTINGS_CREATE_PANEL_STYLE_V1 */

/* TM_WORK_LISTINGS_CARD_LAYOUT_CLEAN_V1 */
.wl-panel {
  overflow: hidden;
}

.wl-filters {
  border-radius: 26px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.075);
}

.wl-searchRow {
  align-items: end;
}

.wl-grid {
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
}

.wl-card {
  min-height: 260px;
  display: flex;
  flex-direction: column;
  border-radius: 26px;
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.92), rgba(15, 23, 42, 0.7)),
    radial-gradient(circle at 18% 0%, rgba(96, 165, 250, 0.12), transparent 38%);
}

.wl-card__top {
  align-items: flex-start;
}

.wl-card__brand {
  min-width: 0;
}

.wl-card__brand div:last-child {
  min-width: 0;
}

.wl-card__brand strong,
.wl-card__brand span,
.wl-card h3,
.wl-card p {
  overflow-wrap: anywhere;
}

.wl-card h3 {
  min-height: 2.25em;
}

.wl-card p {
  flex: 1;
}

.wl-card__tags {
  min-height: 32px;
}

.wl-card__meta {
  padding-top: 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.075);
}

@media (max-width: 760px) {
  .wl-grid {
    grid-template-columns: 1fr;
  }

  .wl-card {
    min-height: 0;
  }
}
/* /TM_WORK_LISTINGS_CARD_LAYOUT_CLEAN_V1 */

/* TM_WORK_LISTINGS_JOB_BOARD_LAYOUT_V1 */
.wl-shell {
  grid-template-columns: 340px minmax(0, 1fr);
  align-items: start;
}

.wl-hero,
.wl-createPanel {
  grid-column: 1 / -1;
}

.wl-filterBoard {
  position: sticky;
  top: 96px;
  align-self: start;
  padding: 22px;
}

.wl-filterBoard .wl-panel__head--split {
  display: grid;
}

.wl-filterBoard .wl-createBtn {
  width: 100%;
  justify-content: center;
}

.wl-filterBoard .wl-searchRow {
  grid-template-columns: 1fr;
}

.wl-filterBoard .wl-filterPills {
  gap: 8px;
}

.wl-resultsBoard {
  min-width: 0;
}

.wl-resultsBoard .wl-grid {
  grid-template-columns: 1fr;
  gap: 14px;
}

.wl-resultsBoard .wl-card {
  min-height: 0;
}

.wl-resultsBoard .wl-card h3 {
  min-height: 0;
}

.wl-resultsBoard .wl-card p {
  max-height: none;
}

@media (max-width: 1180px) {
  .wl-shell {
    grid-template-columns: 1fr;
  }

  .wl-filterBoard {
    position: relative;
    top: auto;
  }
}
/* /TM_WORK_LISTINGS_JOB_BOARD_LAYOUT_V1 */

/* TM_WORK_LISTINGS_LIGHT_REWRITE_V1 */
/* Work-style světlý job board: hero + filtry + výsledky */
.wl-page{
  min-height:100vh !important;
  padding:32px 22px 56px !important;
  color:#080d1c !important;
  background:
    radial-gradient(circle at 14% 0%, rgba(91,92,240,.12), transparent 30%),
    radial-gradient(circle at 88% 8%, rgba(37,99,235,.10), transparent 28%),
    linear-gradient(180deg,#fbfcff 0%,#f5f7fb 44%,#ffffff 100%) !important;
}

.wl-shell{
  width:min(1480px, calc(100% - 24px)) !important;
  max-width:none !important;
  margin:0 auto !important;
  display:grid !important;
  grid-template-columns:340px minmax(0,1fr) !important;
  gap:18px !important;
  align-items:start !important;
}

.wl-hero,
.wl-panel,
.wl-card,
.wl-createPanel{
  border:1px solid #e5eaf3 !important;
  background:#ffffff !important;
  color:#080d1c !important;
  box-shadow:0 24px 70px rgba(15,23,42,.08) !important;
  backdrop-filter:none !important;
}

.wl-hero{
  grid-column:1 / -1 !important;
  position:relative !important;
  overflow:hidden !important;
  min-height:330px !important;
  padding:32px !important;
  border-radius:34px !important;
  display:grid !important;
  grid-template-columns:minmax(0,1fr) 320px !important;
  gap:28px !important;
  align-items:center !important;
  background:
    linear-gradient(90deg, rgba(2,6,23,.94) 0%, rgba(9,13,26,.91) 48%, rgba(67,56,202,.86) 100%),
    radial-gradient(circle at 72% 18%, rgba(99,102,241,.50), transparent 34%) !important;
}

.wl-hero::before{
  content:"" !important;
  position:absolute !important;
  inset:0 !important;
  background:
    radial-gradient(circle at 72% 26%, rgba(255,255,255,.14), transparent 18%),
    linear-gradient(120deg, transparent 0 54%, rgba(255,255,255,.08) 54% 55%, transparent 55%) !important;
  pointer-events:none !important;
}

.wl-hero > *{
  position:relative !important;
  z-index:1 !important;
}

.wl-hero h1{
  max-width:760px !important;
  margin:18px 0 12px !important;
  color:#ffffff !important;
  font-size:clamp(44px,5.2vw,76px) !important;
  line-height:.92 !important;
  letter-spacing:-.07em !important;
  font-weight:950 !important;
}

.wl-hero h1::after{
  content:"" !important;
  display:block !important;
  width:132px !important;
  height:8px !important;
  margin-top:18px !important;
  border-radius:999px !important;
  background:linear-gradient(90deg,#6254ff,#8b5cf6) !important;
}

.wl-hero p{
  max-width:720px !important;
  color:rgba(226,232,240,.82) !important;
  font-size:18px !important;
  line-height:1.62 !important;
  font-weight:650 !important;
}

.wl-hero__chips{
  margin-top:18px !important;
  display:flex !important;
  flex-wrap:wrap !important;
  gap:10px !important;
}

.wl-chip,
.wl-pill,
.wl-badge,
.wl-miniTag{
  border:1px solid #dfe5ef !important;
  background:#f8fafc !important;
  color:#334155 !important;
  box-shadow:none !important;
}

.wl-hero .wl-chip,
.wl-hero .wl-pill{
  border-color:rgba(255,255,255,.16) !important;
  background:rgba(255,255,255,.10) !important;
  color:#ffffff !important;
}

.wl-hero__stats{
  display:grid !important;
  gap:12px !important;
}

.wl-statCard{
  border:1px solid rgba(255,255,255,.12) !important;
  background:rgba(255,255,255,.09) !important;
  color:#ffffff !important;
  border-radius:22px !important;
  padding:18px !important;
  box-shadow:0 18px 48px rgba(0,0,0,.18) !important;
}

.wl-statCard strong{
  color:#ffffff !important;
  font-size:34px !important;
}

.wl-statCard span{
  color:rgba(226,232,240,.76) !important;
}

.wl-backBtn,
.wl-createBtn,
.wl-linkBtn{
  border:1px solid #dfe5ef !important;
  background:#ffffff !important;
  color:#080d1c !important;
  box-shadow:0 10px 24px rgba(15,23,42,.08) !important;
}

.wl-createBtn,
.wl-linkBtn{
  border-color:rgba(165,180,252,.50) !important;
  background:linear-gradient(135deg,#6254ff,#4f46e5) !important;
  color:#ffffff !important;
  box-shadow:0 16px 36px rgba(79,70,229,.28) !important;
}

.wl-filterBoard{
  position:sticky !important;
  top:96px !important;
  align-self:start !important;
  padding:22px !important;
  border-radius:30px !important;
}

.wl-resultsBoard{
  min-width:0 !important;
  padding:22px !important;
  border-radius:30px !important;
}

.wl-panel__head h2{
  color:#080d1c !important;
  font-size:26px !important;
  letter-spacing:-.04em !important;
}

.wl-panel__head p{
  color:#667085 !important;
  line-height:1.45 !important;
}

.wl-filters{
  margin-top:18px !important;
  border:1px solid #e5eaf3 !important;
  background:#f8fafc !important;
  border-radius:24px !important;
  padding:16px !important;
}

.wl-searchRow{
  display:grid !important;
  grid-template-columns:1fr !important;
  gap:12px !important;
}

.wl-searchBox span,
.wl-selectBox span,
.wl-formField span{
  color:#334155 !important;
  font-weight:950 !important;
}

.wl-searchBox input,
.wl-selectBox select,
.wl-formField input,
.wl-formField select,
.wl-formField textarea{
  border:1px solid #dfe5ef !important;
  background:#ffffff !important;
  color:#080d1c !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.9) !important;
}

.wl-searchBox input::placeholder,
.wl-formField input::placeholder,
.wl-formField textarea::placeholder{
  color:#7b8798 !important;
  opacity:1 !important;
}

.wl-searchBox input:focus,
.wl-selectBox select:focus,
.wl-formField input:focus,
.wl-formField select:focus,
.wl-formField textarea:focus{
  border-color:rgba(99,102,241,.42) !important;
  box-shadow:0 0 0 4px rgba(99,102,241,.10) !important;
}

.wl-filterPills{
  gap:8px !important;
}

.wl-grid,
.wl-resultsBoard .wl-grid{
  display:grid !important;
  grid-template-columns:1fr !important;
  gap:14px !important;
}

.wl-card{
  min-height:0 !important;
  border-radius:26px !important;
  padding:20px !important;
  background:
    linear-gradient(180deg,#ffffff 0%,#fbfcff 100%) !important;
}

.wl-card:hover{
  transform:translateY(-1px) !important;
  box-shadow:0 28px 80px rgba(15,23,42,.12) !important;
}

.wl-card__logo{
  background:linear-gradient(135deg,#6254ff,#4f46e5) !important;
  color:#ffffff !important;
}

.wl-card__brand strong,
.wl-card h3,
.wl-card__meta strong{
  color:#080d1c !important;
}

.wl-card__brand span,
.wl-card p,
.wl-card__meta,
.wl-emptyState{
  color:#667085 !important;
}

.wl-card__meta{
  border-top:1px solid #e5eaf3 !important;
}

.wl-smartBadge{
  border:1px solid rgba(99,102,241,.16) !important;
  background:rgba(99,102,241,.10) !important;
  color:#4f46e5 !important;
}

.wl-createPanel{
  grid-column:1 / -1 !important;
  border-radius:30px !important;
  padding:22px !important;
}

.wl-createMessage--error{
  background:#fef2f2 !important;
  color:#991b1b !important;
  border-color:#fecaca !important;
}

.wl-createMessage--success{
  background:#f0fdf4 !important;
  color:#166534 !important;
  border-color:#bbf7d0 !important;
}

@media (max-width:1180px){
  .wl-shell{
    grid-template-columns:1fr !important;
    width:min(100%, calc(100% - 18px)) !important;
  }

  .wl-hero{
    grid-template-columns:1fr !important;
  }

  .wl-filterBoard{
    position:relative !important;
    top:auto !important;
  }
}

@media (max-width:760px){
  .wl-page{
    padding:12px !important;
  }

  .wl-shell{
    width:100% !important;
    gap:14px !important;
  }

  .wl-hero,
  .wl-panel,
  .wl-card{
    border-radius:26px !important;
  }

  .wl-hero{
    min-height:auto !important;
    padding:22px !important;
  }

  .wl-hero h1{
    font-size:clamp(36px,11vw,50px) !important;
    line-height:.96 !important;
  }

  .wl-hero__stats{
    grid-template-columns:1fr !important;
  }

  .wl-createForm{
    grid-template-columns:1fr !important;
  }
}
/* /TM_WORK_LISTINGS_LIGHT_REWRITE_V1 */


/* TM_WORK_LISTINGS_MODERN_CARDS_V1 */
/* Moderní Work job karta: bez firemního loga působí jako čistý Apple/StartUpJobs list item */
.wl-resultsBoard .wl-grid{
  gap:16px !important;
}

.wl-resultsBoard .wl-card{
  position:relative !important;
  display:grid !important;
  grid-template-columns:minmax(0,1fr) auto !important;
  grid-template-areas:
    "top badge"
    "title badge"
    "summary summary"
    "tags tags"
    "meta meta" !important;
  gap:12px 18px !important;
  min-height:0 !important;
  padding:22px 24px !important;
  border-radius:28px !important;
  border:1px solid #e3e9f3 !important;
  background:
    radial-gradient(circle at 4% 0%, rgba(99,102,241,.10), transparent 28%),
    linear-gradient(180deg,#ffffff 0%,#fbfcff 100%) !important;
  box-shadow:0 18px 54px rgba(15,23,42,.07) !important;
  transition:
    transform .16s ease,
    box-shadow .16s ease,
    border-color .16s ease,
    background .16s ease !important;
}

.wl-resultsBoard .wl-card:hover{
  transform:translateY(-2px) !important;
  border-color:rgba(99,102,241,.28) !important;
  background:
    radial-gradient(circle at 4% 0%, rgba(99,102,241,.15), transparent 30%),
    linear-gradient(180deg,#ffffff 0%,#f8faff 100%) !important;
  box-shadow:0 30px 90px rgba(15,23,42,.13) !important;
}

.wl-resultsBoard .wl-card__top{
  grid-area:top !important;
  display:flex !important;
  align-items:center !important;
  justify-content:flex-start !important;
  gap:14px !important;
  min-width:0 !important;
}

.wl-resultsBoard .wl-card__brand{
  min-width:0 !important;
  display:flex !important;
  align-items:center !important;
  gap:13px !important;
}

.wl-resultsBoard .wl-card__logo{
  width:52px !important;
  height:52px !important;
  flex:0 0 52px !important;
  border-radius:18px !important;
  display:grid !important;
  place-items:center !important;
  background:
    linear-gradient(135deg,#6254ff 0%,#4f46e5 58%,#2563eb 100%) !important;
  color:#ffffff !important;
  font-size:19px !important;
  font-weight:950 !important;
  letter-spacing:-.04em !important;
  box-shadow:
    0 18px 36px rgba(79,70,229,.24),
    inset 0 1px 0 rgba(255,255,255,.28) !important;
}

.wl-resultsBoard .wl-card__brand strong{
  display:block !important;
  color:#080d1c !important;
  font-size:16px !important;
  line-height:1.12 !important;
  font-weight:950 !important;
  letter-spacing:-.02em !important;
}

.wl-resultsBoard .wl-card__brand span{
  display:block !important;
  margin-top:4px !important;
  color:#667085 !important;
  font-size:13px !important;
  font-weight:750 !important;
}

.wl-resultsBoard .wl-badge{
  grid-area:badge !important;
  align-self:start !important;
  justify-self:end !important;
  min-height:34px !important;
  padding:0 13px !important;
  border-radius:999px !important;
  border:1px solid #e3e9f3 !important;
  background:#f8fafc !important;
  color:#334155 !important;
  font-size:12px !important;
  font-weight:950 !important;
  white-space:nowrap !important;
}

.wl-resultsBoard .wl-card h3{
  grid-area:title !important;
  min-height:0 !important;
  margin:2px 0 0 !important;
  color:#080d1c !important;
  font-size:24px !important;
  line-height:1.08 !important;
  letter-spacing:-.045em !important;
  font-weight:950 !important;
}

.wl-resultsBoard .wl-card p{
  grid-area:summary !important;
  max-width:780px !important;
  max-height:none !important;
  margin:0 !important;
  color:#526071 !important;
  font-size:15px !important;
  line-height:1.55 !important;
  font-weight:650 !important;
}

.wl-resultsBoard .wl-card__tags{
  grid-area:tags !important;
  min-height:0 !important;
  margin-top:2px !important;
  display:flex !important;
  flex-wrap:wrap !important;
  gap:8px !important;
}

.wl-resultsBoard .wl-miniTag,
.wl-resultsBoard .wl-smartBadge{
  min-height:30px !important;
  padding:0 11px !important;
  border-radius:999px !important;
  border:1px solid rgba(99,102,241,.14) !important;
  background:rgba(99,102,241,.08) !important;
  color:#4f46e5 !important;
  font-size:12px !important;
  font-weight:900 !important;
}

.wl-resultsBoard .wl-card__meta{
  grid-area:meta !important;
  margin-top:4px !important;
  padding-top:16px !important;
  border-top:1px solid #e6ebf3 !important;
  display:flex !important;
  align-items:center !important;
  justify-content:space-between !important;
  gap:14px !important;
  color:#7b8798 !important;
}

.wl-resultsBoard .wl-card__meta strong{
  color:#080d1c !important;
  font-size:16px !important;
  font-weight:950 !important;
  letter-spacing:-.02em !important;
}

.wl-resultsBoard .wl-card__meta span{
  color:#98a2b3 !important;
  font-size:13px !important;
  font-weight:850 !important;
}

@media (max-width:760px){
  .wl-resultsBoard .wl-card{
    grid-template-columns:1fr !important;
    grid-template-areas:
      "top"
      "badge"
      "title"
      "summary"
      "tags"
      "meta" !important;
    padding:20px !important;
    border-radius:24px !important;
  }

  .wl-resultsBoard .wl-badge{
    justify-self:start !important;
  }

  .wl-resultsBoard .wl-card h3{
    font-size:22px !important;
  }

  .wl-resultsBoard .wl-card__meta{
    align-items:flex-start !important;
    flex-direction:column !important;
  }
}
/* /TM_WORK_LISTINGS_MODERN_CARDS_V1 */

</style>
