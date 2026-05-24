<template>
  <section class="wa-page">
    <div class="wa-shell">
      <header class="wa-hero">
        <div class="wa-hero__nav">
          <button type="button" class="wa-btn wa-btn--ghost" @click="goBackSafe">
            ← Zpět
          </button>
          <button type="button" class="wa-btn wa-btn--ghost" @click="goToWorkHub">
            💼 Práce
          </button>
          <button type="button" class="wa-btn wa-btn--ghost" @click="goToSocialHome">
            🏠 Domů
          </button>
        </div>

        <div class="wa-hero__grid">
          <div>
            <p class="wa-eyebrow">Trezzo Work · prodej digitálního aktiva</p>
            <h1>Prodat hotový web, e-shop nebo digitální projekt</h1>
            <p>
              Profesionální karta pro nabídku hotového online aktiva. Kupující
              vidí co kupuje, co je součástí převodu, jaký je stack, cena,
              stav projektu a jak může kontaktovat prodávajícího přes Trezzo.
            </p>
          </div>

          <aside class="wa-previewCard">
            <span>{{ form.assetType || "Web / e-shop" }}</span>
            <strong>{{ form.title || "Název prodávaného aktiva" }}</strong>
            <small>{{ priceLabel }}</small>
          </aside>
        </div>
      </header>

      <section class="wa-grid">
        <form class="wa-panel wa-form" @submit.prevent="publishAssetListing">
          <div class="wa-panel__head">
            <p class="wa-eyebrow">Publikační formulář</p>
            <h2>Základ nabídky</h2>
          </div>

          <label class="wa-field wa-field--wide">
            <span>Název aktiva</span>
            <input
              v-model.trim="form.title"
              type="text"
              maxlength="180"
              required
              placeholder="Např. hotový e-shop s elektronikou"
            />
          </label>

          <label class="wa-field">
            <span>Typ aktiva</span>
            <select v-model="form.assetType">
              <option value="Hotový web">Hotový web</option>
              <option value="E-shop">E-shop</option>
              <option value="Landing page">Landing page</option>
              <option value="Funnel">Funnel</option>
              <option value="SaaS projekt">SaaS projekt</option>
              <option value="Rozpracovaný projekt">Rozpracovaný projekt</option>
              <option value="Jiné digitální aktivum">Jiné digitální aktivum</option>
            </select>
          </label>

          <label class="wa-field">
            <span>Stav projektu</span>
            <select v-model="form.projectStatus">
              <option value="hotovo">Hotovo k předání</option>
              <option value="aktivní">Aktivní projekt</option>
              <option value="rozpracováno">Rozpracováno</option>
              <option value="vyžaduje dokončení">Vyžaduje dokončení</option>
            </select>
          </label>

          <label class="wa-field">
            <span>Cena</span>
            <input v-model.trim="form.price" type="text" maxlength="80" placeholder="Např. 45 000 Kč" />
          </label>

          <label class="wa-field">
            <span>Technologie / stack</span>
            <input v-model.trim="form.stack" type="text" maxlength="240" placeholder="Vue, Node, WordPress, Shopify…" />
          </label>

          <label class="wa-field wa-field--wide">
            <span>Veřejný preview odkaz</span>
            <input v-model.trim="form.previewUrl" type="url" maxlength="500" placeholder="https://…" />
          </label>

          <label class="wa-field wa-field--wide">
            <span>Co je součástí převodu</span>
            <textarea
              v-model.trim="form.includes"
              rows="5"
              maxlength="10000"
              placeholder="Doména, zdrojové soubory, databáze, administrace, dokumentace, licence, napojení…"
            ></textarea>
          </label>

          <label class="wa-field wa-field--wide">
            <span>Popis nabídky</span>
            <textarea
              v-model.trim="form.description"
              rows="7"
              maxlength="20000"
              required
              placeholder="Popiš projekt jako reálnou prodejní kartu. Co řeší, pro koho je, jaký má stav, co dostane kupující."
            ></textarea>
          </label>

          <div v-if="notice" class="wa-notice">
            {{ notice }}
          </div>

          <div class="wa-actions">
            <button type="button" class="wa-btn wa-btn--ghost" @click="resetForm">
              Vyčistit
            </button>
            <button type="submit" class="wa-btn wa-btn--primary" :disabled="saving">
              {{ saving ? "Publikuji…" : "Publikovat nabídku aktiva" }}
            </button>
          </div>
        </form>

        <aside class="wa-panel wa-side">
          <p class="wa-eyebrow">Jak se bude prodávat</p>
          <h2>Bezpečný workflow</h2>

          <div class="wa-steps">
            <article>
              <strong>1. Prodejní karta</strong>
              <span>Prodávající vyplní reálný popis, preview, cenu a rozsah převodu.</span>
            </article>
            <article>
              <strong>2. Kontakt přes Trezzo</strong>
              <span>Kupující se domluví s prodávajícím přes Trezzo Messenger.</span>
            </article>
            <article>
              <strong>3. Převod aktiva</strong>
              <span>GitHub, hosting, doména, databáze nebo přístup se řeší podle typu projektu.</span>
            </article>
            <article>
              <strong>4. Audit a důvěra</strong>
              <span>Později doplníme ověření vlastnictví, historii projektu a bezpečný checklist.</span>
            </article>
          </div>

          <div class="wa-cardPreview">
            <span>{{ form.assetType }}</span>
            <h3>{{ form.title || "Ukázka karty aktiva" }}</h3>
            <p>{{ form.description || "Po vyplnění formuláře se tady skládá reálná prodejní karta." }}</p>
            <strong>{{ priceLabel }}</strong>
          </div>
        </aside>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const saving = ref(false);
const notice = ref("");

const form = reactive({
  title: "",
  assetType: "Hotový web",
  projectStatus: "hotovo",
  price: "",
  stack: "",
  previewUrl: "",
  includes: "",
  description: "",
});

const priceLabel = computed(() => String(form.price || "Cena dohodou").trim());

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

function goToSocialHome() {
  router.push("/prace").catch(() => {});
}

/* TM_WORK_ASSET_CREATE_PUBLIC_SUBMIT_GUARD_V1 */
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
      window.localStorage.getItem("token")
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
/* /TM_WORK_ASSET_CREATE_PUBLIC_SUBMIT_GUARD_V1 */

function resetForm() {
  form.title = "";
  form.assetType = "Hotový web";
  form.projectStatus = "hotovo";
  form.price = "";
  form.stack = "";
  form.previewUrl = "";
  form.includes = "";
  form.description = "";
  notice.value = "";
}

async function publishAssetListing() {
  if (saving.value) return;

  if (!hasAuthHint()) {
    goLoginFor(route?.fullPath || "/prace/asset", {
      action: "publish-work-asset",
    });
    return;
  }

  const title = String(form.title || "").trim();
  const description = String(form.description || "").trim();

  if (!title || !description) {
    notice.value = "Doplň název a popis aktiva.";
    return;
  }

  saving.value = true;
  notice.value = "";

  try {
    const res = await fetch("/api/work/assets", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        title,
        description,
        assetType: form.assetType,
        projectStatus: form.projectStatus,
        priceText: form.price,
        stack: form.stack,
        previewUrl: form.previewUrl,
        includes: form.includes,
        transferMethod: "messenger_agreement",
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(String(data?.message || "Nabídku aktiva se nepodařilo publikovat."));
    }

    const nextId = String(data?.item?._id || data?.item?.id || "").trim();
    notice.value = "Nabídka aktiva byla publikována.";
    if (nextId) {
      router.push({ path: `/prace/assets/${encodeURIComponent(nextId)}` }).catch(() => {});
    } else {
      router.push("/prace/assets").catch(() => {});
    }
  } catch (err) {
    notice.value = String(err?.message || "Nabídku aktiva se nepodařilo publikovat.");
  } finally {
    saving.value = false;
  }
}
</script>

<style scoped>
.wa-page {
  min-height: 100%;
  padding: 24px;
  color: #edf3ff;
  background:
    radial-gradient(circle at 12% -8%, rgba(59, 130, 246, 0.22), transparent 34%),
    radial-gradient(circle at 88% 0%, rgba(124, 58, 237, 0.22), transparent 30%),
    linear-gradient(135deg, #07111f 0%, #0b1020 52%, #120b24 100%);
}

.wa-shell {
  max-width: 1360px;
  margin: 0 auto;
  display: grid;
  gap: 22px;
}

.wa-hero,
.wa-panel {
  border: 1px solid rgba(148, 163, 184, 0.16);
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.86), rgba(15, 23, 42, 0.62)),
    rgba(2, 6, 23, 0.76);
  border-radius: 30px;
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.28);
}

.wa-hero {
  padding: 30px;
}

.wa-hero__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 26px;
}

.wa-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 24px;
  align-items: end;
}

.wa-eyebrow {
  margin: 0 0 10px;
  color: #bfdbfe;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.wa-hero h1 {
  margin: 0 0 14px;
  color: #fff;
  font-size: clamp(34px, 5vw, 58px);
  line-height: 0.96;
  letter-spacing: -0.055em;
}

.wa-hero p,
.wa-panel p,
.wa-steps span,
.wa-cardPreview p {
  color: #a9b8d6;
  line-height: 1.7;
}

.wa-previewCard,
.wa-cardPreview,
.wa-steps article {
  border: 1px solid rgba(148, 163, 184, 0.15);
  background: rgba(15, 23, 42, 0.64);
  border-radius: 24px;
  padding: 18px;
}

.wa-previewCard {
  display: grid;
  gap: 8px;
}

.wa-previewCard span,
.wa-cardPreview span {
  color: #c4b5fd;
  font-size: 12px;
  font-weight: 900;
}

.wa-previewCard strong {
  color: #fff;
  font-size: 22px;
}

.wa-previewCard small {
  color: #bfdbfe;
  font-weight: 900;
}

.wa-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 390px;
  gap: 22px;
  align-items: start;
}

.wa-panel {
  padding: 28px;
}

.wa-panel__head h2,
.wa-side h2 {
  margin: 0 0 18px;
  color: #fff;
  font-size: 28px;
}

.wa-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.wa-panel__head,
.wa-field--wide,
.wa-actions,
.wa-notice {
  grid-column: 1 / -1;
}

.wa-field {
  display: grid;
  gap: 8px;
}

.wa-field span {
  color: #cbd5e1;
  font-size: 13px;
  font-weight: 900;
}

.wa-field input,
.wa-field select,
.wa-field textarea {
  width: 100%;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 18px;
  background: rgba(2, 6, 23, 0.42);
  color: #edf3ff;
  padding: 14px 15px;
  outline: none;
}

.wa-field textarea {
  resize: vertical;
}

.wa-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 8px;
}

.wa-btn {
  appearance: none;
  min-height: 46px;
  border-radius: 999px;
  border: 1px solid rgba(126, 147, 255, 0.22);
  padding: 0 18px;
  color: #edf3ff;
  cursor: pointer;
  font-weight: 900;
}

.wa-btn--ghost {
  background: rgba(255, 255, 255, 0.07);
}

.wa-btn--primary {
  border-color: rgba(96, 165, 250, 0.44);
  background: linear-gradient(135deg, #2563eb, #7c3aed);
}

.wa-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.wa-notice {
  border: 1px solid rgba(96, 165, 250, 0.22);
  background: rgba(30, 64, 175, 0.22);
  border-radius: 18px;
  padding: 13px 15px;
  color: #bfdbfe;
  font-weight: 900;
}

.wa-side {
  position: sticky;
  top: 18px;
  display: grid;
  gap: 18px;
}

.wa-steps {
  display: grid;
  gap: 12px;
}

.wa-steps article {
  display: grid;
  gap: 6px;
}

.wa-steps strong,
.wa-cardPreview h3,
.wa-cardPreview strong {
  color: #fff;
}

.wa-cardPreview {
  display: grid;
  gap: 10px;
}

@media (max-width: 980px) {
  .wa-hero__grid,
  .wa-grid {
    grid-template-columns: 1fr;
  }

  .wa-side {
    position: static;
  }
}

@media (max-width: 680px) {
  .wa-page {
    padding: 14px;
  }

  .wa-hero,
  .wa-panel {
    border-radius: 24px;
    padding: 20px;
  }

  .wa-form {
    grid-template-columns: 1fr;
  }

  .wa-actions {
    justify-content: stretch;
  }

  .wa-btn {
    width: 100%;
  }
}
</style>
