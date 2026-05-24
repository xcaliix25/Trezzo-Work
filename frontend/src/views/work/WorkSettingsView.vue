<template>
  <main class="ws-page" data-tm="TM_WORK_SETTINGS_VIEW_ORIGINAL_UI_V1">
    <div class="ws-bg" aria-hidden="true"></div>

    <section class="ws-shell">
      <header class="ws-hero">
        <button class="ws-back" type="button" @click="go('/prace/profil')">← Work profil</button>

        <div class="ws-heroMain">
          <p class="ws-kicker">Trezzo Work Identity</p>
          <h1>Pracovní profil, který prodává tvoji hodnotu.</h1>
          <p>
            Samostatná Work vrstva. Vlastní profil, vlastní registrace, vlastní data.
            Žádný Creator profil, žádné digitální produkty.
          </p>
        </div>

        <aside class="ws-score" aria-label="Stav pracovního profilu">
          <span>Profil</span>
          <strong>{{ profileScore }}%</strong>
          <em>{{ scoreLabel }}</em>
        </aside>

        <button class="ws-save ws-save--top" type="button" :disabled="busy" @click="save">
          {{ busy ? "Ukládám…" : "Uložit profil" }}
        </button>
      </header>

      <div v-if="error" class="ws-alert ws-alert--error">{{ error }}</div>
      <div v-if="okMsg" class="ws-alert ws-alert--ok">{{ okMsg }}</div>

      <section class="ws-layout">
        <aside class="ws-previewPanel">
          <article class="ws-liveCard">
            <div class="ws-liveCover">
              <img v-if="form.profileCoverUrl" :src="form.profileCoverUrl" alt="" />
              <div v-else class="ws-liveCover__empty">
                <span>WORK COVER</span>
              </div>
            </div>

            <div class="ws-liveBody">
              <div class="ws-liveAvatar">
                <img v-if="form.profileAvatarUrl" :src="form.profileAvatarUrl" alt="" />
                <span v-else>{{ initials }}</span>
              </div>

              <div>
                <h2>{{ form.displayName || "Trezzo Work profil" }}</h2>
                <p class="ws-liveHandle">@{{ form.handle || "work-user" }}</p>
              </div>

              <p class="ws-liveHeadline">
                {{ form.workHeadline || "Doplň pracovní headline, aby profil působil profesionálně." }}
              </p>

              <div class="ws-liveMeta">
                <span>📍 {{ form.profileLocation || "Lokalita není vyplněná" }}</span>
                <span>🟢 {{ availabilityText }}</span>
              </div>

              <p class="ws-liveBio">
                {{ form.profileBio || "Krátké bio se zobrazí na pracovním profilu. Mělo by říct, kdo jsi, co umíš a s čím pomáháš." }}
              </p>
            </div>
          </article>

          <article class="ws-sideCard">
            <p class="ws-kicker">Média profilu</p>
            <h3>Avatar a úvodní fotka</h3>
            <div class="ws-actions">
              <button class="ws-btn ws-btn--primary" type="button" :disabled="busy" @click="pickAvatar">
                Nahrát avatar
              </button>
              <button class="ws-btn" type="button" :disabled="busy" @click="pickCover">
                Nahrát cover
              </button>
            </div>

            <input ref="avatarFileEl" class="ws-file" type="file" accept="image/*" @change="onAvatarFile" />
            <input ref="coverFileEl" class="ws-file" type="file" accept="image/*" @change="onCoverFile" />

            <p class="ws-muted">
              Upload běží přes oddělené Work endpointy:
              <code>/api/work/profile/me/avatar</code> a <code>/api/work/profile/me/cover</code>.
            </p>
          </article>
        </aside>

        <section class="ws-editor">
          <article class="ws-card ws-card--identity">
            <div class="ws-cardHead">
              <div>
                <p class="ws-kicker">01 / Identita</p>
                <h2>Základ pracovního profilu</h2>
              </div>
              <span>Work-only</span>
            </div>

            <div class="ws-form">
              <label>
                <span>Zobrazované jméno</span>
                <input v-model="form.displayName" placeholder="Např. Lukáš Caletka" />
              </label>

              <label>
                <span>Work handle</span>
                <input v-model="form.handle" placeholder="např. caldos" />
              </label>

              <label class="ws-span2">
                <span>Pracovní headline</span>
                <input v-model="form.workHeadline" placeholder="SEO specialista / Freelancer / Firma" />
              </label>

              <label>
                <span>Lokalita / režim práce</span>
                <input v-model="form.profileLocation" placeholder="Praha, Brno, remote…" />
              </label>

              <label>
                <span>Dostupnost</span>
                <select v-model="form.availability">
                  <option value="OPEN">Otevřený nabídkám</option>
                  <option value="FREELANCE">Freelance projekty</option>
                  <option value="HIRES">Nabírám kandidáty</option>
                  <option value="BUSY">Momentálně vytížený</option>
                  <option value="HIDDEN">Nezobrazovat</option>
                </select>
              </label>

              <label class="ws-span2">
                <span>Profesní bio</span>
                <textarea v-model="form.profileBio" rows="6" placeholder="Stručně: kdo jsi, co umíš, komu pomáháš a proč tě má někdo kontaktovat…"></textarea>
              </label>
            </div>
          </article>

          <article class="ws-card">
            <div class="ws-cardHead">
              <div>
                <p class="ws-kicker">02 / Kariéra</p>
                <h2>Zkušenosti</h2>
              </div>
              <button class="ws-mini" type="button" @click="addJob">+ Přidat zkušenost</button>
            </div>

            <div class="ws-stack">
              <div v-for="(job, idx) in form.jobs" :key="'job-' + idx" class="ws-repeat">
                <input v-model="job.role" placeholder="Pozice / role" />
                <input v-model="job.company" placeholder="Firma / projekt" />
                <input v-model="job.period" placeholder="Období" />
                <textarea v-model="job.description" rows="3" placeholder="Co jsi dělal/a, jaký byl výsledek, technologie, odpovědnost…"></textarea>
                <button class="ws-mini ws-mini--danger" type="button" @click="removeJob(idx)">Odebrat</button>
              </div>

              <div v-if="!form.jobs.length" class="ws-empty">
                Zatím bez zkušeností. Přidej první roli nebo projekt.
              </div>
            </div>
          </article>

          <article class="ws-card">
            <div class="ws-cardHead">
              <div>
                <p class="ws-kicker">03 / Důvěryhodnost</p>
                <h2>Vzdělání a certifikace</h2>
              </div>
              <button class="ws-mini" type="button" @click="addEducation">+ Přidat vzdělání</button>
            </div>

            <div class="ws-stack">
              <div v-for="(edu, idx) in form.education" :key="'edu-' + idx" class="ws-repeat ws-repeat--compact">
                <input v-model="edu.school" placeholder="Škola / instituce" />
                <input v-model="edu.field" placeholder="Obor / certifikace" />
                <input v-model="edu.period" placeholder="Období" />
                <button class="ws-mini ws-mini--danger" type="button" @click="removeEducation(idx)">Odebrat</button>
              </div>

              <div v-if="!form.education.length" class="ws-empty">
                Vzdělání je prázdné. Přidej školu, kurz nebo certifikaci.
              </div>
            </div>
          </article>

          <article class="ws-card">
            <div class="ws-cardHead">
              <div>
                <p class="ws-kicker">04 / Kontakt</p>
                <h2>Portfolio a viditelnost</h2>
              </div>
              <span>{{ linkCount }} odkazů</span>
            </div>

            <div class="ws-form">
              <label>
                <span>Web / portfolio</span>
                <input v-model="form.profileWebsite2" placeholder="https://…" />
              </label>

              <label>
                <span>Veřejný e-mail</span>
                <input v-model="form.profileEmailPublic" placeholder="kontakt@…" />
              </label>

              <label>
                <span>Veřejný telefon</span>
                <input v-model="form.profilePhonePublic" placeholder="+420…" />
              </label>

              <label>
                <span>Viditelnost Work profilu</span>
                <select v-model="form.profileVisibility">
                  <option value="PUBLIC">Veřejný</option>
                  <option value="FRIENDS">Jen kontakty</option>
                  <option value="PRIVATE">Jen já</option>
                </select>
              </label>

              <label class="ws-span2">
                <span>Portfolio odkazy oddělené čárkou</span>
                <textarea v-model="form.profileLinksCsv" rows="3" placeholder="https://portfolio.cz, https://linkedin.com/…"></textarea>
              </label>
            </div>
          </article>
        </section>
      </section>

      <footer class="ws-footer">
        <button class="ws-btn" type="button" @click="go('/prace/profil')">Zpět na profil</button>
        <button class="ws-btn ws-btn--primary" type="button" :disabled="busy" @click="save">
          {{ busy ? "Ukládám…" : "Uložit pracovní profil" }}
        </button>
      </footer>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const busy = ref(false);
const error = ref("");
const okMsg = ref("");
const avatarFileEl = ref(null);
const coverFileEl = ref(null);

const form = reactive({
  displayName: "",
  handle: "",
  city: "",
  isPublic: true,
  profileVisibility: "PUBLIC",
  profileAvatarUrl: "",
  profileCoverUrl: "",
  profileBio: "",
  profileLocation: "",
  profileWebsite2: "",
  profileEmailPublic: "",
  profilePhonePublic: "",
  profileLinksCsv: "",
  workHeadline: "",
  availability: "OPEN",
  education: [],
  jobs: [],
});

const initials = computed(() => {
  const raw = String(form.displayName || form.handle || "TW").trim();
  return raw
    .split(/\s+|@/)
    .filter(Boolean)
    .slice(0, 2)
    .map((x) => x[0]?.toUpperCase() || "")
    .join("") || "TW";
});

const availabilityLabels = {
  OPEN: "Otevřený nabídkám",
  FREELANCE: "Freelance projekty",
  HIRES: "Nabírám kandidáty",
  BUSY: "Momentálně vytížený",
  HIDDEN: "Dostupnost skrytá",
};

const availabilityText = computed(() => {
  return availabilityLabels[String(form.availability || "OPEN").toUpperCase()] || "Otevřený nabídkám";
});

const linkCount = computed(() => splitCsv(form.profileLinksCsv || "", 12).length);

const profileScore = computed(() => {
  let score = 18;
  if (String(form.displayName || "").trim()) score += 12;
  if (String(form.handle || "").trim()) score += 8;
  if (String(form.workHeadline || "").trim()) score += 16;
  if (String(form.profileBio || "").trim().length >= 40) score += 16;
  if (String(form.profileLocation || "").trim()) score += 8;
  if (String(form.profileAvatarUrl || "").trim()) score += 8;
  if (String(form.profileCoverUrl || "").trim()) score += 8;
  if (Array.isArray(form.jobs) && form.jobs.length) score += 8;
  if (Array.isArray(form.education) && form.education.length) score += 4;
  if (linkCount.value) score += 4;
  return Math.min(100, score);
});

const scoreLabel = computed(() => {
  if (profileScore.value >= 86) return "silný";
  if (profileScore.value >= 62) return "dobrý";
  return "doplnit";
});

function go(path) {
  router.push(path).catch(() => {});
}

async function apiJson(url, options = {}) {
  const headers = { Accept: "application/json", ...(options.headers || {}) };
  const res = await fetch(url, {
    credentials: "include",
    ...options,
    headers,
  });

  const out = await res.json().catch(() => null);
  if (!res.ok || !out) {
    throw new Error(out?.error?.message || out?.message || `HTTP_${res.status}`);
  }
  return out;
}

function pickAvatar() {
  try { avatarFileEl.value?.click(); } catch (_) {}
}

function pickCover() {
  try { coverFileEl.value?.click(); } catch (_) {}
}

function pickUrlFromUpload(out, kind) {
  const d = out && typeof out === "object" ? out.data || out : out;
  const prof = d && typeof d === "object"
    ? d.profile || (d.settings && d.settings.profile) || null
    : null;

  if (kind === "avatar") {
    return String(
      d?.avatarUrl ||
      d?.url ||
      prof?.avatarUrl ||
      d?.creator?.profile?.avatarUrl ||
      ""
    ).trim();
  }

  return String(
    d?.coverUrl ||
    d?.url ||
    prof?.coverUrl ||
    prof?.bannerUrl ||
    d?.creator?.profile?.coverUrl ||
    d?.creator?.profile?.bannerUrl ||
    ""
  ).trim();
}

async function uploadOne(endpoint, file) {
  const fd = new FormData();
  fd.append("file", file);

  const res = await fetch(endpoint, {
    method: "POST",
    body: fd,
    credentials: "include",
  });

  const out = await res.json().catch(() => null);
  if (!res.ok || !out) {
    throw new Error(out?.error?.message || out?.message || `UPLOAD_FAILED_${res.status}`);
  }
  return out;
}

async function onAvatarFile(ev) {
  const file = ev?.target?.files?.[0] || null;
  if (!file) return;

  busy.value = true;
  error.value = "";
  okMsg.value = "";

  try {
    const out = await uploadOne("/api/work/profile/me/avatar", file);
    const url = pickUrlFromUpload(out, "avatar");
    if (url) form.profileAvatarUrl = url;
    okMsg.value = "Avatar uložen ✅";
    await load();
  } catch (e) {
    error.value = "AVATAR_UPLOAD_ERR :: " + String(e?.message || e);
  } finally {
    try { if (ev?.target) ev.target.value = ""; } catch (_) {}
    busy.value = false;
  }
}

async function onCoverFile(ev) {
  const file = ev?.target?.files?.[0] || null;
  if (!file) return;

  busy.value = true;
  error.value = "";
  okMsg.value = "";

  try {
    const out = await uploadOne("/api/work/profile/me/cover", file);
    const url = pickUrlFromUpload(out, "cover");
    if (url) form.profileCoverUrl = url;
    okMsg.value = "Cover uložen ✅";
    await load();
  } catch (e) {
    error.value = "COVER_UPLOAD_ERR :: " + String(e?.message || e);
  } finally {
    try { if (ev?.target) ev.target.value = ""; } catch (_) {}
    busy.value = false;
  }
}

function addJob() {
  form.jobs.push({ role: "", company: "", period: "", description: "" });
}

function removeJob(idx) {
  form.jobs.splice(idx, 1);
}

function addEducation() {
  form.education.push({ school: "", field: "", period: "" });
}

function removeEducation(idx) {
  form.education.splice(idx, 1);
}

function splitCsv(s, lim) {
  const raw = String(s || "").split(",");
  const out = [];
  const seen = new Set();
  for (const item of raw) {
    const v = String(item || "").trim();
    if (!v || seen.has(v)) continue;
    seen.add(v);
    out.push(v);
    if (typeof lim === "number" && out.length >= lim) break;
  }
  return out;
}

function hydrateFromProfile(profile = {}, root = {}) {
  form.displayName = String(root.displayName || profile.displayName || "").trim();
  form.handle = String(root.handle || profile.handle || "").trim();
  form.city = String(root.city || profile.city || profile.location || "").trim();
  form.isPublic = root.isPublic !== false;
  form.profileVisibility = String(profile.visibility || root.profileVisibility || "PUBLIC").toUpperCase();

  form.profileAvatarUrl = String(profile.avatarUrl || "").trim();
  form.profileCoverUrl = String(profile.coverUrl || profile.bannerUrl || "").trim();
  form.profileBio = String(profile.bio || root.bio || "").trim();
  form.profileLocation = String(profile.location || root.city || "").trim();
  form.profileWebsite2 = String(profile.website || root.website || "").trim();
  form.profileEmailPublic = String(profile.emailPublic || "").trim();
  form.profilePhonePublic = String(profile.phonePublic || "").trim();

  const links = Array.isArray(profile.links)
    ? profile.links
    : Array.isArray(profile.socialLinks)
      ? profile.socialLinks.map((x) => typeof x === "string" ? x : x?.url).filter(Boolean)
      : [];
  form.profileLinksCsv = links.join(", ");

  form.jobs = Array.isArray(profile.jobs)
    ? profile.jobs.map((x) => ({ ...x }))
    : Array.isArray(profile.work)
      ? profile.work.map((x) => ({ ...x }))
      : [];

  form.education = Array.isArray(profile.education)
    ? profile.education.map((x) => ({ ...x }))
    : [];

  form.workHeadline = String(
    profile.workHeadline ||
    profile.headline ||
    form.jobs?.[0]?.role ||
    ""
  ).trim();

  form.availability = String(profile.availability || "OPEN").toUpperCase();
}

async function load() {
  busy.value = true;
  error.value = "";
  okMsg.value = "";

  try {
    const out = await apiJson("/api/work/profile/me", { method: "GET" });
    const profile = out?.profile || out?.data?.profile || out || {};
    hydrateFromProfile(profile, profile);
  } catch (e) {
    error.value = "LOAD_ERR :: " + String(e?.message || e);
  } finally {
    busy.value = false;
  }
}

async function save() {
  busy.value = true;
  error.value = "";
  okMsg.value = "";

  const payload = {
    displayName: String(form.displayName || "").trim(),
    handle: String(form.handle || "").trim(),
    headline: String(form.workHeadline || "").trim(),
    bio: String(form.profileBio || "").trim(),
    location: String(form.profileLocation || "").trim(),
    availability: String(form.availability || "OPEN").toUpperCase(),
    avatarUrl: String(form.profileAvatarUrl || "").trim(),
    coverUrl: String(form.profileCoverUrl || "").trim(),
    website: String(form.profileWebsite2 || "").trim(),
    emailPublic: String(form.profileEmailPublic || "").trim(),
    phonePublic: String(form.profilePhonePublic || "").trim(),
    visibility: String(form.profileVisibility || "PUBLIC").toUpperCase(),
    links: splitCsv(form.profileLinksCsv || "", 12).map((x) => String(x).slice(0, 240)),
    education: Array.isArray(form.education) ? form.education : [],
    jobs: Array.isArray(form.jobs) ? form.jobs : [],
  };

  try {
    const out = await apiJson("/api/work/profile/me", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!out || out.ok === false) {
      throw new Error(out?.error?.message || out?.message || "SAVE_FAILED");
    }

    okMsg.value = "Work nastavení uloženo ✅";
    await load();
  } catch (e) {
    error.value = "SAVE_ERR :: " + String(e?.message || e);
  } finally {
    busy.value = false;
  }
}

onMounted(load);
</script>

<style scoped>
.ws-page {
  min-height: 100vh;
  color: #f8fafc;
  background:
    radial-gradient(circle at 10% 0%, rgba(37, 99, 235, 0.28), transparent 34%),
    radial-gradient(circle at 86% 10%, rgba(14, 165, 233, 0.18), transparent 34%),
    linear-gradient(180deg, #050816 0%, #08111f 48%, #05070d 100%);
  padding: 26px 0 54px;
  position: relative;
  overflow-x: hidden;
}

.ws-bg {
  position: fixed;
  inset: 0;
  background:
    linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size: 54px 54px;
  mask-image: radial-gradient(circle at 50% 10%, black, transparent 74%);
  pointer-events: none;
}

.ws-shell {
  width: min(1360px, calc(100% - 28px));
  margin: 0 auto;
  position: relative;
  z-index: 1;
  display: grid;
  gap: 18px;
}

.ws-hero,
.ws-card,
.ws-sideCard,
.ws-liveCard,
.ws-footer,
.ws-alert {
  border: 1px solid rgba(255,255,255,.105);
  background: rgba(8, 13, 26, .76);
  box-shadow: 0 28px 90px rgba(0,0,0,.38);
  backdrop-filter: blur(24px);
}

.ws-hero {
  border-radius: 34px;
  padding: 18px;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 150px auto;
  gap: 18px;
  align-items: center;
}

.ws-heroMain {
  min-width: 0;
}

.ws-kicker {
  margin: 0 0 7px;
  color: #93c5fd;
  text-transform: uppercase;
  letter-spacing: .14em;
  font-size: 12px;
  font-weight: 950;
}

.ws-hero h1,
.ws-card h2,
.ws-sideCard h3,
.ws-liveBody h2 {
  margin: 0;
  letter-spacing: -.045em;
}

.ws-hero h1 {
  font-size: clamp(34px, 5vw, 66px);
  line-height: .9;
  max-width: 950px;
}

.ws-hero p:last-child {
  margin: 11px 0 0;
  color: rgba(255,255,255,.72);
  max-width: 860px;
  line-height: 1.55;
}

.ws-score {
  min-height: 118px;
  border-radius: 26px;
  padding: 14px;
  display: grid;
  align-content: center;
  gap: 2px;
  background:
    radial-gradient(circle at 30% 18%, rgba(59,130,246,.34), transparent 40%),
    rgba(255,255,255,.06);
  border: 1px solid rgba(147,197,253,.2);
}

.ws-score span,
.ws-score em {
  color: rgba(255,255,255,.64);
  font-size: 12px;
  font-style: normal;
  font-weight: 850;
}

.ws-score strong {
  font-size: 40px;
  line-height: 1;
}

.ws-back,
.ws-save,
.ws-btn,
.ws-mini {
  border: 1px solid rgba(255,255,255,.13);
  color: #fff;
  background: rgba(255,255,255,.075);
  font-weight: 950;
  cursor: pointer;
}

.ws-back,
.ws-save,
.ws-btn {
  border-radius: 16px;
  min-height: 44px;
  padding: 0 16px;
}

.ws-save--top,
.ws-btn--primary {
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  border-color: rgba(147,197,253,.44);
}

.ws-alert {
  border-radius: 18px;
  padding: 14px 16px;
}

.ws-alert--error {
  color: #fecaca;
  border-color: rgba(248,113,113,.35);
}

.ws-alert--ok {
  color: #bbf7d0;
  border-color: rgba(34,197,94,.35);
}

.ws-layout {
  display: grid;
  grid-template-columns: minmax(320px, 420px) minmax(0, 1fr);
  gap: 18px;
  align-items: start;
}

.ws-previewPanel {
  display: grid;
  gap: 18px;
  position: sticky;
  top: 18px;
}

.ws-liveCard {
  border-radius: 34px;
  overflow: hidden;
}

.ws-liveCover {
  height: 230px;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at 20% 28%, rgba(37,99,235,.84), transparent 34%),
    radial-gradient(circle at 76% 28%, rgba(6,182,212,.52), transparent 36%),
    linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.025));
}

.ws-liveCover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.ws-liveCover__empty {
  height: 100%;
  display: grid;
  place-items: center;
  color: rgba(255,255,255,.7);
  font-weight: 950;
  letter-spacing: .18em;
}

.ws-liveBody {
  padding: 0 20px 22px;
  display: grid;
  gap: 12px;
}

.ws-liveAvatar {
  width: 112px;
  height: 112px;
  margin-top: -56px;
  border-radius: 50%;
  border: 7px solid rgba(8,13,26,.98);
  overflow: hidden;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #2563eb, #06b6d4);
  box-shadow: 0 18px 50px rgba(0,0,0,.38);
  font-size: 38px;
  font-weight: 950;
  position: relative;
}

.ws-liveAvatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ws-liveHandle,
.ws-liveHeadline,
.ws-liveBio,
.ws-muted,
.ws-cardHead span,
.ws-empty {
  color: rgba(255,255,255,.66);
}

.ws-liveHeadline {
  margin: 0;
  font-weight: 900;
  color: rgba(255,255,255,.88);
  line-height: 1.35;
}

.ws-liveMeta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ws-liveMeta span {
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 999px;
  padding: 7px 10px;
  background: rgba(255,255,255,.055);
  font-size: 12px;
  font-weight: 850;
}

.ws-liveBio {
  margin: 0;
  line-height: 1.55;
}

.ws-sideCard,
.ws-card {
  border-radius: 28px;
  padding: 18px;
  display: grid;
  gap: 16px;
}

.ws-editor {
  display: grid;
  gap: 18px;
}

.ws-card--identity {
  border-color: rgba(147,197,253,.18);
  background:
    radial-gradient(circle at 0% 0%, rgba(37,99,235,.16), transparent 34%),
    rgba(8,13,26,.78);
}

.ws-cardHead {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 12px;
}

.ws-cardHead span,
.ws-muted,
.ws-empty {
  font-size: 13px;
}

.ws-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.ws-form label,
.ws-stack,
.ws-repeat {
  display: grid;
  gap: 8px;
}

.ws-form label span {
  color: rgba(255,255,255,.74);
  font-size: 13px;
  font-weight: 850;
}

.ws-form input,
.ws-form select,
.ws-form textarea,
.ws-repeat input,
.ws-repeat textarea {
  width: 100%;
  border: 1px solid rgba(255,255,255,.12);
  border-radius: 16px;
  background: rgba(255,255,255,.07);
  color: #fff;
  padding: 12px 13px;
  outline: none;
}

.ws-form textarea,
.ws-repeat textarea {
  resize: vertical;
}

.ws-form input:focus,
.ws-form select:focus,
.ws-form textarea:focus,
.ws-repeat input:focus,
.ws-repeat textarea:focus {
  border-color: rgba(56,189,248,.58);
  box-shadow: 0 0 0 4px rgba(14,165,233,.15);
}

.ws-span2 {
  grid-column: 1 / -1;
}

.ws-repeat {
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 20px;
  padding: 14px;
  background: rgba(255,255,255,.045);
}

.ws-repeat--compact {
  grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
  align-items: center;
}

.ws-empty {
  border: 1px dashed rgba(255,255,255,.15);
  border-radius: 18px;
  padding: 15px;
  background: rgba(255,255,255,.035);
}

.ws-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ws-file {
  display: none;
}

.ws-mini {
  min-height: 34px;
  border-radius: 12px;
  padding: 0 11px;
  color: #bfdbfe;
}

.ws-mini--danger {
  color: #fecaca;
  background: rgba(248,113,113,.13);
}

.ws-footer {
  border-radius: 24px;
  padding: 14px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

code {
  color: #bfdbfe;
}

button:disabled {
  opacity: .58;
  cursor: not-allowed;
}

@media (max-width: 1060px) {
  .ws-hero,
  .ws-layout {
    grid-template-columns: 1fr;
  }

  .ws-previewPanel {
    position: static;
  }

  .ws-score,
  .ws-save--top {
    width: 100%;
  }
}

@media (max-width: 720px) {
  .ws-page {
    padding-top: 12px;
  }

  .ws-shell {
    width: min(100%, calc(100% - 18px));
  }

  .ws-form,
  .ws-repeat--compact {
    grid-template-columns: 1fr;
  }

  .ws-hero,
  .ws-card,
  .ws-sideCard {
    border-radius: 24px;
  }

  .ws-hero h1 {
    font-size: 38px;
  }

  .ws-liveCover {
    height: 190px;
  }

  .ws-footer {
    flex-direction: column;
  }
}
</style>
