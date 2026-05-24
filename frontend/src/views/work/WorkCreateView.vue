<template>
  <section class="wc-page">
    <div class="wc-shell">
      <header class="wc-hero">
        <div class="wc-hero__nav">
          <button type="button" class="wc-navBtn" @click="goBackSafe()">← Zpět</button>
          <button type="button" class="wc-navBtn" @click="goToSocialHome()">🏠 Domů</button>
        </div>
        <div class="wc-hero__eyebrow">💼 WORK CREATE</div>
        <h1>Vytvořit pracovní záznam</h1>
        <p>
          Vyber typ záznamu a pokračuj do správného publikačního flow.
          Tohle je základ budoucího pracovního marketplace modulu pro práci,
          freelance, služby i hotové weby a e-shopy.
        </p>
      </header>

      <section class="wc-panel">
        <div class="wc-panel__head">
          <h2>Co chceš vytvořit?</h2>
          <p>Zvol jeden z typů a systém připraví správný formulář.</p>
        </div>

        <div class="wc-typeGrid">
          <button
            v-for="item in createTypes"
            :key="item.id"
            type="button"
            class="wc-typeCard"
            :class="{ 'is-active': selectedType === item.id }"
            @click="selectType(item.id)"
          >
            <div class="wc-typeCard__icon">{{ item.icon }}</div>
            <div class="wc-typeCard__body">
              <strong>{{ item.title }}</strong>
              <small>{{ item.subtitle }}</small>
            </div>
          </button>
        </div>
      </section>

      <section class="wc-panel">
        <div class="wc-panel__head">
          <h2>Vybraný typ</h2>
        </div>

        <div class="wc-preview">
          <div class="wc-preview__badge">{{ activeType.label }}</div>
          <h3>{{ activeType.title }}</h3>
          <p>{{ activeType.description }}</p>

          <ul class="wc-points">
            <li v-for="point in activeType.points" :key="point">
              {{ point }}
            </li>
          </ul>

          <div class="wc-actions">
            <button type="button" class="wc-btn wc-btn--ghost" @click="saveWorkDraft">
              Uložit jako draft
            </button>
            <button type="button" class="wc-btn wc-btn--primary" @click="continueWorkFlow">
              Pokračovat
            </button>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const createTypes = [
  {
    id: "job-offer",
    icon: "💼",
    label: "Nabídka práce",
    title: "Firma nebo zadavatel hledá zaměstnance",
    subtitle: "HPP, part-time, hybrid, remote, kontrakt",
    description:
      "Klasická pracovní nabídka pro zaměstnance nebo dlouhodobou spolupráci.",
    points: [
      "Pozice, seniorita, lokalita, mzda",
      "Česko i zahraničí",
      "Remote / onsite / hybrid",
    ],
  },
  {
    id: "job-demand",
    icon: "🔎",
    label: "Poptávka práce",
    title: "💼 Hledám práci nebo novou příležitost",
    subtitle: "Profil kandidáta a jeho preference",
    description:
      "Záznam pro uživatele, který hledá zaměstnání, změnu role nebo kariérní posun.",
    points: [
      "Praxe, dovednosti, preference",
      "Lokalita a dostupnost",
      "Možnost zahraničí",
    ],
  },
  {
    id: "freelance-offer",
    icon: "🧩",
    label: "Freelance nabídka",
    title: "Freelancer nabízí svoje služby",
    subtitle: "Vývoj, design, marketing, obsah, audio, video",
    description:
      "Profil freelancera nebo nabídka konkrétní služby pro klienty a firmy.",
    points: [
      "Služby a specializace",
      "Hodinovka / fix / retainer",
      "Portfolio a forma spolupráce",
    ],
  },
  {
    id: "freelance-demand",
    icon: "📁",
    label: "Freelance poptávka",
    title: "Klient hledá freelancera",
    subtitle: "Zakázky, scope, deadline, rozpočet",
    description:
      "Zadání pro externistu, specialistu nebo menší tým na konkrétní projekt.",
    points: [
      "Brief a scope projektu",
      "Rozpočet a deadline",
      "Požadované skills",
    ],
  },
  {
    id: "service-offer",
    icon: "🌐",
    label: "Nabídka služby",
    title: "Nabízím vytvoření webu, e-shopu nebo řešení",
    subtitle: "Weby, landing pages, funnely, automatizace",
    description:
      "Nabídka hotové služby nebo realizace digitálního řešení pro klienta.",
    points: [
      "Web / e-shop / funnel / automatizace",
      "Fixní cena nebo od ceny",
      "Vhodné pro expanzi i do zahraničí",
    ],
  },
  {
    id: "asset-offer",
    icon: "🚀",
    label: "Prodej aktiva",
    title: "Prodávám hotový web, e-shop nebo digitální asset",
    subtitle: "Hotové projekty a převod řešení",
    description:
      "Prodej hotového digitálního aktiva, například e-shopu, webu nebo rozpracovaného projektu.",
    points: [
      "Hotové řešení k převodu",
      "Cena, stack, preview, rozsah",
      "Vhodné pro marketplace vrstvu",
    ],
  },
];

const route = useRoute();
const router = useRouter();

const VALID_CREATE_TYPES = new Set(createTypes.map((item) => String(item.id || "").trim()));

function normalizeCreateType(raw = "") {
  const key = String(raw || "").trim();
  return VALID_CREATE_TYPES.has(key) ? key : "job-offer";
}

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

/* TM_WORK_CREATE_PUBLIC_ACTION_GUARD_V2 */
function hasAuthHint() {
  try {
    const appUser =
      window.__TREZZO_APP__?.currentUser ||
      window.__TREZZO_APP__?.auth?.currentUser ||
      null;
    if (appUser && typeof appUser === "object") return true;

    return !!(
      window.localStorage.getItem("trezzo_token") ||
      window.localStorage.getItem("tm_token") ||
      window.localStorage.getItem("trezzo_user") ||
      window.localStorage.getItem("tm_user")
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
/* /TM_WORK_CREATE_PUBLIC_ACTION_GUARD_V2 */

function targetForType(type = "job-offer") {
  const key = normalizeCreateType(type);

  if (key === "job-demand") {
    return { path: "/prace/cv", query: { from: "work-create", type: key } };
  }

  if (key === "job-offer") {
    return { path: "/prace/nabidky", query: { create: "1", type: key } };
  }

  if (key === "freelance-offer") {
    return { path: "/prace/asset", query: { from: "work-create", type: key } };
  }

  if (key === "asset-offer") {
    return { path: "/prace/asset", query: { from: "work-create", type: key } };
  }

  return { path: "/prace/nabidky", query: { create: "1", type: key } };
}

async function saveWorkDraft() {
  const type = activeType.value || createTypes[0];

  if (!hasAuthHint()) {
    goLoginFor(route.fullPath || "/prace/vytvorit", {
      action: "save-work-draft",
      type: selectedType.value,
    });
    return;
  }

  try {
    const res = await fetch("/api/work/personal-documents", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        type: "work_create_draft",
        title: `Pracovní draft – ${type.label || type.title || selectedType.value}`,
        format: "json",
        description: type.description || "",
        content: {
          selectedType: selectedType.value,
          label: type.label || "",
          title: type.title || "",
          subtitle: type.subtitle || "",
          description: type.description || "",
          points: Array.isArray(type.points) ? type.points : [],
        },
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(data?.error?.message || data?.message || `HTTP ${res.status}`);
    }

    alert("Draft uložen do osobní složky ✅");
  } catch (e) {
    console.error("Work draft save error", e);
    alert(String(e?.message || "Draft se nepodařilo uložit."));
  }
}

function continueWorkFlow() {
  const target = targetForType(selectedType.value);

  if (!hasAuthHint()) {
    goLoginFor(target.path || "/prace/vytvorit", {
      ...(target.query || {}),
      action: "continue-work-create",
      type: selectedType.value,
    });
    return;
  }

  router.push(target).catch(() => {});
}

const selectedType = ref(normalizeCreateType(route.query.type));

const activeType = computed(() => {
  return (
    createTypes.find((item) => item.id === selectedType.value) || createTypes[0]
  );
});

function selectType(type = "job-offer") {
  const nextType = normalizeCreateType(type);
  if (selectedType.value !== nextType) {
    selectedType.value = nextType;
  }
  router
    .replace({
      path: "/prace/vytvorit",
      query: { ...route.query, type: nextType },
    })
    .catch(() => {});
}

watch(
  () => route.query.type,
  (next) => {
    const normalized = normalizeCreateType(next);
    if (selectedType.value !== normalized) {
      selectedType.value = normalized;
    }
  },
  { immediate: true },
);
</script>

<style scoped>
.wc-page {
  min-height: 100%;
  padding: 24px;
  color: #eef4ff;
  background:
    radial-gradient(circle at 0% 0%, rgba(91, 79, 255, 0.18), transparent 24%),
    radial-gradient(circle at 100% 0%, rgba(150, 64, 255, 0.14), transparent 22%),
    linear-gradient(180deg, #030817 0%, #040b1b 48%, #050c1d 100%);
}

.wc-shell {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  gap: 22px;
}

.wc-hero,
.wc-panel {
  border-radius: 28px;
  border: 1px solid rgba(105, 121, 255, 0.18);
  background:
    linear-gradient(180deg, rgba(8, 16, 40, 0.96), rgba(5, 11, 29, 0.96)),
    linear-gradient(135deg, rgba(107, 92, 255, 0.06), rgba(0, 132, 255, 0.03));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 20px 50px rgba(0, 0, 0, 0.28);
}

.wc-hero {
  padding: 32px;
}

.wc-hero__nav {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 18px;
}

.wc-navBtn {
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.08);
  color: #eef4ff;
  border-radius: 999px;
  padding: 10px 14px;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.16);
}

.wc-navBtn:hover {
  background: rgba(255, 255, 255, 0.14);
}

.wc-hero__eyebrow {
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #b9c6ea;
  margin-bottom: 10px;
}

.wc-hero h1 {
  margin: 0 0 12px;
  font-size: 36px;
  line-height: 1.1;
  color: #fff;
}

.wc-hero p,
.wc-panel__head p,
.wc-preview p,
.wc-typeCard small,
.wc-points li {
  color: #97abd6;
}

.wc-panel {
  padding: 26px;
}

.wc-panel__head h2 {
  margin: 0 0 8px;
  font-size: 24px;
  color: #fff;
}

.wc-panel__head p {
  margin: 0;
}

.wc-typeGrid {
  margin-top: 20px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.wc-typeCard {
  appearance: none;
  width: 100%;
  min-height: 110px;
  border-radius: 22px;
  border: 1px solid rgba(110, 126, 255, 0.14);
  background: linear-gradient(
    180deg,
    rgba(13, 22, 50, 0.96),
    rgba(8, 14, 34, 0.96)
  );
  padding: 18px;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  text-align: left;
  color: #eef4ff;
  cursor: pointer;
  transition:
    transform 160ms ease,
    border-color 160ms ease,
    box-shadow 160ms ease;
}

.wc-typeCard:hover {
  transform: translateY(-1px);
  border-color: rgba(129, 112, 255, 0.24);
  box-shadow: 0 16px 34px rgba(0, 0, 0, 0.22);
}

.wc-typeCard.is-active {
  border-color: rgba(118, 102, 255, 0.34);
  background:
    linear-gradient(180deg, rgba(32, 26, 102, 0.94), rgba(16, 22, 70, 0.96)),
    linear-gradient(135deg, rgba(123, 92, 255, 0.18), rgba(61, 121, 255, 0.1));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.05),
    0 18px 40px rgba(57, 46, 162, 0.22);
}

.wc-typeCard__icon {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  font-size: 22px;
  background: rgba(108, 91, 255, 0.18);
  flex: 0 0 auto;
}

.wc-typeCard__body {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.wc-typeCard__body strong {
  font-size: 16px;
  color: #fff;
}

.wc-preview {
  margin-top: 20px;
  border-radius: 24px;
  border: 1px solid rgba(108, 122, 255, 0.16);
  background: rgba(10, 18, 43, 0.62);
  padding: 24px;
}

.wc-preview__badge {
  display: inline-flex;
  align-items: center;
  min-height: 38px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid rgba(108, 122, 255, 0.2);
  background: rgba(18, 27, 62, 0.9);
  color: #dce6ff;
  font-size: 14px;
  font-weight: 800;
}

.wc-preview h3 {
  margin: 16px 0 10px;
  font-size: 26px;
  color: #fff;
}

.wc-points {
  margin: 18px 0 0;
  padding-left: 18px;
}

.wc-points li + li {
  margin-top: 8px;
}

.wc-actions {
  margin-top: 24px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.wc-btn {
  appearance: none;
  min-height: 52px;
  padding: 0 20px;
  border-radius: 18px;
  border: 1px solid rgba(102, 121, 255, 0.18);
  font-weight: 800;
  font-size: 16px;
  cursor: pointer;
}

.wc-btn--ghost {
  background: linear-gradient(
    180deg,
    rgba(11, 19, 44, 0.96),
    rgba(7, 13, 32, 0.96)
  );
  color: #e4ecff;
}

.wc-btn--primary {
  background: linear-gradient(135deg, #5430ff, #7f35ff);
  color: #ffffff;
  box-shadow: 0 18px 34px rgba(90, 48, 255, 0.28);
}

@media (max-width: 1024px) {
  .wc-typeGrid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .wc-page {
    padding: 16px;
  }

  .wc-hero,
  .wc-panel {
    padding: 20px;
    border-radius: 22px;
  }

  .wc-hero h1 {
    font-size: 28px;
  }

  .wc-typeGrid {
    grid-template-columns: 1fr;
  }

  .wc-actions {
    flex-direction: column;
  }

  .wc-btn {
    width: 100%;
  }
}
</style>
