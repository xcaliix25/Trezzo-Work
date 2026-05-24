<template>
  <div class="wnb" data-tm="TM_WORK_NOTIFICATION_BELL_V1">
    <button class="wnb-trigger" type="button" @click="toggle" aria-label="Work upozornění">
      <span class="wnb-icon">🔔</span>
      <span v-if="unreadCount > 0" class="wnb-badge">{{ unreadCountLabel }}</span>
    </button>

    <section v-if="open" class="wnb-popover">
      <header class="wnb-head">
        <div>
          <strong>Upozornění</strong>
          <!-- TM_WORK_NOTIFICATION_CENTER_LINK_V1 -->
          <button class="wnb-centerLink" type="button" @click.stop="goCenter">
            Centrum
          </button>
          <!-- /TM_WORK_NOTIFICATION_CENTER_LINK_V1 -->
          <p>Práce, reakce a odpovědi</p>
        </div>
        <button v-if="unreadCount > 0" type="button" class="wnb-link" @click="markAllRead">
          Označit přečtené
        </button>
      </header>

      <div v-if="loading" class="wnb-state">Načítám upozornění…</div>
      <div v-else-if="error" class="wnb-state wnb-state--error">{{ error }}</div>
      <div v-else-if="!items.length" class="wnb-state">Zatím žádná Work upozornění.</div>

      <button
        v-for="item in items"
        :key="item._id || item.id"
        class="wnb-item"
        :class="{ 'wnb-item--unread': !item.readAt }"
        type="button"
        @click="openItem(item)"
      >
        <span class="wnb-dot" />
        <span class="wnb-copy">
          <strong>{{ item.title || "Work upozornění" }}</strong>
          <small>{{ item.message || "Nová aktivita ve Work vrstvě." }}</small>
        </span>
      </button>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { useRouter } from "vue-router";
import {
  listWorkNotifications,
  markAllWorkNotificationsRead,
  markWorkNotificationRead,
} from "@/lib/work/workNotificationsApi.js";

const router = useRouter();
const open = ref(false);
const loading = ref(false);
const error = ref("");
const items = ref([]);
const unreadCount = ref(0);
let timer = null;

const unreadCountLabel = computed(() => (unreadCount.value > 99 ? "99+" : String(unreadCount.value)));

async function load() {
  loading.value = true;
  error.value = "";

  try {
    const out = await listWorkNotifications({ limit: 30 });
    items.value = Array.isArray(out?.items) ? out.items : [];
    unreadCount.value = Number(out?.unreadCount || 0);
  } catch (e) {
    error.value = e?.message || "Upozornění se nepodařilo načíst.";
  } finally {
    loading.value = false;
  }
}

async function toggle() {
  open.value = !open.value;
  if (open.value) await load();
}

async function markAllRead() {
  try {
    await markAllWorkNotificationsRead();
    await load();
  } catch (e) {
    error.value = e?.message || "Nepodařilo se označit upozornění.";
  }
}


function goCenter() {
  open.value = false;
  router.push("/prace/notifikace").catch(() => {
    try { window.location.assign("/prace/notifikace"); } catch (_) {}
  });
}

async function openItem(item) {
  const id = item?._id || item?.id;
  try {
    if (id && !item.readAt) await markWorkNotificationRead(id);
  } catch (_) {}

  open.value = false;
  const href = String(item?.href || "/work").trim() || "/work";
  router.push(href).catch(() => {
    try {
      window.location.assign(href);
    } catch (_) {}
  });
}

function onDocClick(e) {
  if (!open.value) return;
  const root = e.target?.closest?.(".wnb");
  if (!root) open.value = false;
}

onMounted(() => {
  load();
  timer = window.setInterval(load, 60000);
  document.addEventListener("click", onDocClick);
});

onUnmounted(() => {
  if (timer) window.clearInterval(timer);
  document.removeEventListener("click", onDocClick);
});
</script>

<style scoped>
.wnb {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.wnb-trigger {
  position: relative;
  width: 42px;
  height: 42px;
  border: 1px solid rgba(148, 163, 184, 0.28);
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.72);
  color: #f8fafc;
  cursor: pointer;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.18);
}

.wnb-icon {
  font-size: 18px;
}

.wnb-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  background: #ef4444;
  color: white;
  font-size: 11px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 18px rgba(239, 68, 68, 0.35);
}

.wnb-popover {
  position: absolute;
  right: 0;
  top: calc(100% + 12px);
  z-index: 80;
  width: min(360px, calc(100vw - 24px));
  max-height: 520px;
  overflow: auto;
  padding: 12px;
  border-radius: 24px;
  border: 1px solid rgba(148, 163, 184, 0.26);
  background: rgba(255, 255, 255, 0.96);
  color: #0f172a;
  box-shadow: 0 28px 80px rgba(15, 23, 42, 0.22);
  backdrop-filter: blur(18px);
}


.wnb-centerLink {
  border: 0;
  cursor: pointer;
  padding: 7px 10px;
  border-radius: 999px;
  background: #eef2ff;
  color: #4f46e5;
  font-weight: 900;
  font-size: 0.76rem;
}

.wnb-centerLink:hover {
  background: #e0e7ff;
}

.wnb-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 8px 12px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.2);
}

.wnb-head strong {
  display: block;
  font-size: 15px;
}

.wnb-head p {
  margin: 2px 0 0;
  color: #64748b;
  font-size: 12px;
}

.wnb-link {
  border: 0;
  background: transparent;
  color: #2563eb;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
}

.wnb-state {
  padding: 20px 10px;
  color: #64748b;
  font-size: 13px;
}

.wnb-state--error {
  color: #b91c1c;
}

.wnb-item {
  width: 100%;
  display: grid;
  grid-template-columns: 8px 1fr;
  gap: 10px;
  padding: 12px 8px;
  border: 0;
  border-radius: 16px;
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.wnb-item:hover {
  background: rgba(15, 23, 42, 0.055);
}

.wnb-item--unread {
  background: rgba(37, 99, 235, 0.07);
}

.wnb-dot {
  width: 8px;
  height: 8px;
  margin-top: 5px;
  border-radius: 999px;
  background: transparent;
}

.wnb-item--unread .wnb-dot {
  background: #2563eb;
}

.wnb-copy strong {
  display: block;
  color: #0f172a;
  font-size: 13px;
}

.wnb-copy small {
  display: block;
  margin-top: 3px;
  color: #64748b;
  font-size: 12px;
  line-height: 1.35;
}

@media (max-width: 720px) {
  .wnb-popover {
    right: -72px;
  }
}
</style>
