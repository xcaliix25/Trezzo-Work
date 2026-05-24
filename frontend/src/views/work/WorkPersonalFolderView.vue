<template>
  <main class="wpf-page" data-tm="TM_WORK_PERSONAL_FOLDER_TREZZO_STYLE_V1">
    <section class="wpf-hero">
      <div class="wpf-hero__content">
        <span class="wpf-kicker">Trezzo pracovní prostor</span>
        <h1>Osobní složka</h1>
        <p>
          Soukromé místo pro tvoje pracovní zprávy, životopisy, motivační
          dopisy, průvodní dopisy, odpovědi zaměstnavatelů, uchazeče a uložené
          nabídky.
        </p>
      </div>

      <button class="wpf-primary" type="button" @click="loadFolder">
        Obnovit
      </button>
    </section>

    <section class="wpf-inboxHero">
      <article
        v-for="card in summaryCards"
        :key="card.key"
        class="wpf-signal"
        :class="{ 'wpf-signal--active': activeTab === card.key }"
        @click="activeTab = card.key"
      >
        <span class="wpf-signal__icon">{{ card.icon }}</span>
        <div>
          <strong>{{ card.title }}</strong>
          <small>{{ card.text }}</small>
        </div>
        <b>{{ card.count }}</b>
      </article>
    </section>

    <section class="wpf-shell">
      <nav class="wpf-rail" aria-label="Osobní složka">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          class="wpf-railItem"
          :class="{ 'wpf-railItem--active': activeTab === tab.key }"
          type="button"
          @click="activeTab = tab.key"
        >
          <span>{{ tab.icon }}</span>
          <strong>{{ tab.label }}</strong>
          <small>{{ countFor(tab.key) }}</small>
        </button>
      </nav>

      <section class="wpf-content">
        <div class="wpf-contentHead">
          <div>
            <span class="wpf-kicker">Aktuální výběr</span>
            <h2>{{ activeTitle }}</h2>
          </div>
          <span class="wpf-pill">{{
            loading ? "Načítám…" : "Připraveno"
          }}</span>
        </div>

        <div v-if="error" class="wpf-empty wpf-empty--error">
          {{ error }}
        </div>

        <div v-else-if="loading" class="wpf-empty">Načítám osobní složku…</div>

        <div v-else-if="filteredItems.length === 0" class="wpf-empty">
          <strong>Zatím tu nic není.</strong>
          <span>
            Jakmile přijde odpověď z práce, uchazeč pošle CV, nebo uložíš dopis
            či nabídku, objeví se přesně tady.
          </span>
        </div>

        <div v-else class="wpf-feed">
          <article
            v-for="item in filteredItems"
            :key="itemKey(item)"
            class="wpf-thread"
          >
            <div class="wpf-thread__icon">{{ iconFor(item.type, item) }}</div>

            <div class="wpf-thread__body">
              <strong>{{ item.title || "Pracovní položka" }}</strong>
              <span>{{ metaFor(item) }}</span>
              <p v-if="item.description || item.message">
                {{ item.description || item.message }}
              </p>
              <!-- TM_WORK_PERSONAL_FOLDER_CANDIDATE_RESPONSE_DISPLAY_V1 -->
              <div
                v-if="candidateResponseMessage(item)"
                class="wpf-responsePreview"
              >
                <strong>{{ candidateResponseTitle(item) }}</strong>
                <span>{{ candidateResponseMessage(item) }}</span>
              </div>
              <!-- /TM_WORK_PERSONAL_FOLDER_CANDIDATE_RESPONSE_DISPLAY_V1 -->
            </div>

            <div class="wpf-actions">
              <button
                v-if="canMessage(item)"
                class="wpf-message"
                type="button"
                @click="openMessage(item)"
              >
                💬 Zpráva
              </button>

              <button
                v-if="item._id || item.id"
                class="wpf-open"
                type="button"
                @click="openItem(item)"
              >
                Otevřít
              </button>
              <button
                v-if="
                  bucketFor(item.type, item) === 'my_jobs' &&
                  item.status !== 'active'
                "
                class="wpf-message"
                type="button"
                @click="updateEmployerJobStatus(item, 'active')"
              >
                Aktivovat
              </button>

              <button
                v-if="
                  bucketFor(item.type, item) === 'my_jobs' &&
                  item.status !== 'closed'
                "
                class="wpf-delete"
                type="button"
                @click="updateEmployerJobStatus(item, 'closed')"
              >
                Uzavřít
              </button>
              <!-- TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_UI_V2 -->
              <button
                v-if="canEmployerRespond(item)"
                class="wpf-message"
                type="button"
                @click="openEmployerResponse(item)"
              >
                ✉️ Odpovědět
              </button>
              <!-- /TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_UI_V2 -->

              <button
                v-if="
                  (item._id || item.id) &&
                  bucketFor(item.type, item) !== 'my_jobs'
                "
                class="wpf-delete"
                type="button"
                data-tm="TM_WORK_PERSONAL_FOLDER_DELETE_BUTTON_V1"
                @click="deletePersonalDocument(item)"
              >
                Smazat
              </button>
            </div>
          </article>
        </div>
      </section>
    </section>
    <!-- TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_MODAL_V2 -->
    <section
      v-if="responsePanel.open"
      class="wpf-responseOverlay"
      role="dialog"
      aria-modal="true"
      aria-label="Odpověď uchazeči"
    >
      <form class="wpf-responseCard" @submit.prevent="sendEmployerResponse">
        <header>
          <span class="wpf-kicker">Odpověď uchazeči</span>
          <h3>{{ responsePanel.title || "Reakce uchazeče" }}</h3>
          <p>
            {{
              responsePanel.meta ||
              "Zpráva se uloží k reakci a odešle uchazeči."
            }}
          </p>
        </header>

        <label class="wpf-responseField">
          <span>Stav reakce</span>
          <select v-model="responsePanel.status">
            <option value="replied">Odpovězeno</option>
            <option value="accepted">Přijato</option>
            <option value="rejected">Zamítnuto</option>
          </select>
        </label>

        <label class="wpf-responseField">
          <span>Zpráva pro uchazeče</span>
          <textarea
            v-model.trim="responsePanel.message"
            rows="7"
            maxlength="50000"
            required
            placeholder="Napiš uchazeči odpověď, další postup, termín pohovoru nebo důvod zamítnutí…"
          ></textarea>
        </label>

        <div
          v-if="responsePanel.error"
          class="wpf-responseNotice wpf-responseNotice--error"
        >
          {{ responsePanel.error }}
        </div>
        <div
          v-if="responsePanel.success"
          class="wpf-responseNotice wpf-responseNotice--success"
        >
          {{ responsePanel.success }}
        </div>

        <div class="wpf-responseActions">
          <button
            class="wpf-open"
            type="submit"
            :disabled="responsePanel.sending"
          >
            {{ responsePanel.sending ? "Odesílám…" : "Odeslat odpověď" }}
          </button>
          <button
            class="wpf-delete"
            type="button"
            :disabled="responsePanel.sending"
            @click="closeEmployerResponse"
          >
            Zavřít
          </button>
        </div>
      </form>
    </section>
    <!-- /TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_MODAL_V2 -->
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const loading = ref(false);
const error = ref("");
const activeTab = ref("inbox");
const items = ref([]);

/* TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_STATE_V2 */
const responsePanel = ref({
  open: false,
  sending: false,
  itemId: "",
  title: "",
  meta: "",
  status: "replied",
  message: "",
  error: "",
  success: "",
});
/* /TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_STATE_V2 */

const tabs = [
  { key: "inbox", icon: "📬", label: "Odpovědi z prací" },
  { key: "applications", icon: "🧾", label: "Moje reakce" },
  { key: "employer", icon: "🏢", label: "Uchazeči" },
  /* TM_WORK_PERSONAL_FOLDER_EMPLOYER_JOBS_V2 */
  { key: "my_jobs", icon: "📣", label: "Moje pracovní nabídky" },
  /* /TM_WORK_PERSONAL_FOLDER_EMPLOYER_JOBS_V2 */
  { key: "cv", icon: "📄", label: "Životopisy" },
  { key: "letters", icon: "✉️", label: "Dopisy" },
  { key: "saved", icon: "💼", label: "Uložené nabídky" },
  { key: "other", icon: "🗂️", label: "Podklady" },
];

const summaryCards = computed(() => [
  {
    key: "inbox",
    icon: "📬",
    title: "Ozvali se ti?",
    text: "Odpovědi zaměstnavatelů a výsledky výběru.",
    count: countFor("inbox"),
  },
  {
    key: "employer",
    icon: "🏢",
    title: "Reakce uchazečů",
    text: "Lidé, kteří psali na tvoje nabídky.",
    count: countFor("employer"),
  },
  {
    key: "my_jobs",
    icon: "📣",
    title: "Moje nabídky",
    text: "Aktivní, drafty a uzavřené pracovní inzeráty.",
    count: countFor("my_jobs"),
  },
  {
    key: "applications",
    icon: "🧾",
    title: "Moje odpovědi",
    text: "Kam jsi psal a jaké dokumenty jsi poslal.",
    count: countFor("applications"),
  },
]);

const activeTitle = computed(() => {
  return (
    tabs.find((tab) => tab.key === activeTab.value)?.label || "Osobní složka"
  );
});

const filteredItems = computed(() => {
  return items.value.filter(
    (item) => bucketFor(item.type, item) === activeTab.value,
  );
});

function bucketFor(type, item = null) {
  const key = String(type || "").trim();
  const direction = String(item?.direction || "").trim();
  const workKind = String(item?.__tmWorkKind || "").trim();

  if (workKind === "employer_job") return "my_jobs";
  /* TM_WORK_PERSONAL_FOLDER_FETCH_APPLICANTS_V2 */
  if (workKind === "employer_application") return "employer";
  /* /TM_WORK_PERSONAL_FOLDER_FETCH_APPLICANTS_V2 */

  if (direction === "candidate_to_employer") return "applications";
  if (direction === "employer_to_candidate") return "inbox";

  if (
    ["employer_reply", "employer_message", "job_response", "inbox"].includes(
      key,
    )
  )
    return "inbox";
  if (["application", "my_application", "sent_application"].includes(key))
    return "applications";
  if (["candidate_reply", "candidate_application", "employer"].includes(key))
    return "employer";
  if (["cv", "resume"].includes(key)) return "cv";
  if (["motivation_letter", "cover_letter", "letter"].includes(key))
    return "letters";
  if (["job_offer", "saved_job", "saved_offer"].includes(key)) return "saved";

  return "other";
}

function countFor(bucket) {
  return items.value.filter((item) => bucketFor(item.type, item) === bucket)
    .length;
}

function iconFor(type, item = null) {
  return tabs.find((tab) => tab.key === bucketFor(type, item))?.icon || "📁";
}

function itemKey(item) {
  return String(
    item?._id || item?.id || item?.slug || item?.title || Math.random(),
  );
}

function metaFor(item) {
  const parts = [];
  if (item.company || item.employerName)
    parts.push(item.company || item.employerName);
  if (item.jobTitle) parts.push(item.jobTitle);
  if (item.__tmWorkKind === "employer_job" && item.status)
    parts.push(statusLabel(item.status));

  const dateRaw =
    item.updatedAt || item.createdAt || item.sentAt || item.receivedAt;
  if (dateRaw) {
    try {
      parts.push(
        new Intl.DateTimeFormat("cs-CZ", {
          dateStyle: "medium",
          timeStyle: "short",
        }).format(new Date(dateRaw)),
      );
    } catch {}
  }

  return parts.join(" · ") || "Pracovní položka";
}

function normalizeEmployerJob(raw = {}) {
  const id = String(raw?._id || raw?.id || "").trim();
  return {
    ...raw,
    _id: id,
    id,
    __tmWorkKind: "employer_job",
    type: "employer_job",
    title: String(raw?.title || "Pracovní nabídka").trim(),
    company: String(raw?.company || "Moje firma").trim(),
    description: String(raw?.description || "").trim(),
    jobTitle: String(raw?.title || "").trim(),
    status: String(raw?.status || "active").trim(),
  };
}

function statusLabel(status = "") {
  const key = String(status || "")
    .trim()
    .toLowerCase();
  if (key === "active") return "Aktivní";
  if (key === "draft") return "Draft";
  if (key === "closed") return "Uzavřená";
  if (key === "sent") return "Odesláno";
  if (key === "viewed") return "Zobrazeno";
  if (key === "replied") return "Odpovězeno";
  if (key === "accepted") return "Přijato";
  if (key === "rejected") return "Zamítnuto";
  if (key === "archived") return "Archivováno";
  return key || "Bez stavu";
}

/* TM_WORK_PERSONAL_FOLDER_CANDIDATE_RESPONSE_DISPLAY_V1 */
function candidateResponseMessage(item = {}) {
  return String(
    item?.employerResponseMessage ||
      item?.responseMessage ||
      item?.content?.employerResponseMessage ||
      "",
  ).trim();
}

function candidateResponseTitle(item = {}) {
  const status = statusLabel(item?.status || "");
  const dateRaw = item?.employerRespondedAt || "";
  if (!dateRaw)
    return "Odpověď zaměstnavatele" + (status ? " · " + status : "");

  try {
    const date = new Intl.DateTimeFormat("cs-CZ", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(dateRaw));
    return "Odpověď zaměstnavatele · " + status + " · " + date;
  } catch (_) {
    return "Odpověď zaměstnavatele" + (status ? " · " + status : "");
  }
}
/* /TM_WORK_PERSONAL_FOLDER_CANDIDATE_RESPONSE_DISPLAY_V1 */

/* TM_WORK_PERSONAL_FOLDER_FETCH_APPLICANTS_FN_V1 */
function normalizeEmployerApplication(raw = {}, job = {}) {
  const id = String(raw?._id || raw?.id || "").trim();
  const jobTitle = String(
    raw?.jobTitle || raw?.content?.jobTitle || job?.title || "Reakce uchazeče",
  ).trim();
  const company = String(
    raw?.company || raw?.content?.company || job?.company || "",
  ).trim();

  return {
    ...raw,
    _id: id,
    id,
    __tmWorkKind: "employer_application",
    type: "candidate_application",
    direction: "candidate_to_employer",
    title: String(raw?.title || jobTitle || "Reakce uchazeče").trim(),
    jobTitle,
    company,
    description: String(
      raw?.message || raw?.plainText || raw?.description || "",
    ).trim(),
    message: String(raw?.message || raw?.plainText || "").trim(),
    employerUserId: String(
      raw?.employerUserId || job?.employerUserId || "",
    ).trim(),
    candidateUserId: String(raw?.candidateUserId || "").trim(),
    candidateEmail: String(raw?.candidateEmail || "").trim(),
    status: String(raw?.status || "sent").trim(),
  };
}

async function fetchEmployerApplicationsForJobs(jobs = []) {
  const out = [];
  const list = Array.isArray(jobs) ? jobs : [];

  for (const job of list) {
    const jobId = String(job?._id || job?.id || "").trim();
    if (!jobId) continue;

    try {
      const res = await fetch(
        `/api/work/jobs/${encodeURIComponent(jobId)}/applications`,
        {
          method: "GET",
          credentials: "include",
          headers: { Accept: "application/json" },
        },
      );

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok === false) continue;

      const apps = Array.isArray(data?.items)
        ? data.items
        : Array.isArray(data?.data?.items)
          ? data.data.items
          : [];

      for (const app of apps) {
        const normalized = normalizeEmployerApplication(app, data?.job || job);
        if (normalized.id) out.push(normalized);
      }
    } catch (_) {}
  }

  return out;
}
/* /TM_WORK_PERSONAL_FOLDER_FETCH_APPLICANTS_FN_V1 */

async function fetchEmployerJobs() {
  const res = await fetch("/api/work/jobs/me", {
    method: "GET",
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.ok === false) {
    throw new Error(
      data?.error?.message || data?.message || `HTTP ${res.status}`,
    );
  }

  const list = Array.isArray(data?.items)
    ? data.items
    : Array.isArray(data?.data?.items)
      ? data.data.items
      : [];

  return list.map(normalizeEmployerJob).filter((item) => item.id);
}

async function loadFolder() {
  loading.value = true;
  error.value = "";

  try {
    const [documentsResult, jobsResult] = await Promise.allSettled([
      fetch("/api/work/personal-documents/me", {
        method: "GET",
        credentials: "include",
        headers: { Accept: "application/json" },
      }),
      fetchEmployerJobs(),
    ]);

    let docs = [];
    if (documentsResult.status === "fulfilled") {
      const res = documentsResult.value;
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok === false) {
        throw new Error(
          data?.error?.message || data?.message || `HTTP ${res.status}`,
        );
      }
      docs = Array.isArray(data?.items)
        ? data.items
        : Array.isArray(data?.data?.items)
          ? data.data.items
          : [];
    }

    const employerJobs =
      jobsResult.status === "fulfilled" ? jobsResult.value : [];
    /* TM_WORK_PERSONAL_FOLDER_FETCH_APPLICANTS_V2 */
    const employerApplications =
      await fetchEmployerApplicationsForJobs(employerJobs);
    items.value = [...employerJobs, ...employerApplications, ...docs];
    /* /TM_WORK_PERSONAL_FOLDER_FETCH_APPLICANTS_V2 */
  } catch (e) {
    items.value = [];
    error.value = String(e?.message || "Osobní složku se nepodařilo načíst.");
  } finally {
    loading.value = false;
  }
}

function peerUserIdFor(item) {
  const direction = String(item?.direction || "").trim();
  if (direction === "candidate_to_employer")
    return String(item?.employerUserId || "").trim();
  if (direction === "employer_to_candidate")
    return String(item?.candidateUserId || "").trim();
  return String(item?.employerUserId || item?.candidateUserId || "").trim();
}

function canMessage(item) {
  return !!peerUserIdFor(item);
}

async function openMessage(item) {
  const recipientId = peerUserIdFor(item);
  if (!recipientId) return;

  try {
    const res = await fetch("/api/chat/conversations/open", {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ recipientId }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(
        data?.error?.message || data?.message || `HTTP ${res.status}`,
      );
    }

    const cid = String(
      data?.conversation?._id ||
        data?.conversation?.id ||
        data?.item?._id ||
        data?.item?.id ||
        "",
    ).trim();

    if (!cid) throw new Error("CHAT_OPEN_NO_CONVERSATION_ID");

    router.push({ path: "/prace/zpravy", query: { cid } }).catch(() => {});
  } catch (e) {
    error.value = String(e?.message || "Konverzaci se nepodařilo otevřít.");
  }
}

/* TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_FN_V2 */
function canEmployerRespond(item = {}) {
  return (
    bucketFor(item?.type, item) === "employer" &&
    String(item?.direction || "").trim() === "candidate_to_employer" &&
    !!String(item?._id || item?.id || "").trim()
  );
}

function openEmployerResponse(item = {}) {
  const id = String(item?._id || item?.id || "").trim();
  if (!id) return;

  responsePanel.value = {
    open: true,
    sending: false,
    itemId: id,
    title: String(item?.jobTitle || item?.title || "Reakce uchazeče").trim(),
    meta: metaFor(item),
    status: "replied",
    message: "",
    error: "",
    success: "",
  };
}

function closeEmployerResponse() {
  if (responsePanel.value.sending) return;
  responsePanel.value.open = false;
}

async function sendEmployerResponse() {
  const id = String(responsePanel.value.itemId || "").trim();
  const message = String(responsePanel.value.message || "").trim();
  const status = String(responsePanel.value.status || "replied").trim();

  responsePanel.value.error = "";
  responsePanel.value.success = "";

  if (!id) {
    responsePanel.value.error = "Chybí ID reakce uchazeče.";
    return;
  }

  if (!message) {
    responsePanel.value.error = "Napiš zprávu pro uchazeče.";
    return;
  }

  responsePanel.value.sending = true;

  try {
    const res = await fetch(
      `/api/work/personal-documents/${encodeURIComponent(id)}/response`,
      {
        method: "PATCH",
        credentials: "include",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status, responseMessage: message }),
      },
    );

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(
        data?.error?.message || data?.message || `HTTP ${res.status}`,
      );
    }

    responsePanel.value.success = "Odpověď byla odeslána uchazeči.";
    responsePanel.value.message = "";
    await loadFolder();
  } catch (e) {
    responsePanel.value.error = String(
      e?.message || "Odpověď se nepodařilo odeslat.",
    );
  } finally {
    responsePanel.value.sending = false;
  }
}
/* /TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_FN_V2 */

async function updateEmployerJobStatus(item, status) {
  const id = String(item?._id || item?.id || "").trim();
  if (!id) return;

  try {
    const res = await fetch(`/api/work/jobs/${encodeURIComponent(id)}/status`, {
      method: "PATCH",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(
        data?.error?.message || data?.message || `HTTP ${res.status}`,
      );
    }

    const updated = normalizeEmployerJob(data?.item || { ...item, status });
    items.value = items.value.map((x) => {
      const xid = String(x?._id || x?.id || "").trim();
      return xid && xid === id ? updated : x;
    });
  } catch (e) {
    error.value = String(e?.message || "Stav nabídky se nepodařilo změnit.");
  }
}

async function deletePersonalDocument(item) {
  // TM_WORK_PERSONAL_FOLDER_DELETE_FN_V1
  const id = String(item?._id || item?.id || "").trim();
  if (!id) return;

  const title = String(item?.title || "tento dokument").trim();
  const ok = window.confirm(`Opravdu smazat „${title}“ z osobní složky?`);
  if (!ok) return;

  try {
    const res = await fetch(
      `/api/work/personal-documents/${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        credentials: "include",
        headers: { Accept: "application/json" },
      },
    );

    const data = await res.json().catch(() => ({}));

    if (!res.ok || data?.ok === false) {
      throw new Error(
        data?.error?.message || data?.message || `HTTP ${res.status}`,
      );
    }

    items.value = items.value.filter(
      (x) => String(x?._id || x?.id || "") !== id,
    );
  } catch (e) {
    error.value = String(e?.message || "Dokument se nepodařilo smazat.");
  }
}

async function openItem(item) {
  // TM_WORK_PERSONAL_FOLDER_OPEN_CV_EDITOR_V2
  const id = String(item?._id || item?.id || "").trim();
  if (!id) return;

  const bucket = bucketFor(item?.type, item);
  if (bucket === "my_jobs") {
    router
      .push({ path: `/prace/nabidky/${encodeURIComponent(id)}` })
      .catch(() => {});
    return;
  }

  if (bucket === "cv") {
    try {
      // TM_WORK_PERSONAL_FOLDER_NO_DETAIL_FETCH_V1
      // Backend zatím nemá GET /api/work/personal-documents/:id.
      // CV otevíráme z itemu načteného přes /me, bez zbytečného 404 v konzoli.
      const fullItem = item;

      const content =
        fullItem?.content && typeof fullItem.content === "object"
          ? fullItem.content
          : item?.content && typeof item.content === "object"
            ? item.content
            : {};

      const template =
        String(
          fullItem?.templateId ||
            item?.templateId ||
            content?.template ||
            "it-pro",
        ).trim() || "it-pro";

      const form = {
        fullName: String(content?.fullName || ""),
        role: String(content?.role || ""),
        email: String(content?.email || ""),
        phone: String(content?.phone || ""),
        location: String(content?.location || ""),
        website: String(content?.website || ""),
        birthDate: String(content?.birthDate || ""),
        drivingLicense: String(content?.drivingLicense || ""),
        address: String(content?.address || ""),
        postalCode: String(content?.postalCode || ""),
        nationality: String(content?.nationality || ""),
        availability: String(content?.availability || ""),
        contractType: String(content?.contractType || ""),
        salaryExpectation: String(content?.salaryExpectation || ""),
        summary: String(
          content?.summary || fullItem?.description || item?.description || "",
        ),
        skills: String(content?.skills || ""),
        experience: String(content?.experience || ""),
        education: String(content?.education || ""),
        languages: String(content?.languages || ""),
        references: String(content?.references || ""),
        interests: String(content?.interests || ""),
        hardSkills: String(content?.hardSkills || ""),
        softSkills: String(content?.softSkills || ""),
        certifications: String(content?.certifications || ""),
        projects: String(content?.projects || ""),
        achievements: String(content?.achievements || ""),
        photoDataUrl: String(content?.photoDataUrl || ""),
        photoZoom: Number(content?.photoZoom || 1),
        photoX: Number(content?.photoX || 0),
        photoY: Number(content?.photoY || 0),
      };

      // TM_WORK_PERSONAL_FOLDER_CV_STORAGE_SAFE_V1
      const safeFormForStorage = {
        ...form,
        photoDataUrl: "",
      };

      // TM_WORK_PERSONAL_FOLDER_CV_PHOTO_SESSION_V1
      try {
        if (form.photoDataUrl) {
          window.sessionStorage.setItem(
            "trezzo_cv_photo_restore_v1",
            JSON.stringify({
              sourceDocumentId: id,
              photoDataUrl: String(form.photoDataUrl || ""),
              photoZoom: Number(form.photoZoom || 1),
              photoX: Number(form.photoX || 0),
              photoY: Number(form.photoY || 0),
              savedAt: new Date().toISOString(),
            }),
          );
        } else {
          window.sessionStorage.removeItem("trezzo_cv_photo_restore_v1");
        }
      } catch (_) {}

      window.localStorage.setItem(
        "trezzo_cv_autosave_v1",
        JSON.stringify({
          template,
          mobileStep: "form",
          form: safeFormForStorage,
          sourceDocumentId: id,
          savedAt: new Date().toISOString(),
        }),
      );

      window.localStorage.setItem(
        "trezzo_cv",
        JSON.stringify({ template, form: safeFormForStorage }),
      );
    } catch (e) {
      error.value = String(
        e?.message || "Životopis se nepodařilo otevřít v editoru.",
      );
      return;
    }

    router.push("/prace/cv").catch(() => {});
    return;
  }

  window.open(
    `/api/work/personal-documents/${encodeURIComponent(id)}/download`,
    "_blank",
    "noopener",
  );
}

onMounted(loadFolder);
</script>

<style scoped>
.wpf-page {
  min-height: 100%;
  padding: 24px;
  color: #e5e7eb;
  background:
    radial-gradient(
      circle at 16% 0%,
      rgba(59, 130, 246, 0.22),
      transparent 34%
    ),
    radial-gradient(circle at 90% 8%, rgba(168, 85, 247, 0.2), transparent 34%),
    linear-gradient(135deg, #07111f 0%, #0b1020 48%, #120b24 100%);
}

.wpf-hero,
.wpf-inboxHero,
.wpf-shell {
  width: min(100%, 1180px);
  margin-inline: auto;
}

.wpf-hero {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 16px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 34px;
  background:
    linear-gradient(145deg, rgba(15, 23, 42, 0.82), rgba(30, 41, 59, 0.52)),
    radial-gradient(circle at 20% 0%, rgba(96, 165, 250, 0.18), transparent 36%);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.28);
}

.wpf-kicker {
  display: inline-flex;
  margin-bottom: 8px;
  color: #93c5fd;
  font-size: 0.78rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.wpf-hero h1,
.wpf-contentHead h2 {
  margin: 0;
  color: #f8fafc;
}

.wpf-hero h1 {
  font-size: clamp(2.2rem, 4.4vw, 4.2rem);
  letter-spacing: -0.06em;
}

.wpf-hero p {
  max-width: 760px;
  margin: 10px 0 0;
  color: rgba(226, 232, 240, 0.76);
  line-height: 1.6;
}

.wpf-primary,
.wpf-delete {
  /* TM_WORK_PERSONAL_FOLDER_DELETE_CSS_V1 */
  border: 1px solid rgba(248, 113, 113, 0.28);
  border-radius: 999px;
  padding: 10px 13px;
  color: #fecaca;
  background: rgba(127, 29, 29, 0.24);
  font-weight: 800;
  cursor: pointer;
  transition:
    transform 0.16s ease,
    border-color 0.16s ease,
    background 0.16s ease;
}

.wpf-delete:hover {
  transform: translateY(-1px);
  border-color: rgba(248, 113, 113, 0.5);
  background: rgba(153, 27, 27, 0.34);
}

.wpf-open {
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  padding: 11px 16px;
  color: #fff;
  background: linear-gradient(
    135deg,
    rgba(59, 130, 246, 0.92),
    rgba(99, 102, 241, 0.86)
  );
  font-weight: 900;
  cursor: pointer;
}

.wpf-inboxHero {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 16px;
}

.wpf-signal {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 26px;
  background: rgba(15, 23, 42, 0.58);
  cursor: pointer;
  transition:
    transform 0.16s ease,
    background 0.16s ease,
    border-color 0.16s ease;
}

.wpf-signal:hover,
.wpf-signal--active {
  transform: translateY(-2px);
  border-color: rgba(96, 165, 250, 0.34);
  background: rgba(30, 41, 59, 0.72);
}

.wpf-signal__icon {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 18px;
  background: rgba(96, 165, 250, 0.16);
}

.wpf-signal strong,
.wpf-thread strong {
  display: block;
  color: #f8fafc;
}

.wpf-signal small,
.wpf-thread span,
.wpf-thread p,
.wpf-empty span {
  color: rgba(226, 232, 240, 0.68);
  line-height: 1.45;
}

.wpf-signal b {
  color: #bfdbfe;
  font-size: 1.25rem;
}

.wpf-shell {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 16px;
}

.wpf-rail,
.wpf-content {
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 30px;
  background: rgba(15, 23, 42, 0.58);
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.2);
}

.wpf-rail {
  padding: 12px;
}

.wpf-railItem {
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 10px;
  padding: 12px;
  border: 0;
  border-radius: 20px;
  color: rgba(226, 232, 240, 0.78);
  background: transparent;
  text-align: left;
  cursor: pointer;
}

.wpf-railItem--active {
  color: #fff;
  background: linear-gradient(
    135deg,
    rgba(59, 130, 246, 0.26),
    rgba(99, 102, 241, 0.16)
  );
}

.wpf-content {
  padding: 16px;
}

.wpf-contentHead {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.wpf-pill {
  padding: 8px 11px;
  border-radius: 999px;
  color: #bfdbfe;
  background: rgba(59, 130, 246, 0.14);
  font-size: 0.82rem;
  font-weight: 900;
}

.wpf-empty {
  display: grid;
  gap: 5px;
  padding: 18px;
  border-radius: 22px;
  color: rgba(226, 232, 240, 0.78);
  background: rgba(2, 6, 23, 0.36);
}

.wpf-empty strong {
  color: #f8fafc;
}

.wpf-empty--error {
  color: #fecaca;
}

.wpf-feed {
  display: grid;
  gap: 10px;
}

.wpf-thread {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 13px;
  border-radius: 22px;
  background: rgba(2, 6, 23, 0.34);
}

.wpf-thread__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 17px;
  background: rgba(96, 165, 250, 0.16);
}

.wpf-thread__body {
  min-width: 0;
}

.wpf-thread__body strong,
.wpf-thread__body span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wpf-thread__body p {
  margin: 5px 0 0;
}

/* TM_WORK_PERSONAL_FOLDER_CANDIDATE_RESPONSE_DISPLAY_V1 */
.wpf-responsePreview {
  margin-top: 10px;
  padding: 12px 14px;
  border: 1px solid rgba(34, 197, 94, 0.24);
  border-radius: 18px;
  background: rgba(20, 83, 45, 0.18);
  display: grid;
  gap: 5px;
}

.wpf-responsePreview strong {
  color: #bbf7d0;
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: normal;
}

.wpf-responsePreview span {
  color: #ecfdf5;
  white-space: pre-line;
  line-height: 1.45;
  font-weight: 750;
}
/* /TM_WORK_PERSONAL_FOLDER_CANDIDATE_RESPONSE_DISPLAY_V1 */

/* TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_STYLE_V2 */
.wpf-responseOverlay {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 18px;
  background: rgba(2, 6, 23, 0.58);
  backdrop-filter: blur(14px);
}

.wpf-responseCard {
  width: min(100%, 620px);
  display: grid;
  gap: 16px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 28px;
  padding: 24px;
  background: linear-gradient(
    180deg,
    rgba(15, 23, 42, 0.98),
    rgba(15, 23, 42, 0.92)
  );
  box-shadow: 0 28px 90px rgba(0, 0, 0, 0.38);
}

.wpf-responseCard h3 {
  margin: 8px 0 8px;
  color: #f8fafc;
  font-size: 28px;
  line-height: 1.05;
  letter-spacing: -0.04em;
}

.wpf-responseCard p {
  margin: 0;
  color: rgba(226, 232, 240, 0.72);
  line-height: 1.5;
  font-weight: 700;
}

.wpf-responseField {
  display: grid;
  gap: 8px;
}

.wpf-responseField span {
  color: #bfdbfe;
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.wpf-responseField select,
.wpf-responseField textarea {
  width: 100%;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 18px;
  padding: 14px 16px;
  background: rgba(15, 23, 42, 0.72);
  color: #f8fafc;
  font: inherit;
  outline: none;
}

.wpf-responseField textarea {
  resize: vertical;
  min-height: 150px;
}

.wpf-responseNotice {
  border-radius: 16px;
  padding: 12px 14px;
  font-weight: 850;
}

.wpf-responseNotice--error {
  color: #fecaca;
  background: rgba(127, 29, 29, 0.28);
  border: 1px solid rgba(248, 113, 113, 0.28);
}

.wpf-responseNotice--success {
  color: #bbf7d0;
  background: rgba(20, 83, 45, 0.28);
  border: 1px solid rgba(74, 222, 128, 0.28);
}

.wpf-responseActions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-end;
}
/* /TM_WORK_PERSONAL_FOLDER_EMPLOYER_RESPONSE_STYLE_V2 */

.wpf-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.wpf-message {
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  padding: 11px 16px;
  color: #fff;
  background: linear-gradient(
    135deg,
    rgba(34, 197, 94, 0.92),
    rgba(20, 184, 166, 0.86)
  );
  font-weight: 900;
  cursor: pointer;
}

.wpf-open {
  background: rgba(255, 255, 255, 0.08);
}

@media (max-width: 860px) {
  .wpf-page {
    padding: 14px;
  }

  .wpf-hero,
  .wpf-shell {
    grid-template-columns: 1fr;
  }

  .wpf-hero {
    display: grid;
  }

  .wpf-inboxHero {
    grid-template-columns: 1fr;
  }
}

/* TM_WORK_PERSONAL_FOLDER_WORK_LIGHT_DESIGN_V1 */
.wpf-page {
  min-height: 100vh !important;
  padding: 28px !important;
  color: #0f172a !important;
  background:
    radial-gradient(
      circle at 14% 0%,
      rgba(14, 165, 233, 0.14),
      transparent 30%
    ),
    radial-gradient(circle at 90% 6%, rgba(59, 130, 246, 0.1), transparent 34%),
    linear-gradient(180deg, #f8fbff 0%, #eef4fb 52%, #f8fafc 100%) !important;
}

.wpf-hero,
.wpf-inboxHero,
.wpf-shell {
  width: min(100%, 1240px) !important;
}

.wpf-hero,
.wpf-signal,
.wpf-rail,
.wpf-content,
.wpf-thread,
.wpf-empty,
.wpf-responseCard {
  border: 1px solid rgba(15, 23, 42, 0.08) !important;
  background: rgba(255, 255, 255, 0.86) !important;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.08) !important;
  color: #0f172a !important;
}

.wpf-hero {
  border-radius: 36px !important;
  padding: 32px !important;
}

.wpf-kicker,
.wpf-responseField span {
  color: #2563eb !important;
}

.wpf-hero h1,
.wpf-contentHead h2,
.wpf-signal strong,
.wpf-thread strong,
.wpf-empty strong,
.wpf-responseCard h3 {
  color: #06111f !important;
}

.wpf-hero p,
.wpf-signal small,
.wpf-thread span,
.wpf-thread p,
.wpf-empty span,
.wpf-responseCard p {
  color: #64748b !important;
}

.wpf-signal:hover,
.wpf-signal--active,
.wpf-railItem--active {
  border-color: rgba(37, 99, 235, 0.2) !important;
  background: linear-gradient(
    135deg,
    rgba(239, 246, 255, 0.98),
    rgba(255, 255, 255, 0.92)
  ) !important;
}

.wpf-railItem {
  color: #475569 !important;
}

.wpf-pill,
.wpf-signal b {
  color: #2563eb !important;
  background: #eff6ff !important;
}

.wpf-thread__icon,
.wpf-signal__icon {
  background: #eff6ff !important;
}

.wpf-open,
.wpf-primary {
  border: 1px solid rgba(15, 23, 42, 0.08) !important;
  color: #0f172a !important;
  background: #fff !important;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08) !important;
}

.wpf-message {
  border: 0 !important;
  color: #fff !important;
  background: linear-gradient(135deg, #2563eb, #0ea5e9) !important;
  box-shadow: 0 14px 34px rgba(37, 99, 235, 0.22) !important;
}

.wpf-delete {
  color: #b91c1c !important;
  background: #fff1f2 !important;
  border-color: rgba(225, 29, 72, 0.14) !important;
}

.wpf-responseOverlay {
  background: rgba(248, 250, 252, 0.68) !important;
}

.wpf-responseField select,
.wpf-responseField textarea {
  background: #fff !important;
  color: #0f172a !important;
  border-color: rgba(15, 23, 42, 0.12) !important;
}
/* /TM_WORK_PERSONAL_FOLDER_WORK_LIGHT_DESIGN_V1 */
</style>
