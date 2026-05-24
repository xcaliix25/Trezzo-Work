<template>
  <div class="wsp" data-tm="TM_WORK_PROFILE_SOCIAL_LIKE_NO_DIGITAL_V1">
    <div class="wsp-bg" aria-hidden="true"></div>

    <div class="wsp-shell">
      <aside class="wsp-rail" aria-label="Trezzo Work navigace">
        <button
          class="wsp-railBtn"
          type="button"
          title="Work přehled"
          @click="go('/prace')"
        >
          ⌂
        </button>
        <button
          class="wsp-railBtn"
          type="button"
          title="Nabídky práce"
          @click="go('/prace/nabidky')"
        >
          💼
        </button>
        <button
          class="wsp-railBtn"
          type="button"
          title="Freelance projekty"
          @click="go('/prace/assets')"
        >
          ↗
        </button>
        <button
          class="wsp-railBtn"
          type="button"
          title="Osobní složka"
          @click="go('/prace/osobni-slozka')"
        >
          ▣
        </button>
        <button
          class="wsp-railBtn"
          type="button"
          title="CV Builder"
          @click="go('/prace/cv')"
        >
          CV
        </button>
        <button
          class="wsp-railBtn"
          type="button"
          title="Messenger"
          @click="go('/prace/zpravy')"
        >
          ✉
        </button>
      </aside>

      <main class="wsp-main">
          <!-- TM_WORK_PROFILE_TOP_NAV_V3 -->
          <nav class="wsp-topNav" aria-label="Work navigace">
            <button class="wsp-topNav__btn" type="button" @click="goBackWorkSafe">
              ← Zpět
            </button>
            <button class="wsp-topNav__btn wsp-topNav__btn--primary" type="button" @click="go('/prace')">
              🏠 Work domů
            </button>
            <button class="wsp-topNav__btn" type="button" @click="go('/prace/nabidky')">
              💼 Nabídky
            </button>
          </nav>
          <!-- /TM_WORK_PROFILE_TOP_NAV_V3 -->
        <section class="wsp-profileCard">
          <div class="wsp-cover">
            <img
              v-if="workProfile.coverUrl"
              class="wsp-cover__img"
              :src="workProfile.coverUrl"
              alt=""
            />
            <div class="wsp-cover__glass"></div>
            <div class="wsp-coverStats">
              <button
                class="wsp-stat wsp-stat--cover"
                type="button"
                @click="go('/prace/osobni-slozka')"
              >
                <span>Dokumenty</span>
                <b>{{ fmt(stats.documents) }}</b>
              </button>
              <button
                class="wsp-stat wsp-stat--cover"
                type="button"
                @click="go('/prace/nabidky')"
              >
                <span>Nabídky</span>
                <b>{{ fmt(stats.jobs) }}</b>
              </button>
              <button class="wsp-stat wsp-stat--cover" type="button">
                <span>Profil</span>
                <b>{{ profileScore }}%</b>
              </button>
            </div>
          </div>

          <div class="wsp-profileBody">
            <div class="wsp-avatarWrap">
              <div class="wsp-avatar">
                <img
                  v-if="workProfile.avatarUrl"
                  class="wsp-avatar__img"
                  :src="workProfile.avatarUrl"
                  alt=""
                />
                <span v-else>{{ initials }}</span>
              </div>
            </div>

            <div class="wsp-profileMeta">
              <div class="wsp-nameRow">
                <h1 class="wsp-name">{{ displayName }}</h1>
                <span class="wsp-badge">{{ accountBadge }}</span>
              </div>

              <p class="wsp-tagline">{{ workRole }}</p>

              <div class="wsp-headerMeta">
                <div class="wsp-headerRow">
                  <div class="wsp-metaItem">
                    <span class="wsp-metaIcon">📍</span>
                    <span>{{ locationLabel }}</span>
                  </div>
                  <div class="wsp-metaItem">
                    <span class="wsp-metaIcon">🟢</span>
                    <span>{{ availabilityLabel }}</span>
                  </div>
                  <div class="wsp-metaItem">
                    <span class="wsp-metaIcon">🧭</span>
                    <span>{{ user.accountType }} účet</span>
                  </div>
                </div>

                <div class="wsp-headerRow">
                  <div class="wsp-metaItem wsp-metaItem--wide">
                    <span class="wsp-metaIcon">💼</span>
                    <span>{{ workHeadline }}</span>
                  </div>
                </div>
              </div>

              <p class="wsp-bio">
                {{ workBio }}
              </p>
            </div>

            <div class="wsp-profileActionsWrap">
              <div class="wsp-profileActions">
                <button
                  class="wsp-btn wsp-btn--primary"
                  type="button"
                  @click="go('/prace/osobni-slozka')"
                >
                  Osobní složka
                </button>
                <button
                  class="wsp-btn"
                  type="button"
                  @click="go('/prace/nastaveni')"
                >
                  Nastavení
                </button>
                <button class="wsp-btn" type="button" @click="go('/prace/cv')">
                  Upravit CV
                </button>
                
                
                <!-- TM_WORK_PROFILE_NOTIFICATION_BELL_V1 -->
                <div class="wsp-notifyDock">
                  <WorkNotificationBell />
                  <button class="wsp-btn wsp-btn--notify" type="button" @click="go('/prace/notifikace')">
                    Upozornění
                  </button>
                </div>
                <!-- /TM_WORK_PROFILE_NOTIFICATION_BELL_V1 -->
                <button class="wsp-btn" type="button" @click="go('/prace/zpravy')">
                  Messenger
                </button>
                <button class="wsp-miniBtn" type="button" @click="go('/prace')">
                  Work přehled
                </button>
                <button
                  class="wsp-miniBtn"
                  type="button"
                  @click="go('/prace/nabidky')"
                >
                  Nabídky
                </button>
                <button
                  class="wsp-miniBtn wsp-miniBtn--danger"
                  type="button"
                  @click="logoutWork"
                >
                  Odhlásit
                </button>
              </div>
            </div>
          </div>
        </section>

        <section class="wsp-tabs">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            class="wsp-tab"
            :class="{ 'is-active': activeTab === tab.key }"
            type="button"
            @click="activeTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </section>

        <section class="wsp-contentGrid">
          <article class="wsp-feed">
            <div v-if="loading" class="wsp-state">Načítám pracovní profil…</div>

            <div v-else-if="error" class="wsp-state wsp-state--error">
              {{ error }}
            </div>

            <template v-else>
              <div v-if="activeTab === 'overview'" class="wsp-postStack">
                <article class="wsp-post">
                  <div class="wsp-post__head">
                    <div class="wsp-post__avatar">{{ initials }}</div>
                    <div class="wsp-post__meta">
                      <strong>{{ displayName }}</strong>
                      <span>Pracovní profil · Trezzo Work</span>
                    </div>
                  </div>
                  <p class="wsp-post__body">
                    {{ workBio }}
                  </p>
                  <div class="wsp-post__actions">
                    <button type="button" @click="go('/prace/cv')">
                      CV Builder
                    </button>
                    <button type="button" @click="go('/prace/osobni-slozka')">
                      Dokumenty
                    </button>
                    <button type="button" @click="go('/prace/zpravy')">
                      Kontakt
                    </button>
                  </div>
                </article>

                <article class="wsp-card wsp-card--wide">
                  <div class="wsp-cardHead">
                    <h2>Pracovní snapshot</h2>
                    <span>{{ profileScore }}% dokončeno</span>
                  </div>
                  <div class="wsp-snapshotGrid">
                    <div>
                      <b>{{ fmt(stats.documents) }}</b>
                      <span>Dokumenty</span>
                    </div>
                    <div>
                      <b>{{ fmt(stats.jobs) }}</b>
                      <span>Pracovní položky</span>
                    </div>
                    <div>
                      <b>{{ user.accountType }}</b>
                      <span>Typ účtu</span>
                    </div>
                  </div>
                </article>

                <!-- TM_WORK_PROFILE_OVERVIEW_JOB_CARDS_V1 -->
                <article class="wsp-card wsp-card--wide">
                  <div class="wsp-cardHead">
                    <h2>Moje zveřejněné nabídky</h2>
                    <button
                      class="wsp-linkBtn"
                      type="button"
                      @click="activeTab = 'jobs'"
                    >
                      Zobrazit vše
                    </button>
                  </div>

                  <div v-if="jobs.length" class="wsp-jobGrid">
                    <article
                      v-for="job in jobs.slice(0, 4)"
                      :key="job._id || job.id || job.title"
                      class="wsp-jobCard"
                      :class="{ 'wsp-jobCard--company': isCompanyJob(job) }"
                    >
                      <div class="wsp-jobCard__media">
                        <img
                          v-if="jobLogoUrl(job)"
                          :src="jobLogoUrl(job)"
                          alt=""
                          loading="lazy"
                        />
                        <div v-else class="wsp-jobCard__mark">
                          {{ jobInitial(job) }}
                        </div>
                      </div>

                      <div class="wsp-jobCard__body">
                        <div class="wsp-jobCard__top">
                          <div class="wsp-jobCard__brand">
                            <div class="wsp-jobCard__logo">{{ jobInitial(job) }}</div>
                            <div>
                              <strong>{{ jobCompanyLabel(job) }}</strong>
                              <span>{{ jobLocationLabel(job) }}</span>
                            </div>
                          </div>
                          <span class="wsp-jobCard__badge">{{ jobTypeLabel(job) }}</span>
                        </div>

                        <h3>{{ jobTitle(job) }}</h3>
                        <p>{{ jobModeLabel(job) }}</p>

                        <div class="wsp-jobCard__meta">
                          <strong>{{ jobSalaryLabel(job) }}</strong>
                          <span>{{ jobDateLabel(job) }}</span>
                        </div>

                        <div class="wsp-jobCard__actions">
                          <button type="button" @click="openJob(job)">
                            Zobrazit detail
                          </button>
                          <button type="button" class="is-soft" @click="go('/prace/zpravy')">
                            Kontakt
                          </button>
                        </div>
                      </div>
                    </article>
                  </div>

                  <div v-else class="wsp-empty">
                    Zatím tu nejsou žádné zveřejněné pracovní nabídky.
                  </div>
                </article>
                <!-- /TM_WORK_PROFILE_OVERVIEW_JOB_CARDS_V1 -->
              </div>

              <div
                v-if="activeTab === 'documents'"
                class="wsp-card wsp-card--wide"
              >
                <div class="wsp-cardHead">
                  <h2>Osobní složka</h2>
                  <button
                    class="wsp-linkBtn"
                    type="button"
                    @click="go('/prace/osobni-slozka')"
                  >
                    Otevřít vše
                  </button>
                </div>

                <div v-if="documents.length" class="wsp-list">
                  <div
                    v-for="doc in documents.slice(0, 6)"
                    :key="doc._id || doc.id || doc.title"
                    class="wsp-row"
                  >
                    <div class="wsp-row__icon">📄</div>
                    <div class="wsp-row__body">
                      <strong>{{ doc.title || doc.name || "Dokument" }}</strong>
                      <span>{{
                        doc.type || doc.kind || "Pracovní dokument"
                      }}</span>
                    </div>
                    <button
                      class="wsp-miniBtn"
                      type="button"
                      @click="downloadDocument(doc)"
                    >
                      Stáhnout
                    </button>
                  </div>
                </div>

                <div v-else class="wsp-empty">
                  Zatím tu nejsou žádné pracovní dokumenty.
                </div>
              </div>

              <div v-if="activeTab === 'jobs'" class="wsp-card wsp-card--wide">
                <div class="wsp-cardHead">
                  <h2>Moje pracovní nabídky</h2>
                  <button
                    class="wsp-linkBtn"
                    type="button"
                    @click="go('/prace/nabidky')"
                  >
                    Nabídky práce
                  </button>
                </div>

                <!-- TM_WORK_PROFILE_JOB_CARDS_V1 -->
                <div v-if="jobs.length" class="wsp-jobGrid">
                  <article
                    v-for="job in jobs.slice(0, 6)"
                    :key="job._id || job.id || job.title"
                    class="wsp-jobCard"
                    :class="{ 'wsp-jobCard--company': isCompanyJob(job) }"
                  >
                    <div class="wsp-jobCard__media">
                      <img
                        v-if="jobLogoUrl(job)"
                        :src="jobLogoUrl(job)"
                        alt=""
                        loading="lazy"
                      />
                      <div v-else class="wsp-jobCard__mark">
                        {{ jobInitial(job) }}
                      </div>
                    </div>

                    <div class="wsp-jobCard__body">
                      <div class="wsp-jobCard__top">
                        <div class="wsp-jobCard__brand">
                          <div class="wsp-jobCard__logo">{{ jobInitial(job) }}</div>
                          <div>
                            <strong>{{ jobCompanyLabel(job) }}</strong>
                            <span>{{ jobLocationLabel(job) }}</span>
                          </div>
                        </div>
                        <span class="wsp-jobCard__badge">{{ jobTypeLabel(job) }}</span>
                      </div>

                      <h3>{{ jobTitle(job) }}</h3>
                      <p>{{ jobModeLabel(job) }}</p>

                      <div class="wsp-jobCard__meta">
                        <strong>{{ jobSalaryLabel(job) }}</strong>
                        <span>{{ jobDateLabel(job) }}</span>
                      </div>

                      <div class="wsp-jobCard__actions">
                        <button type="button" @click="openJob(job)">
                          Zobrazit detail
                        </button>
                        <button type="button" class="is-soft" @click="go('/prace/zpravy')">
                          Kontakt
                        </button>
                      </div>
                    </div>
                  </article>
                </div>
                <!-- /TM_WORK_PROFILE_JOB_CARDS_V1 -->

                <div v-else class="wsp-empty">
                  Zatím tu nejsou žádné zveřejněné pracovní nabídky.
                </div>
              </div>

              <div v-if="activeTab === 'about'" class="wsp-card wsp-card--wide">
                <div class="wsp-cardHead">
                  <h2>O pracovním profilu</h2>
                  <span>WorkProfile</span>
                </div>
                <div class="wsp-about">
                  <div>
                    <b>Role</b><span>{{ workRole }}</span>
                  </div>
                  <div>
                    <b>Dostupnost</b><span>{{ availabilityLabel }}</span>
                  </div>
                  <div>
                    <b>Lokalita</b><span>{{ locationLabel }}</span>
                  </div>
                  <div>
                    <b>Účet</b><span>{{ user.accountType }}</span>
                  </div>
                </div>
              </div>
            </template>
          </article>

          <aside class="wsp-right">
            <article class="wsp-sideCard">
              <h3>Rychlé akce</h3>
              <button type="button" @click="go('/prace/cv')">
                Vytvořit nebo upravit CV
              </button>
              <button type="button" @click="go('/prace/motivacni')">
                Motivační dopis
              </button>
              <button type="button" @click="go('/prace/assets')">
                Freelance projekty
              </button>
              <button type="button" @click="go('/prace/nabidky')">
                Nabídky práce
              </button>
            </article>

            <article class="wsp-sideCard">
              <h3>Profil</h3>
              <div class="wsp-sideMetric">
                <span>Dokončení</span>
                <b>{{ profileScore }}%</b>
              </div>
              <div class="wsp-progress">
                <i :style="{ width: profileScore + '%' }"></i>
              </div>
              <p>
                Doplň CV, dokumenty a pracovní zaměření. Work profil bude
                působit jako profesionální veřejná vizitka.
              </p>
            </article>
          </aside>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
import WorkNotificationBell from "@/components/work/WorkNotificationBell.vue";
import { computed, inject, onMounted, reactive, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const router = useRouter();
const route = useRoute();

const currentUser = inject(
  "currentUser",
  reactive({
    id: null,
    email: "",
    name: "",
    fullName: "",
    displayName: "",
    accountType: "FREE",
    isAuthenticated: false,
  }),
);

const loading = ref(true);
const error = ref("");
const documents = ref([]);
const jobs = ref([]);
const workProfile = reactive({
  displayName: "",
  handle: "",
  headline: "",
  bio: "",
  location: "",
  availability: "OPEN",
  avatarUrl: "",
  coverUrl: "",
  website: "",
  emailPublic: "",
  phonePublic: "",
  links: [],
  visibility: "PUBLIC",
  jobs: [],
  education: [],
});
const activeTab = ref("overview");

const tabs = [
  { key: "overview", label: "Přehled" },
  { key: "documents", label: "Dokumenty" },
  { key: "jobs", label: "Práce" },
  { key: "about", label: "O profilu" },
];

const user = computed(() => {
  const cu = currentUser && typeof currentUser === "object" ? currentUser : {};
  return {
    id: cu.id || cu._id || cu.userId || null,
    email: cu.email || "",
    name: cu.name || cu.fullName || cu.displayName || "",
    accountType: String(cu.accountType || cu.role || "FREE").toUpperCase(),
    isAuthenticated: Boolean(
      cu.isAuthenticated || cu.id || cu._id || cu.userId,
    ),
  };
});

const displayName = computed(() => {
  return (
    workProfile.displayName ||
    user.value.name ||
    user.value.email?.split("@")?.[0] ||
    "Trezzo Work profil"
  );
});

const initials = computed(() => {
  const raw = String(displayName.value || "TW").trim();
  const parts = raw.split(/\s+/).filter(Boolean);
  return (
    parts
      .slice(0, 2)
      .map((x) => x[0]?.toUpperCase() || "")
      .join("") || "TW"
  );
});

const accountBadge = computed(() => {
  if (user.value.accountType === "ADMIN") return "ADMIN";
  if (user.value.accountType === "BIZ") return "BIZ";
  if (user.value.accountType === "PLUS") return "PLUS";
  if (user.value.accountType === "WORK") return "WORK";
  return "FREE";
});

const workRole = computed(() => {
  if (user.value.accountType === "BIZ") return "Firma / zadavatel";
  if (user.value.accountType === "ADMIN") return "Admin workspace";
  return "Kandidát / freelancer";
});

const availabilityMap = {
  OPEN: "Otevřený nabídkám",
  FREELANCE: "Freelance projekty",
  HIRES: "Nabírám kandidáty",
  BUSY: "Momentálně vytížený",
  HIDDEN: "Dostupnost skrytá",
};

const availabilityLabel = computed(
  () => availabilityMap[workProfile.availability] || "Otevřený nabídkám",
);
const locationLabel = computed(() => workProfile.location || "Trezzo Work");

const workHeadline = computed(() => {
  return (
    workProfile.headline ||
    (user.value.accountType === "BIZ"
      ? "Firemní nábor, projekty a kandidáti"
      : "CV, pracovní dokumenty, freelance projekty a nabídky práce")
  );
});

const workBio = computed(() => {
  return (
    workProfile.bio ||
    (user.value.accountType === "BIZ"
      ? "Firemní Work profil pro nábor, správu nabídek, freelance projektů a komunikaci s kandidáty."
      : "Profesionální pracovní profil v Trezzo Work. Slouží pro CV, osobní dokumenty, nabídky práce, freelance projekty a komunikaci přes Messenger.")
  );
});

const stats = computed(() => ({
  documents: documents.value.length,
  jobs: jobs.value.length,
}));

const profileScore = computed(() => {
  let score = 35;
  if (user.value.name) score += 15;
  if (user.value.email) score += 10;
  if (documents.value.length) score += 25;
  if (jobs.value.length) score += 15;
  return Math.min(100, score);
});

function fmt(value) {
  const n = Number(value || 0);
  try {
    return new Intl.NumberFormat("cs-CZ").format(Number.isFinite(n) ? n : 0);
  } catch {
    return String(Number.isFinite(n) ? n : 0);
  }
}

function go(path) {
  router.push(path).catch(() => {});
}

/* TM_WORK_PROFILE_BACK_FUNC_V3 */
function goBackWorkSafe() {
  try {
    const backPath = String(window?.history?.state?.back || "");
    if (backPath.startsWith("/prace") || backPath.startsWith("/work")) {
      router.back();
      return;
    }
  } catch (_) {}
  router.push("/prace").catch(() => {});
}
/* /TM_WORK_PROFILE_BACK_FUNC_V3 */

function logoutWork() {
  try {
    const keys = [
      "trezzo_token",
      "trezzo_email",
      "tm_user",
      "trezzo_user",
      "tm_account_type",
      "trezzo_account_type",
      "accountType",
    ];

    for (const key of keys) {
      window.localStorage.removeItem(key);
      window.sessionStorage.removeItem(key);
    }
  } catch (_) {}

  router.replace("/work").catch(() => {
    try {
      window.location.assign("/work");
    } catch (_) {}
  });
}

async function safeFetchJson(url) {
  const res = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  return res.json();
}

/* TM_WORK_PROFILE_JOBS_MERGE_V2 */
/* TM_WORK_PROFILE_JOB_DTO_NORMALIZE_V1 */
function extractWorkItems(payload) {
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  if (Array.isArray(payload?.jobs)) return payload.jobs;
  if (Array.isArray(payload?.data?.jobs)) return payload.data.jobs;
  if (Array.isArray(payload?.profile?.jobs)) return payload.profile.jobs;
  if (Array.isArray(payload?.data?.profile?.jobs)) return payload.data.profile.jobs;
  return [];
}

function normalizeProfileJobDto(raw = {}) {
  const source = raw && typeof raw === "object" ? raw : {};
  /* TM_WORK_PROFILE_NORMALIZE_JOB_ID_FIX_V3 */
  const id = firstText(
    source._id,
    source.id,
    source.jobListingId,
    source.listingId,
    source.jobId,
    source.raw?._id,
    source.raw?.id,
    source.raw?.jobListingId,
    source.raw?.listingId,
    source.slug,
    source.title,
  );
  /* /TM_WORK_PROFILE_NORMALIZE_JOB_ID_FIX_V3 */
  const company = firstText(
    source.company,
    source.companyName,
    source.company?.name,
    source.authorName,
    source.ownerName,
    "Trezzo Work"
  );

  return {
    ...source,
    _id: id,
    id,
    title: firstText(source.title, source.name, "Pracovní nabídka"),
    company,
    companyName: company,
    logoUrl: firstText(
      source.logoUrl,
      source.companyLogoUrl,
      source.company?.logoUrl,
      source.imageUrl,
      source.coverUrl
    ),
    location: firstText(source.location, source.city, source.region, "Lokalita neuvedena"),
    jobType: normalizeProfileJobType(source.jobType || source.type || source.employment),
    salaryFrom: Number(source.salaryFrom || source.salary_from || source.salary_from_czk || 0) || 0,
    salaryTo: Number(source.salaryTo || source.salary_to || source.salary_to_czk || 0) || 0,
    currency: firstText(source.currency, "CZK"),
    status: firstText(source.status, "active"),
    description: firstText(
      source.description,
      source.summary,
      "Reálná pracovní nabídka z Trezzo databáze."
    ),
    createdAt: source.createdAt || source.publishedAt || source.updatedAt || "",
    updatedAt: source.updatedAt || source.createdAt || source.publishedAt || "",
  };
}

function mergeWorkJobs(...groups) {
  const map = new Map();

  for (const group of groups) {
    const list = Array.isArray(group) ? group : [];
    for (const item of list) {
      if (!item || typeof item !== "object") continue;
      const normalized = normalizeProfileJobDto(item);
      const key = String(normalized._id || normalized.id || normalized.title || "").trim();
      if (!key) continue;
      if (!map.has(key)) map.set(key, normalized);
    }
  }

  return Array.from(map.values());
}
/* /TM_WORK_PROFILE_JOB_DTO_NORMALIZE_V1 */
/* /TM_WORK_PROFILE_JOBS_MERGE_V2 */

function hydrateWorkProfile(raw = {}) {
  const profile = raw?.profile || raw?.data?.profile || raw || {};
  workProfile.displayName = String(profile.displayName || "").trim();
  workProfile.handle = String(profile.handle || "").trim();
  workProfile.headline = String(
    profile.headline || profile.workHeadline || "",
  ).trim();
  workProfile.bio = String(profile.bio || "").trim();
  workProfile.location = String(profile.location || "").trim();
  workProfile.availability = String(
    profile.availability || "OPEN",
  ).toUpperCase();
  workProfile.avatarUrl = String(profile.avatarUrl || "").trim();
  workProfile.coverUrl = String(profile.coverUrl || "").trim();
  workProfile.website = String(profile.website || "").trim();
  workProfile.emailPublic = String(profile.emailPublic || "").trim();
  workProfile.phonePublic = String(profile.phonePublic || "").trim();
  workProfile.links = Array.isArray(profile.links) ? profile.links : [];
  workProfile.visibility = String(profile.visibility || "PUBLIC").toUpperCase();
  workProfile.jobs = Array.isArray(profile.jobs) ? profile.jobs : [];
  workProfile.education = Array.isArray(profile.education)
    ? profile.education
    : [];
}

async function loadWorkProfileSnapshot() {
  loading.value = true;
  error.value = "";

  try {
    const [workProfileRes, docsRes, jobsRes] = await Promise.allSettled([
      safeFetchJson("/api/work/profile/me"),
      safeFetchJson("/api/work/personal-documents/me"),
      safeFetchJson("/api/work/jobs/me"),
    ]);

    if (workProfileRes.status === "fulfilled") {
      hydrateWorkProfile(workProfileRes.value);
    }

    documents.value =
      docsRes.status === "fulfilled" && Array.isArray(docsRes.value?.items)
        ? docsRes.value.items
        : docsRes.status === "fulfilled" &&
            Array.isArray(docsRes.value?.data?.items)
          ? docsRes.value.data.items
          : [];

    /* TM_WORK_PROFILE_JOBS_MERGE_V2 */
    const apiJobs =
      jobsRes.status === "fulfilled" ? extractWorkItems(jobsRes.value) : [];

    // WorkProfile.jobs = CV/pracovní historie, ne publikované nabídky.
    // Publikované nabídky jsou SSoT pouze z /api/work/jobs/me.
    jobs.value = mergeWorkJobs(apiJobs);
    /* /TM_WORK_PROFILE_JOBS_MERGE_V2 */
  } catch (e) {
    error.value = String(e?.message || "Pracovní profil se nepodařilo načíst.");
  } finally {
    loading.value = false;
  }
}

/* TM_WORK_PROFILE_JOB_CARD_HELPERS_V1 */
function firstText(...values) {
  for (const value of values) {
    const text = String(value || "").trim();
    if (text) return text;
  }
  return "";
}

function jobTitle(job) {
  return firstText(job?.title, job?.name, "Pracovní nabídka");
}

function jobCompanyLabel(job) {
  return firstText(
    job?.companyName,
    job?.company?.name,
    job?.company,
    job?.authorName,
    job?.ownerName,
    "Trezzo Work"
  );
}

function jobLogoUrl(job) {
  return firstText(
    job?.logoUrl,
    job?.companyLogoUrl,
    job?.company?.logoUrl,
    job?.imageUrl,
    job?.coverUrl
  );
}

function jobInitial(job) {
  return jobCompanyLabel(job).slice(0, 1).toUpperCase() || "T";
}

/* TM_WORK_PROFILE_JOB_CARD_FIELDS_ALIGN_V1 */
/* TM_WORK_PROFILE_UNIFIED_JOB_CARDS_V2 */
function normalizeProfileJobType(value = "") {
  const key = String(value || "").trim().toLowerCase();
  if (key === "fulltime" || key === "full-time") return "fulltime";
  if (key === "parttime" || key === "part-time") return "parttime";
  if (key === "contract") return "contract";
  if (key === "remote") return "remote";
  return "other";
}

function formatProfileJobType(value = "") {
  const key = normalizeProfileJobType(value);
  if (key === "fulltime") return "Plný úvazek";
  if (key === "parttime") return "Částečný úvazek";
  if (key === "contract") return "Kontrakt";
  if (key === "remote") return "Vzdáleně";
  return "Ostatní";
}

function isCompanyJob(job) {
  return !!firstText(job?.company, job?.companyName, job?.company?.name);
}

function jobLocationLabel(job) {
  return firstText(job?.location, job?.city, job?.region, "Lokalita neuvedena");
}

function jobModeLabel(job) {
  return firstText(job?.summary, job?.description, "Reálná pracovní nabídka z Trezzo databáze.");
}

function jobTypeLabel(job) {
  return formatProfileJobType(job?.jobType || job?.type || job?.employment);
}

function jobSalaryLabel(job) {
  const from = Number(job?.salaryFrom || job?.salary_from || job?.salary_from_czk || 0);
  const to = Number(job?.salaryTo || job?.salary_to || job?.salary_to_czk || 0);
  const currency = firstText(job?.currency, "CZK");
  if (from > 0 && to > 0) return from.toLocaleString("cs-CZ") + " – " + to.toLocaleString("cs-CZ") + " " + currency;
  if (from > 0) return "Od " + from.toLocaleString("cs-CZ") + " " + currency;
  if (to > 0) return "Do " + to.toLocaleString("cs-CZ") + " " + currency;
  return "Mzda neuvedena";
}

function jobDateLabel(job) {
  const value = job?.updatedAt || job?.createdAt || job?.publishedAt || "";
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("cs-CZ", { day: "2-digit", month: "2-digit", year: "numeric" });
}
/* /TM_WORK_PROFILE_UNIFIED_JOB_CARDS_V2 */
/* /TM_WORK_PROFILE_JOB_CARD_FIELDS_ALIGN_V1 */

/* TM_WORK_PROFILE_OPEN_JOB_ID_FIX_V1 */
function openJob(job) {
  const id = firstText(
    job?._id,
    job?.id,
    job?.jobListingId,
    job?.listingId,
    job?.jobId,
    job?.raw?._id,
    job?.raw?.id,
    job?.raw?.jobListingId,
    job?.raw?.listingId,
  );

  if (id) return go("/prace/nabidky/" + encodeURIComponent(id));
  return go("/prace/nabidky");
}
/* /TM_WORK_PROFILE_OPEN_JOB_ID_FIX_V1 */
/* /TM_WORK_PROFILE_JOB_CARD_HELPERS_V1 */

function downloadDocument(doc) {
  const id = String(doc?._id || doc?.id || "").trim();
  if (!id) return;
  window.open(
    `/api/work/personal-documents/${encodeURIComponent(id)}/download`,
    "_blank",
    "noopener",
  );
}

/* TM_WORK_PROFILE_ROUTE_WATCH_LOAD_V1 */
onMounted(loadWorkProfileSnapshot);
watch(
  () => route.fullPath,
  (path) => {
    if (String(path || "").startsWith("/prace/profil")) {
      loadWorkProfileSnapshot();
    }
  },
  { immediate: true },
);
/* /TM_WORK_PROFILE_ROUTE_WATCH_LOAD_V1 */
</script>

<style scoped>
.wsp {
  min-height: 100vh;
  color: #f8fafc;
  background:
    radial-gradient(circle at 10% 0%, rgba(91, 77, 255, 0.28), transparent 32%),
    radial-gradient(
      circle at 86% 12%,
      rgba(14, 165, 233, 0.2),
      transparent 34%
    ),
    linear-gradient(180deg, #060914 0%, #0b1020 48%, #070a12 100%);
  padding: 24px 0 54px;
  position: relative;
  overflow-x: hidden;
}

.wsp-bg {
  position: fixed;
  inset: 0;
  background:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(circle at 50% 10%, black, transparent 72%);
  pointer-events: none;
}

.wsp-shell {
  position: relative;
  z-index: 1;
  width: min(1480px, calc(100% - 32px));
  margin: 0 auto;
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  gap: 22px;
}

.wsp-rail {
  position: sticky;
  top: 22px;
  height: calc(100vh - 44px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 28px;
  background: rgba(8, 12, 24, 0.72);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(22px);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.wsp-railBtn {
  width: 54px;
  height: 54px;
  border: 0;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.07);
  color: #fff;
  font-weight: 900;
  cursor: pointer;
  transition:
    transform 0.18s ease,
    background 0.18s ease;
}

.wsp-railBtn:hover {
  transform: translateY(-2px);
  background: rgba(99, 102, 241, 0.28);
}

.wsp-main {
  display: grid;
  gap: 18px;
  min-width: 0;
}

.wsp-profileCard,
.wsp-card,
.wsp-sideCard,
.wsp-tabs {
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(10, 14, 28, 0.76);
  box-shadow: 0 26px 90px rgba(0, 0, 0, 0.34);
  backdrop-filter: blur(22px);
}

.wsp-profileCard {
  overflow: hidden;
  border-radius: 34px;
}

.wsp-cover {
  position: relative;
  min-height: 245px;
  background:
    linear-gradient(90deg, rgba(4, 8, 20, 0.88), rgba(4, 8, 20, 0.42)),
    radial-gradient(
      circle at 18% 25%,
      rgba(95, 82, 255, 0.75),
      transparent 30%
    ),
    radial-gradient(
      circle at 76% 30%,
      rgba(56, 189, 248, 0.46),
      transparent 32%
    );
  background-size: cover;
  background-position: center;
}

.wsp-avatar__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.wsp-cover__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}

.wsp-cover__glass {
  position: absolute;
  inset: auto 0 0;
  height: 52%;
  background: linear-gradient(180deg, transparent, rgba(6, 9, 20, 0.88));
}

.wsp-coverStats {
  position: absolute;
  right: 22px;
  bottom: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.wsp-stat {
  color: #fff;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.wsp-stat--cover {
  min-width: 118px;
  padding: 12px 14px;
  border-radius: 18px;
  background: rgba(8, 12, 24, 0.55);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.24);
  backdrop-filter: blur(18px);
  display: grid;
  gap: 3px;
  text-align: left;
}

.wsp-stat--cover span {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.68);
}

.wsp-stat--cover b {
  font-size: 22px;
}

.wsp-profileBody {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) minmax(280px, 360px);
  grid-template-areas: "avatar meta actions";
  gap: 18px 24px;
  padding: 0 24px 24px;
  align-items: start;
}

.wsp-avatarWrap {
  grid-area: avatar;
  margin-top: -46px;
  position: relative;
  z-index: 4;
}

.wsp-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.wsp-avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 38px;
  font-weight: 950;
  background: linear-gradient(135deg, #6254ff, #38bdf8);
  border: 6px solid rgba(8, 12, 24, 0.96);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.34);
}

.wsp-profileMeta {
  grid-area: meta;
  min-width: 0;
  display: grid;
  gap: 10px;
  padding-top: 20px;
}

.wsp-nameRow {
  display: flex;
  align-items: center;
  gap: 10px;
}

.wsp-name {
  margin: 0;
  font-size: clamp(34px, 4.2vw, 62px);
  line-height: 0.9;
  letter-spacing: -0.06em;
}

.wsp-badge {
  border-radius: 999px;
  padding: 8px 11px;
  background: rgba(99, 102, 241, 0.18);
  color: #c7d2fe;
  border: 1px solid rgba(129, 140, 248, 0.25);
  font-size: 12px;
  font-weight: 950;
}

.wsp-tagline {
  margin: 0;
  color: #a5b4fc;
  font-weight: 900;
}

.wsp-headerMeta {
  display: grid;
  gap: 8px;
}

.wsp-headerRow {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.wsp-metaItem {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 34px;
  padding: 7px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  color: rgba(255, 255, 255, 0.82);
  font-size: 13px;
}

.wsp-metaItem--wide {
  border-radius: 14px;
}

.wsp-bio {
  margin: 0;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.6;
  max-width: 880px;
}

.wsp-profileActionsWrap {
  grid-area: actions;
  padding-top: 20px;
}

.wsp-profileActions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.wsp-btn,
.wsp-miniBtn,
.wsp-linkBtn {
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
  color: #fff;
  background: rgba(255, 255, 255, 0.07);
  font-weight: 950;
  cursor: pointer;
}

.wsp-btn {
  min-height: 46px;
  padding: 0 14px;
}

.wsp-btn--primary {
  background: linear-gradient(135deg, #6254ff, #4f46e5);
  border-color: rgba(165, 180, 252, 0.42);
  box-shadow: 0 16px 36px rgba(79, 70, 229, 0.28);
}

.wsp-miniBtn {
  min-height: 40px;
  padding: 0 12px;
  font-size: 12px;
}

.wsp-miniBtn--danger {
  color: #fecaca;
  background: rgba(248, 113, 113, 0.14);
}

.wsp-tabs {
  border-radius: 22px;
  padding: 8px;
  display: flex;
  gap: 8px;
  overflow-x: auto;
}

.wsp-tab {
  border: 0;
  border-radius: 16px;
  min-height: 42px;
  padding: 0 18px;
  color: rgba(255, 255, 255, 0.7);
  background: transparent;
  font-weight: 950;
  cursor: pointer;
}

.wsp-tab.is-active {
  color: #fff;
  background: rgba(99, 102, 241, 0.26);
}

.wsp-contentGrid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 18px;
  align-items: start;
}

.wsp-feed,
.wsp-postStack {
  display: grid;
  gap: 18px;
  min-width: 0;
}

.wsp-post,
.wsp-card,
.wsp-sideCard {
  border-radius: 28px;
  padding: 18px;
}

.wsp-post {
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(10, 14, 28, 0.76);
  box-shadow: 0 26px 90px rgba(0, 0, 0, 0.28);
  display: grid;
  gap: 14px;
}

.wsp-post__head {
  display: flex;
  gap: 12px;
  align-items: center;
}

.wsp-post__avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #6254ff, #38bdf8);
  font-weight: 950;
}

.wsp-post__meta {
  display: grid;
  gap: 2px;
}

.wsp-post__meta span,
.wsp-cardHead span,
.wsp-sideCard p,
.wsp-row__body span {
  color: rgba(255, 255, 255, 0.62);
}

.wsp-post__body {
  margin: 0;
  color: rgba(255, 255, 255, 0.84);
  line-height: 1.65;
}

.wsp-post__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.wsp-post__actions button,
.wsp-sideCard button {
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 14px;
  min-height: 40px;
  padding: 0 12px;
  background: rgba(255, 255, 255, 0.07);
  color: #fff;
  font-weight: 850;
  cursor: pointer;
}

.wsp-cardHead {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.wsp-cardHead h2,
.wsp-sideCard h3 {
  margin: 0;
}

.wsp-linkBtn {
  min-height: 36px;
  padding: 0 12px;
  color: #c7d2fe;
}

.wsp-snapshotGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.wsp-snapshotGrid div,
.wsp-about div {
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 18px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.05);
  display: grid;
  gap: 4px;
}

.wsp-snapshotGrid b {
  font-size: 26px;
}

.wsp-snapshotGrid span,
.wsp-about span {
  color: rgba(255, 255, 255, 0.62);
  font-size: 13px;
}

.wsp-list {
  display: grid;
  gap: 10px;
}

.wsp-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.045);
}

.wsp-row__icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: rgba(99, 102, 241, 0.18);
}

.wsp-row__body {
  min-width: 0;
  display: grid;
  gap: 3px;
}

.wsp-row__body strong,
.wsp-row__body span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wsp-empty,
.wsp-state {
  border: 1px dashed rgba(255, 255, 255, 0.14);
  border-radius: 22px;
  padding: 28px;
  color: rgba(255, 255, 255, 0.68);
  background: rgba(255, 255, 255, 0.04);
}

.wsp-state--error {
  color: #fecaca;
  border-color: rgba(248, 113, 113, 0.28);
}

.wsp-about {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.wsp-right {
  position: sticky;
  top: 20px;
  display: grid;
  gap: 18px;
}

.wsp-sideCard {
  display: grid;
  gap: 12px;
}

.wsp-sideMetric {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.wsp-progress {
  height: 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  overflow: hidden;
}

.wsp-progress i {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #6254ff, #38bdf8);
}

@media (max-width: 1180px) {
  .wsp-shell {
    grid-template-columns: 1fr;
  }

  .wsp-rail {
    position: relative;
    top: auto;
    height: auto;
    flex-direction: row;
    overflow-x: auto;
  }

  .wsp-contentGrid {
    grid-template-columns: 1fr;
  }

  .wsp-right {
    position: relative;
    top: auto;
  }

  .wsp-profileBody {
    grid-template-columns: 88px minmax(0, 1fr);
    grid-template-areas:
      "avatar meta"
      "actions actions";
  }

  .wsp-profileActions {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .wsp {
    padding-top: 12px;
  }

  .wsp-shell {
    width: min(100%, calc(100% - 18px));
  }

  .wsp-cover {
    min-height: 180px;
  }

  .wsp-coverStats {
    left: 14px;
    right: 14px;
    bottom: 14px;
  }

  .wsp-stat--cover {
    min-width: calc(50% - 5px);
  }

  .wsp-profileBody {
    grid-template-columns: 1fr;
    grid-template-areas:
      "avatar"
      "meta"
      "actions";
    padding: 0 14px 18px;
  }

  .wsp-avatarWrap {
    margin-top: -40px;
  }

  .wsp-avatar {
    width: 84px;
    height: 84px;
    font-size: 30px;
  }

  .wsp-profileMeta,
  .wsp-profileActionsWrap {
    padding-top: 0;
  }

  .wsp-profileActions,
  .wsp-snapshotGrid,
  .wsp-about {
    grid-template-columns: 1fr;
  }

  .wsp-row {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .wsp-row .wsp-miniBtn {
    grid-column: 1 / -1;
  }
}

/* TM_WORK_PROFILE_SOCIAL_PROFILE_VISUAL_ALIGN_V1 */
.wsp-shell {
  width: min(1180px, calc(100% - 32px));
  grid-template-columns: 1fr;
}

.wsp-rail {
  display: none;
}

.wsp-main {
  max-width: 1180px;
  width: 100%;
  margin: 0 auto;
}

.wsp-profileCard {
  border-radius: 28px;
  overflow: hidden;
  background: rgba(8, 11, 24, 0.86);
}

.wsp-cover {
  min-height: 310px;
}

.wsp-coverStats {
  right: 24px;
  bottom: 24px;
}

.wsp-stat--cover {
  min-width: 104px;
  border-radius: 16px;
  background: rgba(8, 11, 24, 0.68);
}

.wsp-profileBody {
  position: relative;
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) minmax(220px, 330px);
  gap: 20px;
  align-items: start;
  padding: 0 28px 28px;
  margin-top: -36px;
  z-index: 2;
}

.wsp-avatarWrap {
  align-self: start;
}

.wsp-avatar {
  width: 96px;
  height: 96px;
  border-radius: 22px;
  border: 4px solid rgba(8, 11, 24, 0.96);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.42);
}

.wsp-name {
  font-size: clamp(34px, 4vw, 56px);
  line-height: 0.92;
  letter-spacing: -0.06em;
}

.wsp-tagline {
  margin-top: 6px;
  color: #a5b4fc;
  font-weight: 900;
}

.wsp-headerMeta {
  margin-top: 14px;
}

.wsp-bio {
  max-width: 780px;
  margin-top: 14px;
  font-size: 15px;
  line-height: 1.65;
}

.wsp-profileActionsWrap {
  justify-self: end;
  width: 100%;
  padding-top: 18px;
}

.wsp-profileActions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.wsp-btn,
.wsp-miniBtn {
  min-height: 44px;
  border-radius: 14px;
}

.wsp-tabs {
  border-radius: 20px;
  padding: 10px;
}

.wsp-tab {
  border-radius: 14px;
}

.wsp-contentGrid {
  grid-template-columns: minmax(0, 1fr) 320px;
}

.wsp-post,
.wsp-card,
.wsp-sideCard {
  border-radius: 24px;
}

@media (max-width: 980px) {
  .wsp-profileBody {
    grid-template-columns: 84px 1fr;
  }

  .wsp-profileActionsWrap {
    grid-column: 1 / -1;
    justify-self: stretch;
    padding-top: 0;
  }

  .wsp-contentGrid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .wsp-shell {
    width: min(100%, calc(100% - 18px));
  }

  .wsp-cover {
    min-height: 230px;
  }

  .wsp-coverStats {
    position: relative;
    right: auto;
    bottom: auto;
    padding: 12px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .wsp-stat--cover {
    min-width: 0;
  }

  .wsp-profileBody {
    grid-template-columns: 1fr;
    margin-top: -28px;
    padding: 0 16px 20px;
  }

  .wsp-avatar {
    width: 88px;
    height: 88px;
  }

  .wsp-profileActions {
    grid-template-columns: 1fr;
  }
}
/* /TM_WORK_PROFILE_SOCIAL_PROFILE_VISUAL_ALIGN_V1 */

/* TM_WORK_PROFILE_LIGHT_LANDING_THEME_V1 */
.wsp {
  color: #090d1a;
  background:
    radial-gradient(circle at 18% 0%, rgba(91, 92, 240, 0.08), transparent 30%),
    linear-gradient(180deg, #fbfcff 0%, #f7f9fc 46%, #ffffff 100%);
}
.wsp-bg {
  display: none;
}
.wsp-shell {
  width: min(1518px, calc(100% - 64px));
}
.wsp-profileCard,
.wsp-card,
.wsp-sideCard,
.wsp-tabs,
.wsp-post {
  border: 1px solid #e6eaf2;
  background: #fff;
  color: #090d1a;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.08);
  backdrop-filter: none;
}
.wsp-profileCard {
  overflow: hidden;
}
.wsp-cover {
  background:
    linear-gradient(90deg, rgba(4, 8, 20, 0.92), rgba(4, 8, 20, 0.42));
  background-size: cover;
  background-position: center;
}
.wsp-cover__glass {
  background: linear-gradient(180deg, transparent, rgba(7, 11, 25, 0.82));
}
.wsp-profileBody {
  background: #fff;
}
.wsp-stat {
  color: #090d1a;
  border: 1px solid #e4e8f0;
}
.wsp-stat--cover {
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 24px 58px rgba(15, 23, 42, 0.16);
}
.wsp-stat--cover span,
.wsp-post__meta span,
.wsp-cardHead span,
.wsp-sideCard p,
.wsp-row__body span,
.wsp-snapshotGrid span,
.wsp-about span {
  color: #64748b;
  opacity: 1;
}
.wsp-stat--cover b,
.wsp-name,
.wsp-cardHead h2,
.wsp-sideCard h3,
.wsp-post__meta strong,
.wsp-snapshotGrid b,
.wsp-about b,
.wsp-sideMetric b,
.wsp-sideMetric span {
  color: #090d1a;
}
.wsp-avatar {
  background: #fff;
  color: #4f46e5;
  border: 6px solid #fff;
  box-shadow: 0 22px 54px rgba(15, 23, 42, 0.2);
}
.wsp-badge {
  background: #eef2ff;
  color: #4f46e5;
  border: 1px solid #dfe4ff;
}
.wsp-tagline {
  color: #4f46e5;
}
.wsp-metaItem {
  background: #f3f6fb;
  color: #334155;
}
.wsp-bio,
.wsp-post__body {
  color: #334155;
}
.wsp-btn,
.wsp-miniBtn,
.wsp-linkBtn,
.wsp-post__actions button,
.wsp-sideCard button {
  border: 1px solid #dfe4ee;
  background: #fff;
  color: #090d1a;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);
}
.wsp-btn--primary,
.wsp-tab.is-active {
  color: #fff;
  background: linear-gradient(135deg, #5d54f2, #4338ca);
  border-color: transparent;
  box-shadow: 0 18px 34px rgba(79, 70, 229, 0.22);
}
.wsp-miniBtn--danger {
  color: #b91c1c;
  background: #fff1f2;
  border-color: #fecdd3;
}
.wsp-tab {
  color: #475569;
  background: transparent;
}
.wsp-snapshotGrid div,
.wsp-about div,
.wsp-row {
  border: 1px solid #e6eaf2;
  background: #f8fafc;
}
.wsp-progress {
  background: #e5eaf3;
}
.wsp-progress i {
  background: linear-gradient(135deg, #5d54f2, #4338ca);
}
.wsp-state {
  color: #334155;
  background: #fff;
  border: 1px solid #e6eaf2;
}
.wsp-state--error {
  color: #b91c1c;
  background: #fff1f2;
  border-color: #fecdd3;
}
@media (max-width: 640px) {
  .wsp-shell {
    width: min(100%, calc(100% - 18px));
  }
}

/* TM_WORK_PROFILE_JOB_CARDS_STYLE_V1 */
/* TM_WORK_PROFILE_UNIFIED_JOB_CARDS_V2 */
.wsp-jobGrid{
  display:grid;
  grid-template-columns:1fr;
  gap:14px;
}

.wsp-jobCard{
  display:grid;
  grid-template-columns:1fr;
  gap:14px;
  min-height:0;
  padding:22px;
  border:1px solid #e5eaf3;
  border-radius:26px;
  background:#ffffff;
  color:#080d1c;
  box-shadow:0 18px 54px rgba(15,23,42,.07);
  cursor:pointer;
  overflow:hidden;
}

.wsp-jobCard:hover{
  transform:translateY(-2px);
  box-shadow:0 24px 70px rgba(15,23,42,.10);
}

.wsp-jobCard__media{
  display:none;
}

.wsp-jobCard__mark{
  display:none;
}

.wsp-jobCard__body{
  min-width:0;
  display:grid;
  gap:12px;
}

.wsp-jobCard__top{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:14px;
}

.wsp-jobCard__brand{
  display:flex;
  align-items:center;
  gap:12px;
  min-width:0;
}

.wsp-jobCard__logo{
  width:46px;
  height:46px;
  border-radius:15px;
  display:grid;
  place-items:center;
  flex:0 0 auto;
  color:#ffffff;
  background:linear-gradient(135deg,#635bff,#4f46e5);
  font-size:17px;
  font-weight:950;
  box-shadow:0 14px 28px rgba(79,70,229,.20);
}

.wsp-jobCard__brand strong{
  display:block;
  max-width:360px;
  color:#080d1c;
  font-size:15px;
  font-weight:950;
  line-height:1.15;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}

.wsp-jobCard__brand span{
  display:block;
  margin-top:4px;
  color:#64748b;
  font-size:13px;
  font-weight:800;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}

.wsp-jobCard__badge{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  min-height:30px;
  padding:7px 12px;
  border-radius:999px;
  border:1px solid rgba(99,102,241,.16);
  background:#eef2ff;
  color:#4f46e5;
  font-size:12px;
  font-weight:950;
  white-space:nowrap;
}

.wsp-jobCard h3{
  margin:2px 0 0;
  color:#080d1c;
  font-size:21px;
  line-height:1.12;
  letter-spacing:-.035em;
  font-weight:950;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}

.wsp-jobCard p{
  margin:0;
  max-width:720px;
  color:#5f6f86;
  font-size:14px;
  line-height:1.45;
  font-weight:750;
  overflow:hidden;
  display:-webkit-box;
  line-clamp:2;
  -webkit-line-clamp:2;
  -webkit-box-orient:vertical;
}

.wsp-jobCard__meta{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  margin-top:4px;
  padding-top:14px;
  border-top:1px solid #edf1f7;
}

.wsp-jobCard__meta strong{
  color:#080d1c;
  font-size:15px;
  font-weight:950;
  letter-spacing:-.02em;
}

.wsp-jobCard__meta span{
  color:#98a2b3;
  font-size:13px;
  font-weight:850;
}

.wsp-jobCard__actions{
  display:none;
}

@media (max-width:560px){
  .wsp-jobCard{
    padding:18px;
    border-radius:22px;
  }

  .wsp-jobCard__top,
  .wsp-jobCard__meta{
    align-items:flex-start;
    flex-direction:column;
  }

  .wsp-jobCard h3{
    white-space:normal;
  }
}
/* /TM_WORK_PROFILE_UNIFIED_JOB_CARDS_V2 */
/* /TM_WORK_PROFILE_JOB_CARDS_STYLE_V1 */

/* /TM_WORK_PROFILE_LIGHT_LANDING_THEME_V1 */

/* TM_WORK_PROFILE_NOTIFICATIONS_LINK_STYLE_V1 */
.wsp-btn--notify {
  background: linear-gradient(135deg, #4f46e5, #7c3aed) !important;
  color: #fff !important;
  box-shadow: 0 18px 34px rgba(79, 70, 229, 0.24) !important;
}
/* /TM_WORK_PROFILE_NOTIFICATIONS_LINK_STYLE_V1 */

/* TM_WORK_PROFILE_NOTIFICATION_BELL_STYLE_V1 */
.wsp-notifyDock {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.wsp-notifyDock :deep(.wnb-trigger) {
  width: 44px;
  height: 44px;
  background: #ffffff;
  color: #111827;
  border-color: rgba(79, 70, 229, 0.18);
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.10);
}

.wsp-notifyDock :deep(.wnb-popover) {
  right: auto;
  left: 0;
}

.wsp-btn--notify {
  background: linear-gradient(135deg, #4f46e5, #7c3aed) !important;
  color: #fff !important;
  box-shadow: 0 18px 34px rgba(79, 70, 229, 0.24) !important;
}

@media (max-width: 760px) {
  .wsp-notifyDock {
    width: 100%;
    justify-content: space-between;
  }

  .wsp-notifyDock .wsp-btn--notify {
    flex: 1 1 auto;
  }

  .wsp-notifyDock :deep(.wnb-popover) {
    left: auto;
    right: -12px;
  }
}
/* /TM_WORK_PROFILE_NOTIFICATION_BELL_STYLE_V1 */


/* TM_WORK_PROFILE_TOP_NAV_STYLE_V4 */
.wsp-topNav{
  width:min(1518px, calc(100% - 64px));
  margin:0 auto 14px;
  display:flex;
  align-items:center;
  gap:10px;
  padding:8px;
  border:1px solid rgba(226,232,240,.9);
  border-radius:22px;
  background:rgba(255,255,255,.86);
  box-shadow:0 18px 48px rgba(15,23,42,.08);
  backdrop-filter:blur(18px);
}

.wsp-topNav__btn{
  min-height:40px;
  padding:0 15px;
  border:0;
  border-radius:16px;
  background:transparent;
  color:#334155;
  font-size:13px;
  font-weight:850;
  letter-spacing:-.02em;
  cursor:pointer;
  transition:transform .16s ease, background .16s ease, box-shadow .16s ease;
}

.wsp-topNav__btn:hover{
  transform:translateY(-1px);
  background:#f1f5f9;
}

.wsp-topNav__btn--primary{
  background:linear-gradient(135deg,#4f46e5,#7c3aed);
  color:#fff;
  box-shadow:0 12px 28px rgba(79,70,229,.24);
}

.wsp-topNav__btn--primary:hover{
  background:linear-gradient(135deg,#4338ca,#6d28d9);
}

@media (max-width:760px){
  .wsp-topNav{
    width:min(100% - 24px, 1518px);
    overflow-x:auto;
    justify-content:flex-start;
    border-radius:18px;
  }

  .wsp-topNav__btn{
    white-space:nowrap;
    flex:0 0 auto;
  }
}
/* /TM_WORK_PROFILE_TOP_NAV_STYLE_V4 */

</style>


