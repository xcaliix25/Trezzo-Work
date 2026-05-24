<template>
  <section class="wad-page">
    <div class="wad-shell">
      <header class="wad-hero">
        <div class="wad-hero__nav">
          <button type="button" class="wad-btn wad-btn--ghost" @click="goBackSafe">
            ← Zpět
          </button>
          <button type="button" class="wad-btn wad-btn--ghost" @click="goToAssets">
            🧩 Assety
          </button>
          <button type="button" class="wad-btn wad-btn--ghost" @click="goToWorkHub">
            💼 Práce
          </button>
        </div>

        <div class="wad-hero__grid">
          <div>
            <p class="wad-eyebrow">Trezzo Work · detail digitálního aktiva</p>
            <h1>{{ titleLabel }}</h1>
            <p>
              Reálná prodejní karta hotového webu, e-shopu, SaaS projektu nebo jiného
              digitálního aktiva. Kupující vidí cenu, stack, preview a rozsah převodu.
            </p>
          </div>

          <aside class="wad-priceCard">
            <span>{{ assetTypeLabel }}</span>
            <strong>{{ priceLabel }}</strong>
            <small>{{ statusLabel }}</small>
          </aside>
        </div>
      </header>

      <section v-if="loading" class="wad-panel wad-empty">
        Načítám detail assetu…
      </section>

      <section v-else-if="error" class="wad-panel wad-empty wad-empty--error">
        {{ error }}
      </section>

      <template v-else>
        <section class="wad-grid">
          <article class="wad-panel wad-main">
            <div class="wad-cover">
              <img v-if="coverUrl" :src="coverUrl" :alt="titleLabel" />
              <span v-else>{{ logo }}</span>
            </div>

            <div class="wad-section">
              <h2>Popis nabídky</h2>
              <p class="wad-text">{{ descriptionLabel }}</p>
            </div>

            <div class="wad-section">
              <h2>Parametry assetu</h2>
              <div class="wad-facts">
                <article>
                  <span>Typ</span>
                  <strong>{{ assetTypeLabel }}</strong>
                </article>
                <article>
                  <span>Stav</span>
                  <strong>{{ statusLabel }}</strong>
                </article>
                <article>
                  <span>Cena</span>
                  <strong>{{ priceLabel }}</strong>
                </article>
                <article>
                  <span>Publikováno</span>
                  <strong>{{ createdLabel }}</strong>
                </article>
              </div>
            </div>

            <div class="wad-section">
              <h2>Technologie / stack</h2>
              <p class="wad-text">{{ stackLabel }}</p>
            </div>

            <div class="wad-section">
              <h2>Co je součástí převodu</h2>
              <p class="wad-text">{{ includesLabel }}</p>
            </div>
          </article>

          <aside class="wad-panel wad-side">
            <p class="wad-eyebrow">Kontakt</p>
            <h2>Domluvit převod</h2>
            <p>
              Prodej digitálního aktiva se řeší dohodou mezi prodávajícím a kupujícím.
              Trezzo drží kartu, detail a kontakt přes Messenger.
            </p>

            <div class="wad-actions">
              <a
                v-if="previewUrl"
                class="wad-btn wad-btn--primary"
                :href="previewUrl"
                target="_blank"
                rel="noopener noreferrer"
              >
                Otevřít preview
              </a>
              <button type="button" class="wad-btn wad-btn--ghost" :disabled="contactBusy" @click="openWorkAssetChat">
                {{ contactBusy ? "Otevírám Messenger…" : "Kontakt přes Messenger" }}
              </button>
              <button type="button" class="wad-btn wad-btn--ghost" @click="goToAssets">
                Zpět na assety
              </button>
            </div>

              <p v-if="contactError" class="wad-contactError">{{ contactError }}</p>
          </aside>
        </section>
      </template>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const error = ref("");
const asset = ref(null);
const contactBusy = ref(false);
const contactError = ref("");

const assetId = computed(() => String(route.params.id || "").trim());

const titleLabel = computed(() => String(asset.value?.title || "Detail digitálního aktiva").trim());
const descriptionLabel = computed(() =>
  String(asset.value?.description || "Popis nabídky zatím není doplněn.").trim(),
);
const priceLabel = computed(() => String(asset.value?.priceText || "Cena dohodou").trim());
const stackLabel = computed(() => String(asset.value?.stack || "Stack neuveden").trim());
const includesLabel = computed(() => String(asset.value?.includes || "Rozsah převodu neuveden.").trim());
const coverUrl = computed(() => String(asset.value?.coverUrl || "").trim());
const previewUrl = computed(() => String(asset.value?.previewUrl || "").trim());
const logo = computed(() => titleLabel.value.slice(0, 1).toUpperCase() || "T");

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

const assetTypeLabel = computed(() => labelAssetType(asset.value?.assetType));
const statusLabel = computed(() => labelProjectStatus(asset.value?.projectStatus));

const createdLabel = computed(() => {
  const value = asset.value?.createdAt || asset.value?.updatedAt || "";
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "nově";
  return date.toLocaleDateString("cs-CZ", { day: "2-digit", month: "2-digit", year: "numeric" });
});

async function loadAssetDetail() {
  if (!assetId.value) {
    error.value = "Chybí ID assetu.";
    return;
  }

  loading.value = true;
  error.value = "";

  try {
    const res = await fetch(`/api/work/assets/${encodeURIComponent(assetId.value)}`, {
      method: "GET",
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(String(data?.message || "Asset se nepodařilo načíst."));
    }

    asset.value = data?.item || null;
  } catch (err) {
    error.value = String(err?.message || "Asset se nepodařilo načíst.");
    asset.value = null;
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
  goToAssets();
}

function goToAssets() {
  router.push("/prace/assets").catch(() => {});
}

function getOwnerId() {
  return String(
    asset.value?.ownerUserId?._id ||
      asset.value?.ownerUserId?.id ||
      asset.value?.ownerUserId ||
      asset.value?.userId ||
      asset.value?.creatorId ||
      ""
  ).trim();
}

function getAssetId() {
  return String(asset.value?._id || asset.value?.id || route.params?.id || "").trim();
}

/* TM_WORK_ASSET_PUBLIC_CONTACT_GUARD_V2 */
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
/* /TM_WORK_ASSET_PUBLIC_CONTACT_GUARD_V2 */

async function openWorkAssetChat() {
  if (contactBusy.value) return;

  if (!hasAuthHint()) {
    goLoginFor(route.fullPath || "/prace/assets", {
      action: "contact-work-asset",
      assetId: assetId.value,
    });
    return;
  }

  const recipientId = getOwnerId();
  const assetId = getAssetId();

  if (!recipientId) {
    contactError.value = "U assetu chybí ID prodávajícího.";
    return;
  }

  contactBusy.value = true;
  contactError.value = "";

  try {
    const res = await fetch("/api/chat/conversations/open", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        recipientId,
        context: {
          source: "work",
          module: "work",
          type: "work_asset",
          assetId,
          assetTitle: titleLabel.value,
          createdFrom: "WorkAssetDetailView",
        },
        meta: {
          source: "work",
          module: "work",
          assetId,
          assetTitle: titleLabel.value,
        },
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(String(data?.message || data?.error?.message || data?.error || "Messenger se nepodařilo otevřít."));
    }

    const created = data?.conversation || data?.thread || data?.item || data?.data || data;
    const cid = String(created?._id || created?.id || created?.conversationId || "").trim();

    router.push({
      path: "/prace/zpravy",
      query: {
        folder: "work",
        ...(cid ? { cid } : {}),
      },
    }).catch(() => {});
  } catch (err) {
    contactError.value = String(err?.message || "Messenger se nepodařilo otevřít.");
  } finally {
    contactBusy.value = false;
  }
}

function goToWorkHub() {
  router.push("/prace").catch(() => {});
}

function goToMessenger() {
  router.push({ path: "/prace/zpravy", query: { from: "work-asset", assetId: assetId.value } }).catch(() => {});
}

onMounted(loadAssetDetail);
</script>

<style scoped>
.wad-page {
  min-height: 100%;
  padding: 24px;
  color: #edf3ff;
  background:
    radial-gradient(circle at 12% -8%, rgba(59, 130, 246, 0.22), transparent 34%),
    radial-gradient(circle at 88% 0%, rgba(168, 85, 247, 0.18), transparent 30%),
    linear-gradient(135deg, #07111f 0%, #0b1020 52%, #120b24 100%);
}

.wad-shell {
  max-width: 1420px;
  margin: 0 auto;
  display: grid;
  gap: 22px;
}

.wad-hero,
.wad-panel {
  border: 1px solid rgba(148, 163, 184, 0.16);
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.84), rgba(15, 23, 42, 0.58)),
    rgba(2, 6, 23, 0.74);
  border-radius: 30px;
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.28);
}

.wad-hero {
  padding: 30px;
}

.wad-hero__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 26px;
}

.wad-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 22px;
  align-items: end;
}

.wad-eyebrow {
  margin: 0 0 10px;
  color: #93c5fd;
  font-size: 12px;
  font-weight: 950;
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

.wad-hero h1 {
  margin: 0;
  max-width: 880px;
  color: #ffffff;
  font-size: clamp(34px, 6vw, 74px);
  line-height: 0.95;
  letter-spacing: -0.06em;
}

.wad-hero p,
.wad-side p {
  color: #a9b8d6;
  font-size: 17px;
  line-height: 1.7;
}

.wad-priceCard {
  display: grid;
  gap: 8px;
  padding: 22px;
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.07);
}

.wad-priceCard span,
.wad-priceCard small {
  color: #a9b8d6;
  font-weight: 850;
}

.wad-priceCard strong {
  color: #ffffff;
  font-size: 28px;
}

.wad-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 22px;
  align-items: start;
}

.wad-panel {
  padding: 24px;
}

.wad-cover {
  height: 320px;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 26px;
  background:
    radial-gradient(circle at 20% 20%, rgba(96, 165, 250, 0.36), transparent 30%),
    linear-gradient(135deg, rgba(37, 99, 235, 0.26), rgba(124, 58, 237, 0.26));
}

.wad-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.wad-cover span {
  width: 96px;
  height: 96px;
  display: grid;
  place-items: center;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  font-size: 42px;
  font-weight: 950;
}

.wad-section {
  margin-top: 28px;
}

.wad-section h2,
.wad-side h2 {
  margin: 0 0 12px;
  color: #ffffff;
  font-size: 26px;
}

.wad-text {
  white-space: pre-line;
  color: #a9b8d6;
  line-height: 1.72;
}

.wad-facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.wad-facts article {
  border: 1px solid rgba(148, 163, 184, 0.14);
  border-radius: 20px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.055);
}

.wad-facts span {
  display: block;
  color: #9fb0cf;
  font-size: 12px;
  font-weight: 850;
  margin-bottom: 8px;
}

.wad-facts strong {
  color: #ffffff;
}

.wad-side {
  position: sticky;
  top: 18px;
}

.wad-actions {
  display: grid;
  gap: 10px;
  margin-top: 20px;
}

.wad-btn {
  appearance: none;
  min-height: 46px;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  border: 1px solid rgba(126, 147, 255, 0.22);
  padding: 0 18px;
  color: #edf3ff;
  cursor: pointer;
  font-weight: 900;
  text-decoration: none;
}

.wad-btn--ghost {
  background: rgba(255, 255, 255, 0.07);
}

.wad-btn--wide {
  width: 100%;
  justify-content: center;
}

.wad-contactError {
  margin: 10px 0 0;
  color: #fecaca;
  font-weight: 850;
  font-size: 13px;
}

.wad-btn--primary {
  border-color: rgba(96, 165, 250, 0.44);
  background: linear-gradient(135deg, #2563eb, #7c3aed);
}

.wad-empty {
  text-align: center;
  color: #a9b8d6;
}

.wad-empty--error {
  color: #fecaca;
}

@media (max-width: 980px) {
  .wad-hero__grid,
  .wad-grid {
    grid-template-columns: 1fr;
  }

  .wad-side {
    position: static;
  }

  .wad-facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .wad-page {
    padding: 14px;
  }

  .wad-hero,
  .wad-panel {
    border-radius: 24px;
    padding: 18px;
  }

  .wad-facts {
    grid-template-columns: 1fr;
  }
}
</style>
