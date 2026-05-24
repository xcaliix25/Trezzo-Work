<template>
  <div class="tw-page" data-tm="TM_WORK_LANDING_AUTH_NAV_V1">
    <header class="tw-navbar">
      <button
        class="tw-brand"
        type="button"
        aria-label="Trezzo Work"
        @click="go('/work')"
      >
        <span class="tw-logo">TREZZO</span>
        <span class="tw-divider"></span>
        <span class="tw-work">/ WORK</span>
      </button>

      <nav class="tw-nav" aria-label="Work navigace">
        <button type="button" @click="go('/work')">Přehled</button>
        <button type="button" @click="go('/prace/nabidky')">
          Nabídky práce
        </button>
        <button type="button" @click="go('/prace/assets')">
          Freelance projekty
        </button>
        <button type="button" @click="go('/prace', { section: 'companies' })">
          Firmy
        </button>
        <button type="button" @click="go('/prace/cv')">CV Builder</button>
        <button type="button" @click="go('/prace/osobni-slozka')">
          Můj účet
        </button>
      </nav>

      <!-- TM_WORK_LANDING_AUTH_ACTIONS_V1 -->
      <div class="tw-actions">
        <!-- TM_WORK_NOTIFICATION_BELL_MOUNT_V1 -->
        <WorkNotificationBell v-if="isLoggedIn" />
        <!-- /TM_WORK_NOTIFICATION_BELL_MOUNT_V1 -->
        <template v-if="isLoggedIn">
          <button
            class="tw-userchip"
            type="button"
            @click="go('/prace/profil')"
            :title="userEmail || 'Work profil'"
          >
            <span class="tw-userchip__avatar">
              <img v-if="userAvatarUrl" :src="userAvatarUrl" alt="" />
              <span v-else>{{ userInitials }}</span>
            </span>

            <div class="tw-userchip__meta">
              <strong>{{ userLabel }}</strong>
            </div>
          </button>
          <button
            class="tw-btn tw-btn--danger"
            type="button"
            @click="logoutWork"
          >
            Odhlásit
          </button>
        </template>
        <template v-else>
          <button
            class="tw-btn tw-btn--ghost"
            type="button"
            @click="go('/login', { redirect: '/work' })"
          >
            Přihlásit se
          </button>
          <button
            class="tw-btn tw-btn--primary"
            type="button"
            @click="go('/registrace', { from: 'work' })"
          >
            Registrovat
          </button>
        </template>
      </div>
      <!-- /TM_WORK_LANDING_AUTH_ACTIONS_V1 -->
    </header>

    <main>
      <section class="tw-hero">
        <div class="tw-hero-shade"></div>

        <div class="tw-hero-content">
          <div class="tw-badge">
            <span>✦</span>
            VŠE PRO PRÁCI NA JEDNOM MÍSTĚ
          </div>

          <h1>
            Práce. Projekty.<br />
            <span>Příležitosti.</span>
          </h1>

          <p>
            Najdi práci, oslov ty správné firmy nebo získej projekty jako
            freelancer.
            <strong>Trezzo Work</strong> propojuje talent a příležitosti.
          </p>

          <div class="tw-buttons">
            <button
              class="tw-btn tw-btn--hero"
              type="button"
              @click="go('/prace/nabidky')"
            >
              <span>▣</span>
              Najít práci
            </button>

            <button
              class="tw-btn tw-btn--outline"
              type="button"
              @click="go('/prace/vytvorit')"
            >
              Zveřejnit nabídku
              <span>＋</span>
            </button>
          </div>
        </div>

        <div class="tw-hero-visual" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2200&auto=format&fit=crop"
            alt=""
          />

          <div class="tw-orbit"></div>

          <article class="tw-stat-card tw-stat-card--top">
            <div class="tw-stat-icon">▤</div>
            <div>
              <span>Aktivních nabídek</span>
              <strong>1 243 <small>↗ 18 %</small></strong>
              <em>za posledních 7 dní</em>
            </div>
          </article>

          <article class="tw-stat-card tw-stat-card--right">
            <div class="tw-stat-icon">↗</div>
            <div>
              <span>Freelance projekty</span>
              <strong>532 <small>↗ 12 %</small></strong>
              <em>za posledních 7 dní</em>
            </div>
          </article>

          <div class="tw-people">
            <div class="tw-avatars">
              <span>👩</span>
              <span>👨</span>
              <span>👨‍💼</span>
              <span>👩‍💻</span>
              <strong>+2k</strong>
            </div>
            <p>Připoj se k více než<br />2 000 profesionálům</p>
          </div>
        </div>
      </section>

      <form
        class="tw-search"
        aria-label="Vyhledávání práce"
        @submit.prevent="submitSearch"
      >
        <label>
          <span>⌕</span>
          <input
            v-model.trim="search.q"
            type="text"
            placeholder="Hledat práci, pozici nebo firmu..."
          />
        </label>

        <label>
          <span>⌖</span>
          <input
            v-model.trim="search.location"
            type="text"
            placeholder="Lokalita (město nebo kraj)..."
          />
        </label>

        <select v-model="search.category" aria-label="Kategorie">
          <option value="">Všechny kategorie</option>
          <option value="it">IT a vývoj</option>
          <option value="marketing">Marketing</option>
          <option value="design">Design a kreativita</option>
          <option value="administrativa">Administrativa</option>
          <option value="vyroba">Výroba a průmysl</option>
          <option value="zdravotnictvi">Zdravotnictví</option>
        </select>

        <button type="submit">
          <span>⌕</span>
          Hledat
        </button>
      </form>

      <section class="tw-features">
        <article
          class="tw-feature"
          role="button"
          tabindex="0"
          @click="go('/prace/nabidky')"
          @keydown.enter="go('/prace/nabidky')"
        >
          <div class="tw-feature-icon">▣</div>
          <div>
            <h3>Nabídky práce</h3>
            <p>Tisíce aktuálních nabídek od ověřených firem.</p>
          </div>
        </article>

        <article
          class="tw-feature"
          role="button"
          tabindex="0"
          @click="go('/prace/assets')"
          @keydown.enter="go('/prace/assets')"
        >
          <div class="tw-feature-icon tw-feature-icon--green">♙</div>
          <div>
            <h3>Freelance projekty</h3>
            <p>Najdi projekty, které odpovídají tvým schopnostem.</p>
          </div>
        </article>

        <article
          class="tw-feature"
          role="button"
          tabindex="0"
          @click="go('/prace/cv')"
          @keydown.enter="go('/prace/cv')"
        >
          <div class="tw-feature-icon tw-feature-icon--yellow">▤</div>
          <div>
            <h3>Vytvoř si CV</h3>
            <p>Profesionální CV během pár minut a zaujmi na první pohled.</p>
          </div>
        </article>

        <article
          class="tw-feature"
          role="button"
          tabindex="0"
          @click="go('/prace/vytvorit', { type: 'job-offer' })"
          @keydown.enter="go('/prace/vytvorit', { type: 'job-offer' })"
        >
          <div class="tw-feature-icon tw-feature-icon--blue">▥</div>
          <div>
            <h3>Pro firmy</h3>
            <p>Oslov ty správné talenty rychle a efektivně.</p>
          </div>
        </article>
      </section>

      <section class="tw-categories">
        <div class="tw-categories-head">
          <h2>Prozkoumej kategorie</h2>
          <button type="button" @click="go('/prace/nabidky')">
            Zobrazit všechny kategorie →
          </button>
        </div>

        <div class="tw-category-grid">
          <article
            v-for="category in categories"
            :key="category.key"
            class="tw-category"
            role="button"
            tabindex="0"
            @click="openCategory(category)"
            @keydown.enter="openCategory(category)"
          >
            <div class="tw-category-icon" :class="category.iconClass">
              {{ category.icon }}
            </div>
            <h3>{{ category.title }}</h3>
            <span>{{ category.count }}</span>
          </article>
        </div>
      </section>

      <section class="tw-metrics">
        <article
          role="button"
          tabindex="0"
          @click="go('/prace')"
          @keydown.enter="go('/prace')"
        >
          <span>⌂</span>
          <strong>10 000+</strong>
          <p>Aktivních uživatelů</p>
        </article>
        <article
          role="button"
          tabindex="0"
          @click="go('/prace/nabidky')"
          @keydown.enter="go('/prace/nabidky')"
        >
          <span>▥</span>
          <strong>1 243+</strong>
          <p>Nabídek práce</p>
        </article>
        <article
          role="button"
          tabindex="0"
          @click="go('/prace/assets')"
          @keydown.enter="go('/prace/assets')"
        >
          <span>✧</span>
          <strong>532+</strong>
          <p>Freelance projektů</p>
        </article>
        <article
          role="button"
          tabindex="0"
          @click="go('/prace/vytvorit')"
          @keydown.enter="go('/prace/vytvorit')"
        >
          <span>▣</span>
          <strong>2 000+</strong>
          <p>Ověřených firem</p>
        </article>
      </section>
    </main>
  </div>
</template>

<script setup>
import WorkNotificationBell from "@/components/work/WorkNotificationBell.vue";
import { computed, inject, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const currentUser = inject("currentUser", null);

/* TM_WORK_LANDING_WORK_PROFILE_AVATAR_V1 */
const workProfileAvatarUrl = ref("");

async function loadWorkProfileAvatar() {
  if (typeof window === "undefined") return;

  try {
    const res = await fetch("/api/work/profile/me", {
      method: "GET",
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    const out = await res.json().catch(() => null);
    if (!res.ok || !out) return;

    const profile = out.profile || out.data?.profile || out || {};
    workProfileAvatarUrl.value = String(profile.avatarUrl || "").trim();
  } catch (_) {}
}
/* /TM_WORK_LANDING_WORK_PROFILE_AVATAR_V1 */

function readMaybeRef(obj) {
  return obj && typeof obj === "object" && "value" in obj ? obj.value : obj;
}

function getRuntimeUser() {
  if (typeof window === "undefined") return null;
  return (
    window.__TREZZO_APP__?.currentUser ||
    window.__TREZZO_APP__?.auth?.currentUser ||
    null
  );
}

const user = computed(
  () => readMaybeRef(currentUser) || getRuntimeUser() || null,
);
const isLoggedIn = computed(() => !!user.value);
const userEmail = computed(() => String(user.value?.email || "").trim());
const userLabel = computed(() => {
  const raw = String(
    user.value?.name ||
      user.value?.displayName ||
      userEmail.value ||
      "Work účet",
  ).trim();
  return raw.length > 18 ? raw.slice(0, 16) + "…" : raw;
});
const userAvatarUrl = computed(() => {
  return String(workProfileAvatarUrl.value || "").trim();
});

const userInitials = computed(() => {
  const raw = String(
    user.value?.name || user.value?.displayName || userEmail.value || "TW",
  ).trim();
  return (
    raw
      .split(/\s+|@/)
      .filter(Boolean)
      .slice(0, 2)
      .map((x) => x[0]?.toUpperCase() || "")
      .join("") || "TW"
  );
});

const search = reactive({
  q: "",
  location: "",
  category: "",
});

const categories = [
  {
    key: "it",
    title: "IT a vývoj",
    count: "328 nabídek",
    icon: "⌘",
    iconClass: "",
  },
  {
    key: "marketing",
    title: "Marketing",
    count: "194 nabídek",
    icon: "⌁",
    iconClass: "tw-category-icon--green",
  },
  {
    key: "design",
    title: "Design a kreativita",
    count: "156 nabídek",
    icon: "✎",
    iconClass: "tw-category-icon--orange",
  },
  {
    key: "administrativa",
    title: "Administrativa",
    count: "278 nabídek",
    icon: "▣",
    iconClass: "tw-category-icon--blue",
  },
  {
    key: "vyroba",
    title: "Výroba a průmysl",
    count: "312 nabídek",
    icon: "⌂",
    iconClass: "tw-category-icon--yellow",
  },
  {
    key: "zdravotnictvi",
    title: "Zdravotnictví",
    count: "98 nabídek",
    icon: "♡",
    iconClass: "tw-category-icon--pink",
  },
  {
    key: "",
    title: "Další kategorie",
    count: "Zobrazit vše",
    icon: "•••",
    iconClass: "tw-category-icon--muted",
  },
];

function cleanQuery(query = {}) {
  const out = {};
  Object.entries(query).forEach(([key, value]) => {
    const normalized = String(value || "").trim();
    if (normalized) out[key] = normalized;
  });
  return out;
}

function go(path, query = {}) {
  router.push({ path, query: cleanQuery(query) }).catch(() => {});
}

onMounted(() => {
  if (isLoggedIn.value) loadWorkProfileAvatar();
});

/* TM_WORK_LANDING_LOGOUT_V1 */
async function logoutWork() {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include",
      headers: { Accept: "application/json" },
    });
  } catch (_) {}

  try {
    const keys = [
      "tm_token",
      "trezzo_token",
      "tm_account_type",
      "trezzo_account_type",
      "tm_user",
      "trezzo_user",
      "trezzo_email",
    ];
    for (const key of keys) {
      window.localStorage.removeItem(key);
      window.sessionStorage.removeItem(key);
    }
  } catch (_) {}

  try {
    await router.replace("/work");
  } catch (_) {
    try {
      window.location.assign("/work");
    } catch (__) {}
  }
}
/* /TM_WORK_LANDING_LOGOUT_V1 */

function submitSearch() {
  go("/prace/nabidky", {
    q: search.q,
    location: search.location,
    category: search.category,
  });
}

function openCategory(category) {
  go("/prace/nabidky", category?.key ? { category: category.key } : {});
}
</script>

<style scoped>
.tw-page {
  min-height: 100vh;
  padding: 18px 46px 42px;
  background:
    radial-gradient(circle at 18% 0%, rgba(91, 92, 240, 0.08), transparent 30%),
    linear-gradient(180deg, #fbfcff 0%, #f7f9fc 46%, #ffffff 100%);
  color: #090d1a;
  font-family:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
}

.tw-navbar {
  max-width: 1768px;
  height: 66px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.tw-brand {
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 0;
  font: inherit;
  display: flex;
  align-items: center;
  gap: 18px;
  min-width: 310px;
}

.tw-logo {
  font-size: 2.55rem;
  font-weight: 950;
  letter-spacing: -0.085em;
  line-height: 1;
  color: #070b19;
}

.tw-divider {
  width: 1px;
  height: 34px;
  background: #dfe5ef;
}

.tw-work {
  color: #4f46e5;
  font-size: 1.48rem;
  font-weight: 900;
  letter-spacing: -0.04em;
}

.tw-nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 46px;
  flex: 1;
}

.tw-nav button {
  color: #070b19;
  border: 0;
  background: transparent;
  font: inherit;
  font-size: 0.98rem;
  cursor: pointer;
  font-weight: 800;
}

.tw-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
  min-width: 280px;
}

.tw-btn {
  border: 0;
  cursor: pointer;
  border-radius: 10px;
  font: inherit;
  font-weight: 900;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease;
}

.tw-btn:hover {
  transform: translateY(-1px);
}

.tw-btn--ghost {
  min-width: 122px;
  padding: 16px 24px;
  background: #fff;
  color: #4f46e5;
  border: 1px solid #dfe4ee;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);
}

.tw-btn--primary {
  min-width: 122px;
  padding: 16px 24px;
  color: #fff;
  background: linear-gradient(135deg, #5d54f2, #4338ca);
  box-shadow: 0 18px 34px rgba(79, 70, 229, 0.27);
}

.tw-hero {
  position: relative;
  max-width: 1768px;
  min-height: 558px;
  margin: 0 auto;
  border-radius: 22px;
  overflow: hidden;
  background: #060a13;
  isolation: isolate;
  box-shadow: 0 28px 80px rgba(15, 23, 42, 0.12);
}

.tw-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      rgba(4, 8, 18, 0.98) 0%,
      rgba(4, 8, 18, 0.92) 34%,
      rgba(4, 8, 18, 0.54) 58%,
      rgba(4, 8, 18, 0.12) 100%
    ),
    radial-gradient(circle at 30% 40%, rgba(89, 72, 255, 0.27), transparent 30%);
  z-index: 2;
}

.tw-hero-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.06), rgba(0, 0, 0, 0.34));
  z-index: 3;
  pointer-events: none;
}

.tw-hero-content {
  position: relative;
  z-index: 6;
  width: min(720px, 52%);
  padding: 68px 0 66px 82px;
}

.tw-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
  padding: 11px 18px;
  border-radius: 999px;
  color: #bfbaff;
  background: rgba(83, 71, 229, 0.2);
  border: 1px solid rgba(143, 132, 255, 0.12);
  font-size: 0.82rem;
  font-weight: 900;
  letter-spacing: 0.02em;
}

.tw-hero-content h1 {
  margin: 0;
  color: #fff;
  font-size: 4.55rem;
  line-height: 0.97;
  letter-spacing: -0.075em;
  font-weight: 950;
}

.tw-hero-content h1 span {
  color: #6258ff;
  text-shadow: 0 20px 60px rgba(98, 88, 255, 0.35);
}

.tw-hero-content p {
  max-width: 620px;
  margin: 28px 0 0;
  color: rgba(255, 255, 255, 0.88);
  font-size: 1.28rem;
  line-height: 1.62;
}

.tw-hero-content p strong {
  color: #756cff;
}

.tw-buttons {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 42px;
}

.tw-btn--hero,
.tw-btn--outline {
  min-width: 238px;
  min-height: 64px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  border-radius: 10px;
  font-size: 1.03rem;
}

.tw-btn--hero {
  color: #fff;
  background: linear-gradient(135deg, #685cff, #4c38df);
  box-shadow: 0 24px 46px rgba(73, 56, 223, 0.36);
}

.tw-btn--outline {
  color: #fff;
  background: rgba(9, 13, 26, 0.2);
  border: 1px solid rgba(113, 101, 255, 0.85);
}

.tw-hero-visual {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.tw-hero-visual img {
  position: absolute;
  inset: 0 0 0 auto;
  width: 64%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
  filter: saturate(0.96) contrast(1.03) brightness(0.82);
}

.tw-orbit {
  position: absolute;
  right: 250px;
  top: 168px;
  width: 560px;
  height: 210px;
  border-bottom: 2px dashed rgba(94, 84, 255, 0.7);
  border-radius: 0 0 70% 70%;
  transform: rotate(19deg);
  opacity: 0.65;
  z-index: 7;
}

.tw-stat-card {
  position: absolute;
  z-index: 8;
  display: flex;
  align-items: stretch;
  min-width: 236px;
  min-height: 100px;
  overflow: hidden;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.28);
}

.tw-stat-card--top {
  top: 122px;
  right: 610px;
}

.tw-stat-card--right {
  right: 82px;
  bottom: 104px;
}

.tw-stat-icon {
  width: 76px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background: linear-gradient(135deg, #7168ff, #4338ca);
  font-size: 1.62rem;
}

.tw-stat-card div:last-child {
  padding: 18px 18px 14px;
}

.tw-stat-card span {
  display: block;
  color: #151827;
  font-size: 0.9rem;
  font-weight: 900;
}

.tw-stat-card strong {
  display: block;
  margin-top: 3px;
  color: #07101f;
  font-size: 1.72rem;
  line-height: 1;
  letter-spacing: -0.045em;
}

.tw-stat-card small {
  color: #16a34a;
  font-size: 0.82rem;
  letter-spacing: 0;
}

.tw-stat-card em {
  display: block;
  margin-top: 9px;
  color: #6b7280;
  font-size: 0.82rem;
  font-style: normal;
}

.tw-people {
  position: absolute;
  z-index: 8;
  left: 790px;
  bottom: 104px;
  color: #fff;
}

.tw-avatars {
  display: flex;
  align-items: center;
}

.tw-avatars span,
.tw-avatars strong {
  width: 34px;
  height: 34px;
  margin-left: -8px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #fff;
  border: 2px solid rgba(255, 255, 255, 0.7);
  font-size: 1rem;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);
}

.tw-avatars span:first-child {
  margin-left: 0;
}

.tw-avatars strong {
  background: #161a32;
  color: #fff;
  font-size: 0.82rem;
}

.tw-people p {
  margin: 13px 0 0;
  color: #fff;
  font-size: 1.03rem;
  line-height: 1.38;
  font-weight: 800;
}

.tw-search {
  position: relative;
  z-index: 20;
  max-width: 1518px;
  min-height: 102px;
  margin: -43px auto 0;
  padding: 24px 28px;
  display: grid;
  grid-template-columns: 1.06fr 1.06fr 0.88fr 180px;
  gap: 24px;
  align-items: center;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.97);
  border: 1px solid #e7ebf2;
  box-shadow: 0 26px 70px rgba(15, 23, 42, 0.1);
}

.tw-search label {
  height: 52px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 17px;
  border: 1px solid #dfe5ee;
  border-radius: 9px;
  background: #fff;
  color: #64748b;
}

.tw-search input,
.tw-search select {
  width: 100%;
  height: 52px;
  border: 1px solid #dfe5ee;
  border-radius: 9px;
  background: #fff;
  color: #111827;
  font: inherit;
  font-size: 0.98rem;
  outline: 0;
}

.tw-search label input {
  height: auto;
  border: 0;
}

.tw-search select {
  padding: 0 18px;
}

.tw-search button {
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 0;
  border-radius: 9px;
  background: linear-gradient(135deg, #5d54f2, #4338ca);
  color: #fff;
  font: inherit;
  font-weight: 900;
  box-shadow: 0 18px 34px rgba(79, 70, 229, 0.22);
  cursor: pointer;
}

.tw-features {
  max-width: 1518px;
  margin: 22px auto 0;
  padding: 34px 20px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.72);
  box-shadow: 0 18px 54px rgba(15, 23, 42, 0.06);
}

.tw-feature {
  cursor: pointer;
  min-height: 72px;
  padding: 0 30px;
  display: flex;
  align-items: center;
  gap: 20px;
  border-right: 1px solid #dfe4ee;
}

.tw-feature:last-child {
  border-right: 0;
}

.tw-feature h3 {
  margin: 0 0 7px;
  font-size: 1.05rem;
  font-weight: 950;
  letter-spacing: -0.025em;
}

.tw-feature p {
  margin: 0;
  color: #5f687a;
  font-size: 0.98rem;
  line-height: 1.55;
}

.tw-feature-icon,
.tw-category-icon {
  flex: 0 0 auto;
  width: 62px;
  height: 62px;
  display: grid;
  place-items: center;
  border-radius: 17px;
  background: #e9e5ff;
  color: #4f46e5;
  font-size: 1.48rem;
  font-weight: 950;
}

.tw-feature-icon--green,
.tw-category-icon--green {
  background: #dff8ea;
  color: #16a34a;
}

.tw-feature-icon--yellow,
.tw-category-icon--yellow {
  background: #fff1d4;
  color: #f59e0b;
}

.tw-feature-icon--blue,
.tw-category-icon--blue {
  background: #dfeaff;
  color: #2563eb;
}

.tw-category-icon--orange {
  background: #ffe5d5;
  color: #ea580c;
}

.tw-category-icon--pink {
  background: #ffddea;
  color: #e11d48;
}

.tw-category-icon--muted {
  background: #eceff4;
  color: #414958;
}

.tw-categories {
  max-width: 1518px;
  margin: 44px auto 0;
}

.tw-categories-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 22px;
}

.tw-categories-head h2 {
  margin: 0;
  font-size: 1.65rem;
  letter-spacing: -0.04em;
  font-weight: 950;
}

.tw-categories-head button {
  color: #4f46e5;
  border: 0;
  background: transparent;
  font: inherit;
  cursor: pointer;
  font-weight: 900;
}

.tw-category-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 24px;
}

.tw-category {
  cursor: pointer;
  min-height: 150px;
  padding: 22px 26px;
  border: 1px solid #e5eaf2;
  border-radius: 13px;
  background: #fff;
  box-shadow: 0 14px 34px rgba(15, 23, 42, 0.035);
}

.tw-category h3 {
  margin: 19px 0 6px;
  font-size: 1.04rem;
  font-weight: 950;
  letter-spacing: -0.035em;
}

.tw-category span {
  color: #667085;
  font-weight: 650;
}

.tw-metrics {
  max-width: 1518px;
  margin: 36px auto 0;
  padding: 24px 80px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 34px;
  border-radius: 14px 14px 0 0;
  background:
    radial-gradient(
      circle at 50% -30%,
      rgba(255, 255, 255, 0.16),
      transparent 42%
    ),
    linear-gradient(135deg, #10133d 0%, #3321c7 62%, #4b35e6 100%);
  color: #fff;
  overflow: hidden;
}

.tw-metrics article {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 18px;
}

.tw-metrics span {
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.11);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #c8c4ff;
  font-size: 1.4rem;
}

.tw-metrics strong {
  display: block;
  font-size: 1.58rem;
  line-height: 1;
  letter-spacing: -0.045em;
}

.tw-metrics p {
  margin: 5px 0 0;
  color: rgba(255, 255, 255, 0.86);
  font-weight: 650;
}

@media (max-width: 1350px) {
  .tw-page {
    padding: 18px;
  }

  .tw-nav {
    display: none;
  }

  .tw-hero-content {
    width: 64%;
    padding-left: 44px;
  }

  .tw-people,
  .tw-orbit {
    display: none;
  }

  .tw-stat-card--top {
    right: 34px;
  }

  .tw-search,
  .tw-features,
  .tw-metrics {
    grid-template-columns: 1fr 1fr;
  }

  .tw-category-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 760px) {
  .tw-page {
    padding: 12px;
  }

  .tw-navbar {
    height: auto;
    align-items: flex-start;
  }

  .tw-brand {
    min-width: 0;
  }

  .tw-logo {
    font-size: 2rem;
  }

  .tw-work {
    font-size: 1.1rem;
  }

  .tw-actions {
    min-width: 0;
    gap: 8px;
  }

  .tw-actions .tw-btn {
    padding: 11px 12px;
    min-width: 0;
    font-size: 0.85rem;
  }

  .tw-hero {
    min-height: auto;
  }

  .tw-hero::before {
    background: linear-gradient(
      180deg,
      rgba(4, 8, 18, 0.97),
      rgba(4, 8, 18, 0.78)
    );
  }

  .tw-hero-visual img {
    width: 100%;
    opacity: 0.42;
  }

  .tw-hero-content {
    width: auto;
    padding: 44px 24px 190px;
  }

  .tw-hero-content h1 {
    font-size: 3.05rem;
  }

  .tw-hero-content p {
    font-size: 1rem;
  }

  .tw-buttons {
    flex-direction: column;
    align-items: stretch;
  }

  .tw-btn--hero,
  .tw-btn--outline {
    width: 100%;
    min-width: 0;
  }

  .tw-stat-card--top {
    left: 20px;
    right: auto;
    top: auto;
    bottom: 84px;
  }

  .tw-stat-card--right {
    display: none;
  }

  .tw-search,
  .tw-features,
  .tw-category-grid,
  .tw-metrics {
    grid-template-columns: 1fr;
  }

  .tw-search {
    margin-top: 14px;
  }

  .tw-feature {
    border-right: 0;
    border-bottom: 1px solid #dfe4ee;
    padding: 16px 8px;
  }

  .tw-feature:last-child {
    border-bottom: 0;
  }

  .tw-metrics {
    padding: 24px;
  }
}
/* TM_WORK_LANDING_TOPBAR_CLEANUP_V2 */
.tw-actions {
  min-width: auto;
  justify-content: flex-end;
}

.tw-userchip {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: 1px solid #dfe4ee;
  background: #fff;
  color: #070b19;
  border-radius: 14px;
  padding: 6px 12px 6px 7px;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.05);
}

.tw-userchip__avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #685cff, #0ea5e9);
  color: #fff;
  font-weight: 950;
  font-size: 0.82rem;
  flex: 0 0 auto;
}

.tw-userchip__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.tw-userchip__meta {
  display: grid;
  min-width: 0;
}

.tw-userchip__meta strong {
  max-width: 138px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.88rem;
  line-height: 1.05;
}

.tw-actions .tw-btn--danger {
  min-width: 86px;
  padding: 13px 16px;
}
/* /TM_WORK_LANDING_TOPBAR_CLEANUP_V2 */

/* TM_WORK_LANDING_MOBILE_TOPBAR_FIX_V1 */
@media (max-width: 760px) {
  .tw-navbar {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 10px;
    align-items: center;
    margin: 0 auto 12px;
  }

  .tw-brand {
    gap: 10px;
    min-width: 0;
  }

  .tw-actions {
    min-width: 0;
    gap: 6px;
    justify-content: flex-end;
    flex-wrap: nowrap;
  }

  .tw-actions :deep(.wnb-trigger) {
    width: 38px;
    height: 38px;
  }

  .tw-userchip {
    min-height: 38px;
    max-width: 92px;
    padding: 4px 7px 4px 4px;
    gap: 6px;
    border-radius: 12px;
  }

  .tw-userchip__avatar {
    width: 30px;
    height: 30px;
    font-size: 0.72rem;
  }

  .tw-userchip__meta strong {
    max-width: 44px;
    font-size: 0.78rem;
  }

  .tw-actions .tw-btn--danger {
    min-width: 0;
    min-height: 38px;
    padding: 9px 10px;
    border-radius: 12px;
    font-size: 0.78rem;
  }

  .tw-hero {
    border-radius: 18px;
  }

  .tw-hero-content {
    padding: 34px 18px 148px;
  }

  .tw-hero-content h1 {
    font-size: 2.55rem;
    letter-spacing: -0.065em;
  }

  .tw-stat-card--top {
    left: 18px;
    right: 18px;
    bottom: 64px;
    min-width: 0;
    max-width: 230px;
    opacity: 0.72;
    transform: scale(0.86);
    transform-origin: left bottom;
  }

  .tw-search {
    padding: 16px;
    margin-top: 12px;
  }
}
/* /TM_WORK_LANDING_MOBILE_TOPBAR_FIX_V1 */
</style>
