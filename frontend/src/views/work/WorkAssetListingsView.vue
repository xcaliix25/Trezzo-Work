<template>
  <section class="wal-page">
    <div class="wal-shell">
      <header class="wal-hero">
        <div class="wal-hero__nav">
          <button type="button" class="wal-btn wal-btn--ghost" @click="goBackSafe">
            ← Zpět
          </button>
          <button type="button" class="wal-btn wal-btn--ghost" @click="goToWorkHub">
            💼 Práce
          </button>
          <button type="button" class="wal-btn wal-btn--primary" @click="goToCreateAsset">
            ＋ Prodat asset
          </button>
        </div>

        <div class="wal-hero__grid">
          <div>
            <p class="wal-eyebrow">Trezzo Work · digitální aktiva</p>
            <h1>Hotové weby, e-shopy a digitální projekty k prodeji</h1>
            <p>
              Samostatný marketplace pro prodej hotových online projektů. Nejde o pracovní
              nabídky ani CV — každý asset má vlastní kartu, detail a kontakt přes Trezzo.
            </p>
          </div>

          <aside class="wal-statCard">
            <span>Aktivní assety</span>
            <strong>{{ items.length }}</strong>
            <small>web · e-shop · SaaS · funnel</small>
          </aside>
        </div>
      </header>

      <section class="wal-panel">
        <div class="wal-panel__head">
          <div>
            <p class="wal-eyebrow">Filtry</p>
            <h2>Najít vhodný projekt</h2>
          </div>
          <button type="button" class="wal-linkBtn" @click="loadAssets">
            ↻ Obnovit
          </button>
        </div>

        <div class="wal-filters">
          <label>
            <span>Hledat</span>
            <input v-model.trim="search" type="search" placeholder="web, e-shop, Vue, Shopify…" />
          </label>

          <label>
            <span>Typ</span>
            <select v-model="assetType">
              <option value="all">Vše</option>
              <option value="website">Web</option>
              <option value="eshop">E-shop</option>
              <option value="landing_page">Landing page</option>
              <option value="funnel">Funnel</option>
              <option value="saas">SaaS</option>
              <option value="automation">Automatizace</option>
              <option value="template">Šablona</option>
              <option value="other">Ostatní</option>
            </select>
          </label>
        </div>
      </section>

      <section class="wal-panel">
        <div class="wal-panel__head">
          <div>
            <p class="wal-eyebrow">Nabídky</p>
            <h2>Prodávané digitální assety</h2>
          </div>
        </div>

        <div v-if="loading" class="wal-empty">
          Načítám assety…
        </div>

        <div v-else-if="error" class="wal-empty wal-empty--error">
          {{ error }}
        </div>

        <div v-else-if="!filteredItems.length" class="wal-empty">
          Zatím tu nejsou žádné aktivní assety.
        </div>

        <div v-else class="wal-grid">
          <article
            v-for="item in filteredItems"
            :key="item.id"
            class="wal-card"
            @click="openAsset(item)"
          >
            <div class="wal-card__cover">
              <img v-if="item.coverUrl" :src="item.coverUrl" :alt="item.title" />
              <span v-else>{{ item.logo }}</span>
            </div>

            <div class="wal-card__body">
              <div class="wal-card__top">
                <span>{{ item.assetTypeLabel }}</span>
                <strong>{{ item.priceLabel }}</strong>
              </div>

              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>

              <div class="wal-card__meta">
                <span>{{ item.statusLabel }}</span>
                <span>{{ item.stackLabel }}</span>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const loading = ref(false);
const error = ref("");
const items = ref([]);
const search = ref("");
const assetType = ref("all");

function labelAssetType(value = "") {
  const key = String(value || "").trim();
  if (key === "website") return "Web";
  if (key === "eshop") return "E-shop";
  if (key === "landing_page") return "Landing page";
  if (key === "funnel") return "Funnel";
  if (key === "saas") return "SaaS";
  if (key === "automation") return "Automatizace";
  if (key === "template") return "Šablona";
  return "Digitální asset";
}

function labelProjectStatus(value = "") {
  const key = String(value || "").trim();
  if (key === "ready") return "Hotovo k předání";
  if (key === "active") return "Aktivní projekt";
  if (key === "in_progress") return "Rozpracováno";
  if (key === "needs_finish") return "Vyžaduje dokončení";
  return "Stav neuveden";
}

function normalizeAsset(raw = {}) {
  const title = String(raw.title || "Digitální asset").trim();
  const description = String(raw.description || "Popis zatím není doplněn.").trim();

  return {
    id: String(raw._id || raw.id || "").trim(),
    title,
    description,
    assetType: String(raw.assetType || "other").trim(),
    assetTypeLabel: labelAssetType(raw.assetType),
    statusLabel: labelProjectStatus(raw.projectStatus),
    stackLabel: String(raw.stack || "Stack neuveden").trim(),
    priceLabel: String(raw.priceText || "Cena dohodou").trim(),
    coverUrl: String(raw.coverUrl || "").trim(),
    logo: title.slice(0, 1).toUpperCase() || "T",
    raw,
  };
}

async function loadAssets() {
  loading.value = true;
  error.value = "";

  try {
    const res = await fetch("/api/work/assets", {
      method: "GET",
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(String(data?.message || "Assety se nepodařilo načíst."));
    }

    items.value = Array.isArray(data?.items)
      ? data.items.map((item) => normalizeAsset(item))
      : [];
  } catch (err) {
    error.value = String(err?.message || "Assety se nepodařilo načíst.");
    items.value = [];
  } finally {
    loading.value = false;
  }
}

const filteredItems = computed(() => {
  const q = String(search.value || "").trim().toLowerCase();
  const type = String(assetType.value || "all").trim();

  return items.value.filter((item) => {
    if (type !== "all" && item.assetType !== type) return false;

    if (!q) return true;

    return [
      item.title,
      item.description,
      item.assetTypeLabel,
      item.stackLabel,
      item.priceLabel,
      item.statusLabel,
    ]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
});

function goBackSafe() {
  try {
    if (window.history.length > 1) {
      router.back();
      return;
    }
  } catch (_) {}
  goToWorkHub();
}

function goToWorkHub() {
  router.push("/prace").catch(() => {});
}

/* TM_WORK_ASSET_LISTINGS_CREATE_GUARD_V1 */
function hasAuthHint() {
  try {
    const appUser = window.__TREZZO_APP__?.currentUser || window.__TREZZO_APP__?.auth?.currentUser || null;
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
  router.push({
    path: "/login",
    query: {
      redirect: path,
      ...query,
    },
  }).catch(() => {});
}
/* /TM_WORK_ASSET_LISTINGS_CREATE_GUARD_V1 */

function goToCreateAsset() {
  if (!hasAuthHint()) {
    goLoginFor("/prace/asset", { action: "create-work-asset" });
    return;
  }

  router.push("/prace/asset").catch(() => {});
}

function openAsset(item = {}) {
  const id = String(item.id || item.raw?._id || "").trim();
  if (!id) return;

  router.push({ path: `/prace/assets/${encodeURIComponent(id)}` }).catch(() => {});
}

onMounted(loadAssets);
</script>

<style scoped>
.wal-page {
  min-height: 100%;
  padding: 24px;
  color: #edf3ff;
  background:
    radial-gradient(circle at 12% -8%, rgba(59, 130, 246, 0.2), transparent 34%),
    radial-gradient(circle at 88% 0%, rgba(168, 85, 247, 0.18), transparent 30%),
    linear-gradient(135deg, #07111f 0%, #0b1020 52%, #120b24 100%);
}

.wal-shell {
  max-width: 1420px;
  margin: 0 auto;
  display: grid;
  gap: 22px;
}

.wal-hero,
.wal-panel,
.wal-card {
  border: 1px solid rgba(148, 163, 184, 0.16);
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.84), rgba(15, 23, 42, 0.58)),
    rgba(2, 6, 23, 0.74);
  border-radius: 30px;
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.28);
}

.wal-hero {
  padding: 30px;
}

.wal-hero__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 26px;
}

.wal-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  gap: 22px;
  align-items: end;
}

.wal-eyebrow {
  margin: 0 0 10px;
  color: #93c5fd;
  font-size: 12px;
  font-weight: 950;
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

.wal-hero h1 {
  margin: 0;
  max-width: 860px;
  color: #ffffff;
  font-size: clamp(34px, 6vw, 74px);
  line-height: 0.95;
  letter-spacing: -0.06em;
}

.wal-hero p {
  max-width: 780px;
  color: #a9b8d6;
  font-size: 17px;
  line-height: 1.7;
}

.wal-statCard {
  display: grid;
  gap: 8px;
  padding: 22px;
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.07);
}

.wal-statCard span,
.wal-statCard small {
  color: #a9b8d6;
  font-weight: 800;
}

.wal-statCard strong {
  color: #ffffff;
  font-size: 46px;
  line-height: 1;
}

.wal-panel {
  padding: 24px;
}

.wal-panel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
}

.wal-panel__head h2 {
  margin: 0;
  color: #ffffff;
  font-size: 28px;
}

.wal-filters {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 14px;
}

.wal-filters label {
  display: grid;
  gap: 8px;
}

.wal-filters span {
  color: #bfdbfe;
  font-size: 12px;
  font-weight: 900;
}

.wal-filters input,
.wal-filters select {
  min-height: 48px;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 16px;
  padding: 0 14px;
  background: rgba(15, 23, 42, 0.78);
  color: #ffffff;
  outline: none;
}

.wal-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.wal-card {
  overflow: hidden;
  cursor: pointer;
  transition:
    transform 0.18s ease,
    border-color 0.18s ease,
    background 0.18s ease;
}

.wal-card:hover {
  transform: translateY(-3px);
  border-color: rgba(96, 165, 250, 0.42);
  background: rgba(15, 23, 42, 0.92);
}

.wal-card__cover {
  height: 170px;
  display: grid;
  place-items: center;
  background:
    radial-gradient(circle at 20% 20%, rgba(96, 165, 250, 0.36), transparent 30%),
    linear-gradient(135deg, rgba(37, 99, 235, 0.26), rgba(124, 58, 237, 0.26));
}

.wal-card__cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wal-card__cover span {
  width: 74px;
  height: 74px;
  display: grid;
  place-items: center;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 34px;
  font-weight: 950;
}

.wal-card__body {
  padding: 18px;
}

.wal-card__top,
.wal-card__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
  color: #bfdbfe;
  font-size: 12px;
  font-weight: 900;
}

.wal-card h3 {
  margin: 12px 0 8px;
  color: #ffffff;
  font-size: 21px;
}

.wal-card p {
  min-height: 76px;
  margin: 0 0 14px;
  color: #a9b8d6;
  line-height: 1.55;
}

.wal-btn,
.wal-linkBtn {
  appearance: none;
  min-height: 44px;
  border-radius: 999px;
  border: 1px solid rgba(126, 147, 255, 0.22);
  padding: 0 18px;
  color: #edf3ff;
  cursor: pointer;
  font-weight: 900;
}

.wal-btn--ghost,
.wal-linkBtn {
  background: rgba(255, 255, 255, 0.07);
}

.wal-btn--primary {
  border-color: rgba(96, 165, 250, 0.44);
  background: linear-gradient(135deg, #2563eb, #7c3aed);
}

.wal-empty {
  padding: 36px;
  text-align: center;
  color: #a9b8d6;
  font-weight: 850;
}

.wal-empty--error {
  color: #fecaca;
}

@media (max-width: 1100px) {
  .wal-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .wal-hero__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .wal-page {
    padding: 14px;
  }

  .wal-grid,
  .wal-filters {
    grid-template-columns: 1fr;
  }

  .wal-hero,
  .wal-panel {
    border-radius: 24px;
    padding: 18px;
  }
}
</style>
