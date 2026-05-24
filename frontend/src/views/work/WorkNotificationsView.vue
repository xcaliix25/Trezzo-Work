<template>
  <main class="wnc-page" data-tm="TM_WORK_NOTIFICATIONS_CENTER_V1">
    <section class="wnc-shell">
      <header class="wnc-hero">
        <button class="wnc-back" type="button" @click="go('/work')">← Work</button>
        <div>
          <p>WORK CENTER</p>
          <h1>Upozornění</h1>
          <span>Práce, reakce, odpovědi firem a nové nabídky na jednom místě.</span>
        </div>
        <button
          class="wnc-primary"
          type="button"
          :disabled="loading || unreadCount <= 0"
          :aria-disabled="loading || unreadCount <= 0"
          aria-label="Označit všechna Work upozornění jako přečtená"
          @click="markAllRead"
        >
          Označit vše jako přečtené
        </button>
      </header>

      <section class="wnc-stats">
        <article>
          <span>Nepřečtené</span>
          <strong>{{ unreadCount }}</strong>
        </article>
        <article>
          <span>Celkem načteno</span>
          <strong>{{ items.length }}</strong>
        </article>
        <article>
          <span>Filtr</span>
          <strong>{{ unreadOnly ? "Nepřečtené" : "Vše" }}</strong>
        </article>
      </section>

      <section class="wnc-toolbar">
        <button :class="{ active: !unreadOnly }" type="button" :aria-pressed="!unreadOnly" @click="setUnread(false)">Vše</button>
        <button :class="{ active: unreadOnly }" type="button" :aria-pressed="unreadOnly" @click="setUnread(true)">Nepřečtené</button>
        <button type="button" aria-label="Obnovit Work upozornění" @click="load">Obnovit</button>
      </section>

      <section v-if="loading" class="wnc-state">Načítám upozornění…</section>
      <section v-else-if="error" class="wnc-state wnc-state--error">{{ error }}</section>
      <section v-else-if="!items.length" class="wnc-state">
        Zatím tu nejsou žádná Work upozornění.
      </section>

      <section v-else class="wnc-list">
        <article
          v-for="item in items"
          :key="item._id || item.id"
          :class="['wnc-card', { 'wnc-card--unread': !item.readAt }]"
          role="button"
          tabindex="0"
          :aria-label="notificationAriaLabel(item)"
          @click="openItem(item)"
          @keydown.enter.prevent="openItem(item)"
          @keydown.space.prevent="openItem(item)"
        >
          <div class="wnc-icon">{{ iconFor(item.type) }}</div>
          <div class="wnc-copy">
            <div class="wnc-cardTop">
              <strong>{{ item.title || "Work upozornění" }}</strong>
              <small>{{ formatDate(item.createdAt) }}</small>
            </div>
            <p>{{ item.message || "Nová aktivita ve Work vrstvě." }}</p>
            <span>{{ labelFor(item.type) }}</span>
          </div>
        </article>
      </section>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import {
  listWorkNotifications,
  markAllWorkNotificationsRead,
  markWorkNotificationRead,
} from "@/lib/work/workNotificationsApi.js";

const router = useRouter();

const loading = ref(false);
const error = ref("");
const items = ref([]);
const unreadCount = ref(0);
const unreadOnly = ref(false);

const limit = computed(() => unreadOnly.value ? 80 : 100);

function go(path) {
  router.push(path).catch(() => {});
}

function iconFor(type) {
  const t = String(type || "");
  if (t.includes("application_response")) return "✅";
  if (t.includes("job_application")) return "🟣";
  if (t.includes("job_published")) return "📣";
  if (t.includes("new_job")) return "🔵";
  if (t.includes("welcome")) return "👋";
  return "🔔";
}

function labelFor(type) {
  const t = String(type || "");
  if (t.includes("application_response")) return "Odpověď na reakci";
  if (t.includes("job_application")) return "Nový uchazeč";
  if (t.includes("job_published")) return "Publikovaná nabídka";
  if (t.includes("new_job")) return "Nová pracovní nabídka";
  if (t.includes("welcome")) return "Vítej ve Work";
  return "Work aktivita";
}

  function notificationAriaLabel(item) {
    const title = String(item?.title || "Work upozornění").trim();
    const state = item?.readAt ? "přečtené" : "nepřečtené";
    return title + " – " + state + ". Otevřít detail.";
  }

  function formatDate(value) {
  try {
    if (!value) return "";
    return new Intl.DateTimeFormat("cs-CZ", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(value));
  } catch (_) {
    return "";
  }
}

async function load() {
  loading.value = true;
  error.value = "";
  try {
    const out = await listWorkNotifications({
      unread: unreadOnly.value,
      limit: limit.value,
    });
    items.value = Array.isArray(out?.items) ? out.items : [];
    unreadCount.value = Number(out?.unreadCount || 0);
  } catch (e) {
    error.value = e?.message || "Upozornění se nepodařilo načíst.";
  } finally {
    loading.value = false;
  }
}

async function setUnread(value) {
  unreadOnly.value = !!value;
  await load();
}

async function markAllRead() {
  try {
    await markAllWorkNotificationsRead();
    await load();
  } catch (e) {
    error.value = e?.message || "Nepodařilo se označit upozornění.";
  }
}

async function openItem(item) {
  const id = item?._id || item?.id;
  try {
    if (id && !item.readAt) await markWorkNotificationRead(id);
  } catch (_) {}

  const href = String(item?.href || "/work").trim() || "/work";
  router.push(href).catch(() => {
    try { window.location.assign(href); } catch (_) {}
  });
}

onMounted(load);
</script>

<style scoped>
.wnc-page{
  min-height:100vh;
  padding:28px;
  background:
    radial-gradient(circle at top left, rgba(99,102,241,.16), transparent 34%),
    linear-gradient(180deg,#f8fafc,#eef2ff);
  color:#0f172a;
}

.wnc-shell{
  width:min(1180px,100%);
  margin:0 auto;
}

.wnc-hero{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:18px;
  padding:24px;
  border:1px solid rgba(148,163,184,.28);
  border-radius:28px;
  background:rgba(255,255,255,.88);
  box-shadow:0 24px 70px rgba(15,23,42,.10);
}

.wnc-hero p{
  margin:0 0 6px;
  font-size:.76rem;
  letter-spacing:.14em;
  font-weight:900;
  color:#6366f1;
}

.wnc-hero h1{
  margin:0;
  font-size:clamp(2rem,4vw,4rem);
  letter-spacing:-.06em;
}

.wnc-hero span{
  display:block;
  margin-top:8px;
  color:#64748b;
  font-weight:700;
}

.wnc-back,
.wnc-primary,
.wnc-toolbar button{
  border:0;
  cursor:pointer;
  border-radius:16px;
  font-weight:900;
}

.wnc-back{
  padding:13px 16px;
  background:#f1f5f9;
  color:#334155;
}

.wnc-primary{
  padding:15px 18px;
  color:#fff;
  background:linear-gradient(135deg,#4f46e5,#7c3aed);
  box-shadow:0 18px 34px rgba(79,70,229,.28);
}

.wnc-primary:disabled,
.wnc-primary[aria-disabled="true"]{
  opacity:.45;
  cursor:not-allowed;
}

.wnc-stats{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:14px;
  margin:18px 0;
}

.wnc-stats article,
.wnc-toolbar,
.wnc-card,
.wnc-state{
  border:1px solid rgba(148,163,184,.28);
  background:rgba(255,255,255,.86);
  border-radius:24px;
  box-shadow:0 16px 42px rgba(15,23,42,.08);
}

.wnc-stats article{
  padding:20px;
}

.wnc-stats span{
  display:block;
  color:#64748b;
  font-weight:800;
}

.wnc-stats strong{
  display:block;
  margin-top:8px;
  font-size:2rem;
  letter-spacing:-.04em;
}

.wnc-toolbar{
  display:flex;
  gap:10px;
  padding:12px;
  margin-bottom:18px;
}

.wnc-toolbar button{
  padding:12px 16px;
  color:#475569;
  background:#f8fafc;
}

.wnc-toolbar button.active{
  color:#fff;
  background:#0f172a;
}

.wnc-list{
  display:grid;
  gap:12px;
}

.wnc-card{
  display:grid;
  grid-template-columns:auto 1fr;
  gap:16px;
  padding:18px;
  cursor:pointer;
  transition:transform .18s ease, border-color .18s ease, box-shadow .18s ease;
}

.wnc-card:hover,
.wnc-card:focus-visible{
  transform:translateY(-2px);
  border-color:rgba(99,102,241,.45);
  box-shadow:0 22px 56px rgba(15,23,42,.12);
}

.wnc-card:focus-visible,
.wnc-back:focus-visible,
.wnc-primary:focus-visible,
.wnc-toolbar button:focus-visible{
  outline:3px solid rgba(79,70,229,.32);
  outline-offset:3px;
}

.wnc-card--unread{
  border-color:rgba(79,70,229,.48);
  background:linear-gradient(180deg,#fff,#eef2ff);
}

.wnc-icon{
  width:46px;
  height:46px;
  display:grid;
  place-items:center;
  border-radius:18px;
  background:#eef2ff;
  font-size:1.35rem;
}

.wnc-cardTop{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
}

.wnc-cardTop strong{
  font-size:1.04rem;
}

.wnc-cardTop small{
  color:#94a3b8;
  font-weight:800;
  white-space:nowrap;
}

.wnc-copy p{
  margin:7px 0 10px;
  color:#475569;
  font-weight:650;
}

.wnc-copy span{
  display:inline-flex;
  padding:6px 10px;
  border-radius:999px;
  background:#f1f5f9;
  color:#334155;
  font-size:.78rem;
  font-weight:900;
}

.wnc-state{
  padding:30px;
  color:#64748b;
  font-weight:900;
}

.wnc-state--error{
  color:#b91c1c;
  background:#fff1f2;
}

@media (max-width: 760px){
  .wnc-page{ padding:14px; }
  .wnc-hero{ align-items:flex-start; flex-direction:column; }
  .wnc-stats{ grid-template-columns:1fr; }
  .wnc-toolbar{ flex-wrap:wrap; }
  .wnc-cardTop{ align-items:flex-start; flex-direction:column; }
}
</style>
