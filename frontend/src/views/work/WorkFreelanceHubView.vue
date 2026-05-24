<template>
  <section class="wf-app">
    <aside class="wf-side">
      <div class="wf-side__brand">
        <div class="wf-side__eyebrow">💼 Práce & freelance</div>
      </div>

      <nav class="wf-side__nav">
        <button
          type="button"
          class="wf-side__navItem is-active"
          @click="goToWorkHub()"
        >
          <span class="wf-side__navIcon">🏠</span>
          <span class="wf-side__navText">
            <strong>Přehled</strong>
          </span>
        </button>

        <button
          type="button"
          class="wf-side__navItem"
          :class="{ 'is-active': activeMode === 'job-offer' }"
          @click="goToWorkCreate('job-offer')"
        >
          <span class="wf-side__navIcon">💼</span>
          <span class="wf-side__navText">
            <strong>Nabídka práce</strong>
            <small>Najdu zaměstnance</small>
          </span>
        </button>

        <button
          type="button"
          class="wf-side__navItem"
          :class="{ 'is-active': activeMode === 'job-demand' }"
          @click="goToWorkCreate('job-demand')"
        >
          <span class="wf-side__navIcon">🔎</span>
          <span class="wf-side__navText">
            <strong>Poptávka práce</strong>
            <small>Hledám práci</small>
          </span>
        </button>

        <button
          type="button"
          class="wf-side__navItem"
          :class="{ 'is-active': activeMode === 'freelance-offer' }"
          @click="goToWorkCreate('freelance-offer')"
        >
          <span class="wf-side__navIcon">🧩</span>
          <span class="wf-side__navText">
            <strong>Freelance zakázky</strong>
            <small>Projekty a spolupráce</small>
          </span>
        </button>

        <button
          type="button"
          class="wf-side__navItem"
          :class="{ 'is-active': activeMode === 'cv-builder' }"
          @click="goToWorkCvBuilder()"
        >
          <span class="wf-side__navIcon">📄</span>
          <span class="wf-side__navText">
            <strong>CV builder</strong>
            <small>Vytvoř profesionální CV</small>
          </span>
        </button>

        <button
          type="button"
          class="wf-side__navItem"
          :class="{ 'is-active': activeMode === 'motivation-letter' }"
          @click="goToWorkMotivation()"
        >
          <span class="wf-side__navIcon">✍️</span>
          <span class="wf-side__navText">
            <strong>Motivační dopis</strong>
            <small>Zaujmi na první pohled</small>
          </span>
        </button>
      </nav>

      <section class="wf-sideCard">
        <div class="wf-sideCard__icon">💡</div>
        <div class="wf-sideCard__body">
          <h3>Tip pro úspěch</h3>
          <p>
            Kompletní profil a dobře popsaná nabídka zvýší šanci na správný
            kontakt až o 70 %.
          </p>
          <button
            type="button"
            class="wf-sideCard__link"
            @click="showSuccessTips()"
          >
            {{ successTipsOpen ? "Skrýt tipy" : "Zobrazit tipy" }}
            <span>→</span>
          </button>

          <div v-if="successTipsOpen" class="wf-successTips">
            <strong>Checklist dobré nabídky</strong>
            <ul>
              <li>Jasný název pozice nebo zakázky.</li>
              <li>Lokalita, remote/hybrid a typ spolupráce.</li>
              <li>Mzda, hodinovka nebo rozpočet bez mlžení.</li>
              <li>Konkrétní požadavky a další krok pro zájemce.</li>
            </ul>
          </div>
        </div>
      </section>
    </aside>

    <main class="wf-mainShell">
      <section class="wf-topbar">
        <div class="wf-topbar__actions">
          <button
            type="button"
            class="wf-topbar__iconBtn"
            @click="goBackSafe()"
          >
            ←
          </button>
          <button
            type="button"
            class="wf-topbar__iconBtn"
            @click="goToSocialHome()"
          >
            🏠
          </button>
          <button
            type="button"
            class="wf-topbar__iconBtn"
            @click="goToWorkListings()"
          >
            🔍
          </button>
          <button
            type="button"
            class="wf-topbar__iconBtn"
            @click="goToWorkProfile()"
          >
            👤
          </button>
          <button
            type="button"
            class="wf-topbar__primary"
            @click="goToWorkCreate('job-offer')"
          >
            ＋ Vytvořit nabídku
          </button>
        </div>
      </section>

      <section class="wf-heroCard">
        <div class="wf-heroCard__content">
          <div class="wf-heroCard__eyebrow">◉ KOMPLETNÍ PRACOVNÍ CENTRUM</div>
          <h1>Práce &amp; freelance</h1>
          <p>
            Jedno místo pro pracovní nabídky, freelance zakázky, poptávky po
            spolupráci a rychlou přípravu CV, průvodního i motivačního dopisu.
          </p>

          <div class="wf-heroCard__chips">
            <span class="wf-chip">🛠 Rychlé vytvoření</span>
            <span class="wf-chip">🧠 Chytré filtrování</span>
            <span class="wf-chip">🛡 Ověření uživatelé</span>
            <span class="wf-chip">🔒 Bezpečné prostředí</span>
          </div>
        </div>

        <div class="wf-heroCard__visual" aria-hidden="true">
          <div class="wf-visual wf-visual--main">💼</div>
          <div class="wf-visual wf-visual--small wf-visual--a">💬</div>
          <div class="wf-visual wf-visual--small wf-visual--b">👤</div>
          <div class="wf-visual wf-visual--small wf-visual--c">📄</div>
        </div>
      </section>

      <section class="wf-panel">
        <div class="wf-panel__head">
          <div>
            <h2>Co potřebujete dnes?</h2>
          </div>
        </div>

        <div class="wf-actionsGrid">
          <!-- TM_WORK_PROFILE_ENTRY_V1 -->
          <button
            type="button"
            class="wf-actionCard wf-actionCard--violet"
            @click="goToWorkProfile()"
          >
            <div class="wf-actionCard__icon">👤</div>
            <div class="wf-actionCard__title">Můj Work profil</div>
            <div class="wf-actionCard__arrow">→</div>
          </button>
          <!-- /TM_WORK_PROFILE_ENTRY_V1 -->
          <!-- TM_WORK_HUB_JOB_BOARD_ENTRY_V1 -->
          <button
            type="button"
            class="wf-actionCard wf-actionCard--cyan"
            @click="goToWorkListings()"
          >
            <div class="wf-actionCard__icon">🔍</div>
            <div class="wf-actionCard__title">Procházet pracovní nabídky</div>
            <div class="wf-actionCard__arrow">→</div>
          </button>
          <!-- /TM_WORK_HUB_JOB_BOARD_ENTRY_V1 -->
          <button
            type="button"
            class="wf-actionCard wf-actionCard--violet"
            @click="goToWorkCreate('job-offer')"
          >
            <div class="wf-actionCard__icon">💼</div>
            <div class="wf-actionCard__title">Vytvořit nabídku práce</div>
            <div class="wf-actionCard__arrow">→</div>
          </button>

          <button
            type="button"
            class="wf-actionCard wf-actionCard--green"
            @click="goToWorkCreate('job-demand')"
          >
            <div class="wf-actionCard__icon">🔎</div>
            <div class="wf-actionCard__title">Hledám práci</div>
            <div class="wf-actionCard__arrow">→</div>
          </button>

          <button
            type="button"
            class="wf-actionCard wf-actionCard--blue"
            @click="goToWorkCreate('freelance-demand')"
          >
            <div class="wf-actionCard__icon">📁</div>
            <div class="wf-actionCard__title">Zadat freelance zakázku</div>
            <div class="wf-actionCard__arrow">→</div>
          </button>

          <button
            type="button"
            class="wf-actionCard wf-actionCard--orange"
            @click="goToWorkCvBuilder()"
          >
            <div class="wf-actionCard__icon">📄</div>
            <div class="wf-actionCard__title">Vytvořit CV</div>
            <div class="wf-actionCard__arrow">→</div>
          </button>

          <button
            type="button"
            class="wf-actionCard wf-actionCard--pink"
            @click="goToWorkMotivation()"
          >
            <div class="wf-actionCard__icon">✍️</div>
            <div class="wf-actionCard__title">Motivační dopis</div>
            <div class="wf-actionCard__arrow">→</div>
          </button>
        </div>
      </section>        <!-- TM_WORK_HUB_PRO_KPI_V1 -->
        <section class="wf-kpiPanel">
          <article class="wf-kpiCard" v-for="card in workHubKpiCards" :key="card.key">
            <span>{{ card.label }}</span>
            <strong>{{ card.value }}</strong>
            <small>{{ card.note }}</small>
          </article>
        </section>
        <!-- /TM_WORK_HUB_PRO_KPI_V1 -->


      <section class="wf-panel" data-tm="TM_WORK_HUB_USER_TEXT_CLEAN_V1">
        <div class="wf-panel__head wf-panel__head--split">
          <div>
            <div class="wf-panel__eyebrow">Pracovní centrum</div>
            <h2>Aktuální přehled</h2>
            <p>Nabídky, projekty a dokumenty z pracovní části Trezza.</p>
          </div>
          <button type="button" class="wf-panel__more" :disabled="ssotLoading" @click="loadWorkHubSsotSnapshot">
            {{ ssotLoading ? "Načítám…" : "Obnovit" }}
          </button>
        </div>

        <div v-if="ssotError" class="wf-emptyState">
          <div class="wf-emptyState__icon">⚠️</div>
          <div class="wf-emptyState__title">Přehled se teď nepodařilo načíst</div>
          <p>Zkuste stránku obnovit za chvíli.</p>
        </div>

        <div v-else-if="ssotCards.length" class="wf-draftPreviewGrid wf-draftPreviewGrid--ssot">
          <article
            v-for="item in ssotCards"
            :key="item.id"
            class="wf-draftPreviewCard wf-draftPreviewCard--compact"
            @click="openSsotCard(item)"
          >
            <div class="wf-draftPreviewCard__main">
              <div class="wf-previewJobCard__brand">
                <div class="wf-previewJobCard__logo">
                  <span>{{ item.kind.slice(0, 1) }}</span>
                </div>
                <div>
                  <small>{{ item.kind }}</small>
                  <strong>{{ item.subtitle }}</strong>
                </div>
              </div>
              <span class="wf-previewJobCard__tag">{{ item.meta }}</span>
            </div>

            <div class="wf-draftPreviewCard__body">
              <h3>{{ item.title }}</h3>
              <p>Otevřít detail v Trezzo Work.</p>
            </div>
          </article>
        </div>

        <div v-else class="wf-emptyState">
          <div class="wf-emptyState__icon">🧭</div>
          <div class="wf-emptyState__title">Zatím žádná reálná Work data</div>
          <p>Jakmile vzniknou nabídky, assety nebo dokumenty, zobrazí se tady.</p>
        </div>
      </section>

      <section class="wf-panel">
        <div class="wf-panel__head wf-panel__head--split">
          <div>
            <h2>Drafty v osobní složce</h2>
            <p>
              Tvoje rozpracované pracovní nabídky, freelance profily a kariérní
              drafty uložené v backend osobní složce
            </p>
          </div>
          <button type="button" class="wf-panel__more" disabled>
            {{ draftCards.length }} draftů
          </button>
        </div>

        <div v-if="draftCards.length" class="wf-draftPreviewGrid">
          <article
            v-for="item in draftCards"
            :key="item.id"
            class="wf-draftPreviewCard wf-draftPreviewCard--compact"
            @click="openDraftCard(item.raw)"
          >
            <div class="wf-draftPreviewCard__main">
              <div class="wf-previewJobCard__brand">
                <div class="wf-previewJobCard__logo">
                  <img
                    v-if="item.logoSrc"
                    :src="item.logoSrc"
                    :alt="item.company"
                  />
                  <span v-else>{{ item.logo }}</span>
                </div>
                <div>
                  <small>Uložený draft</small>
                  <strong>{{ item.company }}</strong>
                  <span>{{ item.locationText }}</span>
                </div>
              </div>

              <span class="wf-previewJobCard__tag">{{ item.typeLabel }}</span>
            </div>

            <div class="wf-draftPreviewCard__body">
              <h3>{{ item.title }}</h3>
              <p>{{ item.summary }}</p>

              <div class="wf-previewJobCard__chips">
                <span>{{ item.category }}</span>
                <span>{{ item.cooperation }}</span>
                <span>{{ item.seniority }}</span>
              </div>

              <div class="wf-draftPreviewCard__meta">
                <strong>{{ item.compensation }}</strong>
                <span>{{ item.time }}</span>
              </div>
            </div>

            <div class="wf-draftPreviewCard__actions">
              <button
                type="button"
                class="wf-jobCard__action"
                @click.stop="openDraftCard(item.raw)"
              >
                Otevřít draft
              </button>
              <button
                type="button"
                class="wf-jobCard__action wf-jobCard__action--danger"
                @click.stop="deleteDraftCard(item.raw)"
              >
                Smazat
              </button>
            </div>
          </article>
        </div>

        <div v-else class="wf-emptyState">
          <div class="wf-emptyState__icon">🗂️</div>
          <div class="wf-emptyState__title">Zatím tu není žádný draft</div>
          <p>
            Vyplň editor níže a klikni na „Uložit draft“. Uložený obsah se sem
            hned propíše.
          </p>
        </div>
      </section>

      <section class="wf-panel wf-panel--editor">
        <div class="wf-panel__head wf-panel__head--split">
          <div>
            <div class="wf-panel__eyebrow">Editor</div>
            <h2>{{ editorTitle }}</h2>
            <p>{{ editorLead }}</p>
          </div>

          <div class="wf-editorBadges">
            <span class="wf-badge">{{ activeModeLabel }}</span>
            <span class="wf-badge">Draft</span>
          </div>
        </div>

        <div class="wf-editorPreviewLayout">
          <div class="wf-editorForm">
            <div class="wf-editorGrid">
              <label class="wf-editorField wf-editorField--full">
                <span>Název</span>
                <input
                  v-model="form.title"
                  type="text"
                  :placeholder="placeholders.title"
                />
              </label>

              <label class="wf-editorField">
                <span>Firma / zadavatel</span>
                <input
                  v-model="form.company"
                  type="text"
                  placeholder="Např. BluePeak Digital"
                />
              </label>
              <label class="wf-editorField wf-logoUpload">
                <span>Logo firmy</span>
                <div class="wf-logoUpload__box">
                  <div class="wf-logoUpload__preview">
                    <img
                      v-if="previewLogoSrc"
                      :src="previewLogoSrc"
                      :alt="previewCompany"
                    />
                    <span v-else>{{ previewLogoInitial }}</span>
                  </div>

                  <div class="wf-logoUpload__control">
                    <input
                      type="file"
                      accept="image/*"
                      @change="handleLogoUpload"
                    />
                    <small
                      >Vybrané logo se ihned zobrazí v náhledu karty.</small
                    >
                  </div>
                </div>
              </label>
              <label class="wf-editorField wf-editorField--full">
                <span>Fotky nabídky</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  @change="handleMediaUpload"
                />
                <small class="wf-uploadHint">
                  Vyber fotky z počítače nebo telefonu. Zobrazí se v náhledu
                  karty.
                </small>
              </label>

              <label class="wf-editorField">
                <span>Obor</span>
                <input
                  v-model="form.category"
                  type="text"
                  placeholder="Např. IT, výroba, obchod, administrativa"
                />
              </label>

              <label class="wf-editorField">
                <span>Lokalita</span>
                <input
                  v-model="form.location"
                  type="text"
                  placeholder="Např. Praha / Brno / Remote"
                />
              </label>

              <label class="wf-editorField">
                <span>Typ spolupráce</span>
                <select v-model="form.cooperationType">
                  <option value="">Vyber</option>
                  <option value="full-time">Full-time</option>
                  <option value="part-time">Part-time</option>
                  <option value="contract">Kontrakt</option>
                  <option value="freelance">Freelance</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </label>

              <label class="wf-editorField">
                <span>Seniorita</span>
                <select v-model="form.seniority">
                  <option value="">Vyber</option>
                  <option value="junior">Junior</option>
                  <option value="mid">Mid</option>
                  <option value="senior">Senior</option>
                  <option value="lead">Lead</option>
                </select>
              </label>

              <label class="wf-editorField">
                <span>Odměna / mzda</span>
                <input
                  v-model="form.compensation"
                  type="text"
                  placeholder="Např. 45 000–60 000 Kč / 900 Kč h"
                />
              </label>

              <label class="wf-editorField">
                <span>Deadline / dostupnost</span>
                <input
                  v-model="form.deadline"
                  type="text"
                  placeholder="Např. do 30 dnů / ihned / od června"
                />
              </label>

              <label class="wf-editorField wf-editorField--full">
                <span>Klíčové dovednosti / technologie</span>
                <input
                  v-model="form.skills"
                  type="text"
                  placeholder="Např. SEO, Vue, copywriting, Figma, PPC"
                />
              </label>

              <label class="wf-editorField wf-editorField--full">
                <span>Výstupy spolupráce</span>
                <input
                  v-model="form.deliverables"
                  type="text"
                  placeholder="Např. redesign landing page, audit, texty, konzultace"
                />
              </label>

              <label class="wf-editorField wf-editorField--full">
                <span>Požadavky / očekávání</span>
                <input
                  v-model="form.requirements"
                  type="text"
                  placeholder="Např. reference, samostatnost, komunikace, zkušenosti"
                />
              </label>

              <label class="wf-editorField wf-editorField--full">
                <span>Krátké shrnutí</span>
                <textarea
                  v-model="form.summary"
                  rows="3"
                  :placeholder="placeholders.summary"
                ></textarea>
              </label>

              <label class="wf-editorField wf-editorField--full">
                <span>Detailní popis</span>
                <textarea
                  v-model="form.description"
                  rows="7"
                  :placeholder="placeholders.description"
                ></textarea>
              </label>
            </div>

            <div class="wf-editorActions">
              <button
                type="button"
                class="wf-btn wf-btn--ghost"
                @click="resetForm"
              >
                Vyčistit
              </button>
              <button
                type="button"
                class="wf-btn wf-btn--primary"
                @click="saveDraft"
              >
                Uložit draft
              </button>
            </div>

            <div v-if="statusMessage" class="wf-notice">
              {{ statusMessage }}
            </div>
          </div>

          <aside class="wf-livePreview">
            <div class="wf-livePreview__label">Živý náhled před publikací</div>

            <article class="wf-previewJobCard">
              <div class="wf-previewSectionLabel">Úvodní karta</div>

              <div class="wf-previewJobCard__top">
                <div class="wf-previewJobCard__brand">
                  <div class="wf-previewJobCard__logo">
                    <img
                      v-if="previewLogoSrc"
                      :src="previewLogoSrc"
                      :alt="previewCompany"
                    />
                    <span v-else>{{ previewLogoInitial }}</span>
                  </div>
                  <div>
                    <strong>{{ previewCompany }}</strong>
                    <span>{{ previewLocation }}</span>
                  </div>
                </div>

                <span class="wf-previewJobCard__tag">{{
                  activeModeLabel
                }}</span>
              </div>

              <div v-if="previewMedia.length" class="wf-previewJobCard__media">
                <div
                  v-for="url in previewMedia"
                  :key="url"
                  class="wf-previewJobCard__photo"
                >
                  <img :src="url" alt="" loading="lazy" />
                </div>
              </div>

              <h3>{{ previewTitle }}</h3>
              <p>{{ previewSummary }}</p>

              <div class="wf-previewJobCard__logoBox">
                <div class="wf-previewJobCard__logoBoxMedia">
                  <img
                    v-if="previewLogoSrc"
                    :src="previewLogoSrc"
                    :alt="previewCompany"
                  />
                  <span v-else>{{ previewLogoInitial }}</span>
                </div>
                <div>
                  <small>Firma / zadavatel</small>
                  <strong>{{ previewCompany }}</strong>
                  <span>{{ previewLocation }}</span>
                </div>
              </div>

              <div class="wf-previewJobCard__chips">
                <span>{{ previewCategory }}</span>
                <span>{{ previewCooperation }}</span>
                <span>{{ previewSeniority }}</span>
              </div>

              <div class="wf-previewJobCard__facts">
                <div>
                  <small>Deadline</small><strong>{{ previewDeadline }}</strong>
                </div>
                <div>
                  <small>Dovednosti</small><strong>{{ previewSkills }}</strong>
                </div>
                <div>
                  <small>Výstupy</small
                  ><strong>{{ previewDeliverables }}</strong>
                </div>
                <div>
                  <small>Požadavky</small
                  ><strong>{{ previewRequirements }}</strong>
                </div>
              </div>

              <div class="wf-previewJobCard__meta">
                <strong>{{ previewCompensation }}</strong>
                <span>náhled před publikací</span>
              </div>
            </article>

            <article class="wf-previewDetailCard">
              <div class="wf-previewSectionLabel">Detail práce</div>

              <div class="wf-previewDetailCard__head">
                <strong>{{ previewTitle }}</strong>
                <span>{{ activeModeLabel }}</span>
              </div>

              <div class="wf-previewDetailCard__grid">
                <div>
                  <small>Firma / zadavatel</small
                  ><strong>{{ previewCompany }}</strong>
                </div>
                <div>
                  <small>Lokalita</small><strong>{{ previewLocation }}</strong>
                </div>
                <div>
                  <small>Obor</small><strong>{{ previewCategory }}</strong>
                </div>
                <div>
                  <small>Typ spolupráce</small
                  ><strong>{{ previewCooperation }}</strong>
                </div>
                <div>
                  <small>Seniorita</small
                  ><strong>{{ previewSeniority }}</strong>
                </div>
                <div>
                  <small>Odměna / mzda</small
                  ><strong>{{ previewCompensation }}</strong>
                </div>
                <div>
                  <small>Deadline / dostupnost</small
                  ><strong>{{ previewDeadline }}</strong>
                </div>
                <div>
                  <small>Klíčové dovednosti</small
                  ><strong>{{ previewSkills }}</strong>
                </div>
                <div>
                  <small>Výstupy spolupráce</small
                  ><strong>{{ previewDeliverables }}</strong>
                </div>
                <div>
                  <small>Požadavky / očekávání</small
                  ><strong>{{ previewRequirements }}</strong>
                </div>
              </div>

              <div class="wf-previewDetailCard__text">
                <small>Krátké shrnutí</small>
                <p>{{ previewSummary }}</p>
              </div>

              <div class="wf-previewDetailCard__text">
                <small>Detailní popis</small>
                <p>{{ previewDescription }}</p>
              </div>
            </article>
          </aside>
        </div>
      </section>
    </main>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const activeSection = ref("jobs");
const activeMode = ref("job-offer");
const statusMessage = ref("");
const successTipsOpen = ref(false);

const form = reactive({
  title: "",
  company: "",
  logoDataUrl: "",
  mediaDataUrls: [],
  category: "",
  location: "",
  cooperationType: "",
  seniority: "",
  compensation: "",
  deadline: "",
  skills: "",
  deliverables: "",
  requirements: "",
  summary: "",
  description: "",
});

const MODE_META = {
  "job-offer": {
    section: "jobs",
    label: "Nabídka práce",
    title: "Vytvořit pracovní nabídku",
    lead: "Publikace pozice pro zaměstnance nebo dlouhodobou spolupráci.",
    placeholders: {
      title: "Např. Hledáme obchodního zástupce pro CZ/SK",
      summary: "Krátké shrnutí pozice, výhody a očekávání.",
      description:
        "Popiš náplň práce, požadavky, benefity, lokaci, rozsah spolupráce a ideální profil kandidáta.",
    },
  },
  "job-demand": {
    section: "jobs",
    label: "Poptávka práce",
    title: "Vytvořit pracovní poptávku",
    lead: "Profil člověka, který hledá zaměstnání nebo novou pracovní příležitost.",
    placeholders: {
      title: "Např. Hledám práci v administrativě nebo zákaznické podpoře",
      summary: "Stručně shrň své zkušenosti, silné stránky a co hledáš.",
      description:
        "Uveď svou praxi, dovednosti, dostupnost, lokalitu, typ úvazku a preferované obory.",
    },
  },
  "freelance-offer": {
    section: "freelance",
    label: "Freelance zakázka",
    title: "Vytvořit freelance zakázku",
    lead: "Poptávka po externistovi, specialistovi nebo jednorázové spolupráci.",
    placeholders: {
      title: "Např. Hledáme freelancera na redesign webu",
      summary: "Krátký brief, scope a očekávání.",
      description:
        "Definuj rozsah práce, výstupy, deadline, rozpočet, požadované zkušenosti a formu spolupráce.",
    },
  },
  "freelance-demand": {
    section: "freelance",
    label: "Freelance profil",
    title: "Vytvořit freelance profil",
    lead: "Nabídka vlastních služeb pro klienty a firmy.",
    placeholders: {
      title: "Např. Freelance copywriter pro e-shopy a značky",
      summary: "Krátce popiš, co nabízíš a pro koho.",
      description:
        "Sepiš služby, specializaci, styl práce, reference, ceny, dostupnost a formát spolupráce.",
    },
  },
  "cv-builder": {
    section: "career",
    label: "CV builder",
    title: "Připravit životopis",
    lead: "Strukturovaný základ pro moderní a přehledné CV.",
    placeholders: {
      title: "Např. Lukáš Caletka — UI/UX & Product",
      summary: "Krátké profesní představení a hlavní silné stránky.",
      description:
        "Zapiš praxi, vzdělání, projekty, výsledky, nástroje, jazyky a další relevantní zkušenosti.",
    },
  },
  "cover-letter": {
    section: "career",
    label: "Průvodní dopis",
    title: "Připravit průvodní dopis",
    lead: "Stručná a profesionální reakce na pozici nebo projekt.",
    placeholders: {
      title: "Např. Reakce na pozici Social Media Specialist",
      summary: "Jedna až dvě věty, proč píšeš a co přinášíš.",
      description:
        "Napiš přehledný dopis: úvod, relevance zkušeností, konkrétní přínos a závěrečné poděkování.",
    },
  },
  "motivation-letter": {
    section: "career",
    label: "Motivační dopis",
    title: "Připravit motivační dopis",
    lead: "Silnější osobní argumentace, motivace a profesní směr.",
    placeholders: {
      title: "Např. Motivace pro spolupráci v oblasti produktového designu",
      summary: "Krátký úvod k motivaci a zaměření.",
      description:
        "Rozepiš motivaci, hodnoty, profesní směr, zkušenosti a proč dává tato příležitost smysl právě tobě.",
    },
  },
};

const currentMeta = computed(() => {
  return MODE_META[activeMode.value] || MODE_META["job-offer"];
});

const editorTitle = computed(() => currentMeta.value.title);
const editorLead = computed(() => currentMeta.value.lead);
const activeModeLabel = computed(() => currentMeta.value.label);
const placeholders = computed(() => currentMeta.value.placeholders);

const previewTitle = computed(
  () => String(form.title || "").trim() || currentMeta.value.placeholders.title,
);
const previewCompany = computed(
  () => String(form.company || "").trim() || "Trezzo Work",
);
const previewLogoSrc = computed(() => String(form.logoDataUrl || "").trim());
const previewLogoInitial = computed(
  () => previewCompany.value.slice(0, 1).toUpperCase() || "T",
);
const previewLocation = computed(
  () => String(form.location || "").trim() || "Lokalita / Remote",
);
const previewCategory = computed(
  () => String(form.category || "").trim() || "Obor",
);
const previewCooperation = computed(
  () => String(form.cooperationType || "").trim() || "Typ spolupráce",
);
const previewSeniority = computed(
  () => String(form.seniority || "").trim() || "Seniorita",
);
const previewCompensation = computed(
  () => String(form.compensation || "").trim() || "Mzda / odměna neuvedena",
);
const previewDeadline = computed(
  () => String(form.deadline || "").trim() || "Dle dohody",
);
const previewSkills = computed(
  () => String(form.skills || "").trim() || "Dovednosti doplníš v editoru",
);
const previewDeliverables = computed(
  () => String(form.deliverables || "").trim() || "Výstupy budou upřesněny",
);
const previewRequirements = computed(
  () => String(form.requirements || "").trim() || "Požadavky budou upřesněny",
);
const previewSummary = computed(
  () =>
    String(form.summary || "").trim() || currentMeta.value.placeholders.summary,
);
const previewDescription = computed(
  () =>
    String(form.description || "").trim() ||
    currentMeta.value.placeholders.description,
);
const previewMedia = computed(() =>
  (Array.isArray(form.mediaDataUrls) ? form.mediaDataUrls : [])
    .map((x) => String(x || "").trim())
    .filter(Boolean)
    .slice(0, 4),
);

const WF_EDITOR_STORAGE_KEY = "tm_work_freelance_editor_v1";
const savedDrafts = ref([]);
const activeDraftId = ref("");
const backendDraftsLoading = ref(false);
const backendDraftsError = ref("");
/* TM_WORK_HUB_BACKEND_DRAFTS_V1 */
function __wfNormalizeBackendDraft(raw = {}) {
  const content = raw?.content && typeof raw.content === "object" ? raw.content : {};
  const formData = content.form && typeof content.form === "object" ? content.form : content;
  return __wfNormalizeDraft({
    id: String(raw?._id || raw?.id || formData?.id || ""),
    section: formData.section || content.section || "jobs",
    mode: formData.mode || content.mode || "job-offer",
    title: formData.title || raw?.title || "",
    company: formData.company || raw?.company || "",
    logoDataUrl: formData.logoDataUrl || "",
    category: formData.category || raw?.category || "",
    location: formData.location || raw?.location || "",
    cooperation: formData.cooperation || "",
    compensation: formData.compensation || "",
    deadline: formData.deadline || "",
    skills: formData.skills || "",
    deliverables: formData.deliverables || "",
    requirements: formData.requirements || "",
    summary: formData.summary || raw?.description || "",
    description: formData.description || raw?.message || "",
    mediaDataUrls: Array.isArray(formData.mediaDataUrls) ? formData.mediaDataUrls : [],
    status: raw?.status || formData.status || "draft",
    createdAt: raw?.createdAt || formData.createdAt || new Date().toISOString(),
    updatedAt: raw?.updatedAt || formData.updatedAt || raw?.createdAt || new Date().toISOString(),
  });
}

async function __wfSaveDraftToBackend(entry = {}) {
  const payload = {
    type: "work_document",
    title: String(entry.title || "Pracovní draft").trim() || "Pracovní draft",
    format: "json",
    description: String(entry.summary || entry.description || "").trim(),
    content: {
      source: "work_hub",
      kind: "work_create_draft",
      section: String(entry.section || activeSection.value || "jobs"),
      mode: String(entry.mode || activeMode.value || "job-offer"),
      form: entry,
    },
    plainText: String(entry.description || entry.summary || "").trim(),
    status: "draft",
  };

  const res = await fetch("/api/work/personal-documents", {
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.ok === false) {
    throw new Error(data?.message || "Draft se nepodařilo uložit do osobní složky.");
  }

  return data?.item || data?.data?.item || data;
}

async function loadBackendDrafts() {
  backendDraftsLoading.value = true;
  backendDraftsError.value = "";

  try {
    const data = await __wfFetchJson("/api/work/personal-documents/me");
    const items = __wfArrayFromApi(data)
      .filter((item) => {
        const content = item?.content && typeof item.content === "object" ? item.content : {};
        return (
          content?.kind === "work_create_draft" ||
          content?.source === "work_hub"
        );
      })
      .map(__wfNormalizeBackendDraft);

    savedDrafts.value = items;
  } catch (err) {
    backendDraftsError.value = String(err?.message || "Drafty se nepodařilo načíst z backendu.");
  } finally {
    backendDraftsLoading.value = false;
  }
}
/* /TM_WORK_HUB_BACKEND_DRAFTS_V1 */

/* TM_WORK_HUB_SSOT_SNAPSHOT_V1 */
/* TM_WORK_HUB_PRO_KPI_V1 */
const workHubKpiCards = computed(() => [
  { key: "jobs", label: "Aktivní nabídky", value: ssotJobs.value.length, note: "Reálné pracovní inzeráty z backendu" },
  { key: "assets", label: "Freelance assety", value: ssotAssets.value.length, note: "Služby, projekty a zakázky ve Work vrstvě" },
  { key: "documents", label: "Dokumenty", value: ssotDocuments.value.length, note: "CV, dopisy a pracovní reakce v osobní složce" },
  { key: "drafts", label: "Rozpracováno", value: draftCards.value.length, note: "Backend drafty uložené v osobní složce" },
]);
/* /TM_WORK_HUB_PRO_KPI_V1 */

const ssotLoading = ref(false);
const ssotError = ref("");
const ssotJobs = ref([]);
const ssotAssets = ref([]);
const ssotDocuments = ref([]);

function __wfArrayFromApi(payload = {}) {
  if (Array.isArray(payload?.items)) return payload.items;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  if (Array.isArray(payload?.results)) return payload.results;
  return [];
}

async function __wfFetchJson(url) {
  const res = await fetch(url, {
    method: "GET",
    credentials: "include",
    headers: { Accept: "application/json" },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.ok === false) {
    throw new Error(data?.message || `HTTP ${res.status}`);
  }
  return data;
}

async function loadWorkHubSsotSnapshot() {
  ssotLoading.value = true;
  ssotError.value = "";

  try {
    const [jobsResult, assetsResult] = await Promise.allSettled([
      __wfFetchJson("/api/work/jobs"),
      __wfFetchJson("/api/work/assets"),
    ]);

    if (jobsResult.status === "fulfilled") {
      ssotJobs.value = __wfArrayFromApi(jobsResult.value).slice(0, 6);
    }

    if (assetsResult.status === "fulfilled") {
      ssotAssets.value = __wfArrayFromApi(assetsResult.value).slice(0, 6);
    }

    const rejected = [jobsResult, assetsResult].filter((x) => x.status === "rejected");
    if (rejected.length && !ssotJobs.value.length && !ssotAssets.value.length) {
      ssotError.value = "Přehled se teď nepodařilo načíst.";
    }
  } catch (err) {
    ssotError.value = "Přehled se teď nepodařilo načíst.";
  } finally {
    ssotLoading.value = false;
  }
}

const ssotCards = computed(() => {
  const out = [];

  for (const job of ssotJobs.value) {
    out.push({
      id: `job-${job?._id || job?.id || out.length}`,
      kind: "Nabídka práce",
      title: String(job?.title || "Pracovní nabídka").trim(),
      subtitle: String(job?.company || job?.location || "Trezzo Work").trim(),
      meta: String(job?.location || job?.jobType || "Aktivní").trim(),
      href: `/prace/nabidky/${encodeURIComponent(String(job?._id || job?.id || ""))}`,
    });
  }

  for (const asset of ssotAssets.value) {
    out.push({
      id: `asset-${asset?._id || asset?.id || out.length}`,
      kind: "Freelance asset",
      title: String(asset?.title || "Digitální asset").trim(),
      subtitle: String(asset?.assetType || asset?.stack || "Projekt k prodeji").trim(),
      meta: String(asset?.priceText || asset?.projectStatus || "Aktivní").trim(),
      href: `/prace/assets/${encodeURIComponent(String(asset?._id || asset?.id || ""))}`,
    });
  }

  for (const doc of ssotDocuments.value) {
    out.push({
      id: `doc-${doc?._id || doc?.id || out.length}`,
      kind: "Dokument",
      title: String(doc?.title || doc?.jobTitle || "Pracovní dokument").trim(),
      subtitle: String(doc?.type || doc?.status || "Osobní složka").trim(),
      meta: String(doc?.updatedAt || doc?.createdAt || "").trim()
        ? new Date(doc.updatedAt || doc.createdAt).toLocaleDateString("cs-CZ")
        : "Uloženo",
      href: "/prace/osobni-slozka",
    });
  }

  return out.slice(0, 9);
});

function openSsotCard(item = {}) {
  const href = String(item?.href || "/prace").trim() || "/prace";
  router.push(href).catch(() => {});
}
/* /TM_WORK_HUB_SSOT_SNAPSHOT_V1 */

function __wfCloneForm() {
  return {
    title: String(form.title || ""),
    company: String(form.company || ""),
    logoDataUrl: String(form.logoDataUrl || ""),
    mediaDataUrls: Array.isArray(form.mediaDataUrls) ? form.mediaDataUrls : [],
    category: String(form.category || ""),
    location: String(form.location || ""),
    cooperationType: String(form.cooperationType || ""),
    seniority: String(form.seniority || ""),
    compensation: String(form.compensation || ""),
    deadline: String(form.deadline || ""),
    skills: String(form.skills || ""),
    deliverables: String(form.deliverables || ""),
    requirements: String(form.requirements || ""),
    summary: String(form.summary || ""),
    description: String(form.description || ""),
  };
}

function __wfPersistEditorState() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      WF_EDITOR_STORAGE_KEY,
      JSON.stringify({
        activeSection: String(activeSection.value || ""),
        activeMode: String(activeMode.value || ""),
        activeDraftId: String(activeDraftId.value || ""),
        form: __wfCloneForm(),
        updatedAt: new Date().toISOString(),
      }),
    );
  } catch (_) {}
}

function __wfPersistDrafts() {
  // TM_WORK_HUB_BACKEND_DRAFTS_V1
  // Drafty Work hubu se už neukládají do localStorage. SSoT je backend osobní složka.
}

function __wfNormalizeDraft(raw = {}) {
  return {
    id: String(raw.id || `wf_${Date.now()}`),
    section: String(raw.section || activeSection.value || "jobs"),
    mode: String(raw.mode || activeMode.value || "job-offer"),
    title: String(raw.title || ""),
    company: String(raw.company || ""),
    logoDataUrl: String(raw.logoDataUrl || raw.logoUrl || ""),
    mediaDataUrls: Array.isArray(raw.mediaDataUrls)
      ? raw.mediaDataUrls
      : String(raw.mediaUrls || "")
          .split(/\n|,/)
          .map((x) => x.trim())
          .filter(Boolean),
    category: String(raw.category || ""),
    location: String(raw.location || ""),
    cooperationType: String(raw.cooperationType || ""),
    seniority: String(raw.seniority || ""),
    compensation: String(raw.compensation || ""),
    deadline: String(raw.deadline || ""),
    skills: String(raw.skills || ""),
    deliverables: String(raw.deliverables || ""),
    requirements: String(raw.requirements || ""),
    summary: String(raw.summary || ""),
    description: String(raw.description || ""),
    status: String(raw.status || "draft"),
    createdAt: String(raw.createdAt || new Date().toISOString()),
    updatedAt: String(raw.updatedAt || new Date().toISOString()),
  };
}

function __wfUpsertDraft(entry) {
  const normalized = __wfNormalizeDraft(entry || {});
  const list = Array.isArray(savedDrafts.value) ? [...savedDrafts.value] : [];
  const idx = list.findIndex((x) => String(x?.id || "") === normalized.id);

  if (idx >= 0) list[idx] = normalized;
  else list.unshift(normalized);

  list.sort((a, b) => {
    const aa = new Date(a?.updatedAt || 0).getTime();
    const bb = new Date(b?.updatedAt || 0).getTime();
    return bb - aa;
  });

  savedDrafts.value = list;
  __wfPersistDrafts();
  return normalized;
}

function __wfHasDraftContent(raw = {}) {
  const keys = [
    "title",
    "company",
    "logoDataUrl",
    "category",
    "location",
    "cooperationType",
    "seniority",
    "compensation",
    "deadline",
    "skills",
    "deliverables",
    "requirements",
    "summary",
    "description",
  ];

  const hasText = keys.some((key) => String(raw?.[key] || "").trim());
  const hasMedia = Array.isArray(raw?.mediaDataUrls)
    ? raw.mediaDataUrls.some((x) => String(x || "").trim())
    : false;

  return hasText || hasMedia;
}

function __wfDraftFingerprint(raw = {}) {
  const formObj = raw && typeof raw === "object" ? raw : {};
  return [
    "section",
    "mode",
    "title",
    "company",
    "category",
    "location",
    "cooperationType",
    "seniority",
    "compensation",
    "deadline",
    "skills",
    "deliverables",
    "requirements",
    "summary",
    "description",
  ]
    .map((key) =>
      String(formObj[key] || "")
        .trim()
        .toLowerCase(),
    )
    .join("|");
}

function __wfRestoreDraftFromEditorSnapshot(snapshot = {}) {
  if (!snapshot || typeof snapshot !== "object") return null;

  const id = String(snapshot.activeDraftId || "").trim();
  if (!id) return null;

  const nextForm =
    snapshot.form && typeof snapshot.form === "object" ? snapshot.form : {};
  if (!__wfHasDraftContent(nextForm)) return null;

  const list = Array.isArray(savedDrafts.value) ? savedDrafts.value : [];
  const existingById = list.find((x) => String(x?.id || "").trim() === id);
  if (existingById) return existingById;

  const snapshotDraft = {
    id,
    section: String(snapshot.activeSection || activeSection.value || "jobs"),
    mode: String(snapshot.activeMode || activeMode.value || "job-offer"),
    ...nextForm,
    status: "draft",
    createdAt: String(snapshot.updatedAt || new Date().toISOString()),
    updatedAt: String(snapshot.updatedAt || new Date().toISOString()),
  };

  const nextFp = __wfDraftFingerprint(snapshotDraft);
  const existingByContent = list.find(
    (x) => __wfDraftFingerprint(__wfNormalizeDraft(x || {})) === nextFp,
  );
  if (existingByContent) return existingByContent;

  return __wfUpsertDraft(snapshotDraft);
}

/* TM_WORK_DRAFT_RELOAD_PERSISTENCE_V1 */
function __wfBuildDraftPayload(status = "draft") {
  const nowIso = new Date().toISOString();
  const existingId = String(activeDraftId.value || "").trim();

  const existing =
    (Array.isArray(savedDrafts.value) ? savedDrafts.value : []).find(
      (x) => String(x?.id || "").trim() === existingId,
    ) || null;

  return __wfNormalizeDraft({
    id: existingId || `wf_${Date.now()}`,
    section: String(activeSection.value || ""),
    mode: String(activeMode.value || ""),
    title: String(form.title || "").trim(),
    company: String(form.company || "").trim(),
    logoDataUrl: String(form.logoDataUrl || "").trim(),
    mediaDataUrls: Array.isArray(form.mediaDataUrls) ? form.mediaDataUrls : [],
    category: String(form.category || "").trim(),
    location: String(form.location || "").trim(),
    cooperationType: String(form.cooperationType || "").trim(),
    seniority: String(form.seniority || "").trim(),
    compensation: String(form.compensation || "").trim(),
    deadline: String(form.deadline || "").trim(),
    skills: String(form.skills || "").trim(),
    deliverables: String(form.deliverables || "").trim(),
    requirements: String(form.requirements || "").trim(),
    summary: String(form.summary || "").trim(),
    description: String(form.description || "").trim(),
    status,
    createdAt: existing?.createdAt || nowIso,
    updatedAt: nowIso,
  });
}

function __wfHydrateFromDraft(raw = {}) {
  const entry = __wfNormalizeDraft(raw || {});
  activeDraftId.value = String(entry.id || "");
  activeSection.value = String(entry.section || "jobs");
  activeMode.value = String(entry.mode || "job-offer");

  form.title = String(entry.title || "");
  form.company = String(entry.company || "");
  form.logoDataUrl = String(entry.logoDataUrl || entry.logoUrl || "");
  form.mediaDataUrls = Array.isArray(entry.mediaDataUrls)
    ? entry.mediaDataUrls
    : [];
  form.category = String(entry.category || "");
  form.location = String(entry.location || "");
  form.cooperationType = String(entry.cooperationType || "");
  form.seniority = String(entry.seniority || "");
  form.compensation = String(entry.compensation || "");
  form.deadline = String(entry.deadline || "");
  form.skills = String(entry.skills || "");
  form.deliverables = String(entry.deliverables || "");
  form.requirements = String(entry.requirements || "");
  form.summary = String(entry.summary || "");
  form.description = String(entry.description || "");
}

function __wfLoadPersistedState() {
  if (typeof window === "undefined") return;
  // TM_WORK_HUB_BACKEND_DRAFTS_CLEANUP_V1
  // Drafty Work hubu se nenačítají z localStorage. SSoT je /api/work/personal-documents/me.
  savedDrafts.value = [];

  try {
    const rawEditor = window.localStorage.getItem(WF_EDITOR_STORAGE_KEY);
    const parsedEditor = rawEditor ? JSON.parse(rawEditor) : null;
    if (!parsedEditor || typeof parsedEditor !== "object") return;

    const nextSection = String(parsedEditor.activeSection || "").trim();
    const nextMode = String(parsedEditor.activeMode || "").trim();
    const nextDraftId = String(parsedEditor.activeDraftId || "").trim();
    const nextForm =
      parsedEditor.form && typeof parsedEditor.form === "object"
        ? parsedEditor.form
        : {};

    if (nextSection) activeSection.value = nextSection;
    if (nextMode) activeMode.value = nextMode;
    if (nextDraftId) activeDraftId.value = nextDraftId;

    form.title = String(nextForm.title || "");
    form.company = String(nextForm.company || "");
    form.logoDataUrl = String(nextForm.logoDataUrl || nextForm.logoUrl || "");
    form.mediaDataUrls = Array.isArray(nextForm.mediaDataUrls)
      ? nextForm.mediaDataUrls
      : [];
    form.category = String(nextForm.category || "");
    form.location = String(nextForm.location || "");
    form.cooperationType = String(nextForm.cooperationType || "");
    form.seniority = String(nextForm.seniority || "");
    form.compensation = String(nextForm.compensation || "");
    form.deadline = String(nextForm.deadline || "");
    form.skills = String(nextForm.skills || "");
    form.deliverables = String(nextForm.deliverables || "");
    form.requirements = String(nextForm.requirements || "");
    form.summary = String(nextForm.summary || "");
    form.description = String(nextForm.description || "");

    const restoredDraft = __wfRestoreDraftFromEditorSnapshot(parsedEditor);
    if (restoredDraft?.id) activeDraftId.value = String(restoredDraft.id || "");
  } catch (_) {}
}

__wfLoadPersistedState();

/* TM_WORK_HUB_IDLE_SINGLE_DOCS_V1 */
function __wfRunAfterFirstPaint(callback) {
  try {
    if (typeof window === "undefined") return callback();
    const run = () => {
      try {
        callback();
      } catch (_) {}
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(run, { timeout: 1200 });
      return;
    }
    window.setTimeout(run, 180);
  } catch (_) {
    callback();
  }
}

onMounted(() => {
  __wfRunAfterFirstPaint(() => {
    loadWorkHubSsotSnapshot();
  });
});
/* /TM_WORK_HUB_IDLE_SINGLE_DOCS_V1 */

watch(activeMode, (next) => {
  const targetSection = String(MODE_META[next]?.section || "");
  if (targetSection) activeSection.value = targetSection;
  statusMessage.value = "";
});

watch(activeSection, (next) => {
  if (
    next === "jobs" &&
    !["job-offer", "job-demand"].includes(activeMode.value)
  ) {
    activeMode.value = "job-offer";
  }
  if (
    next === "freelance" &&
    !["freelance-offer", "freelance-demand"].includes(activeMode.value)
  ) {
    activeMode.value = "freelance-offer";
  }
  if (
    next === "career" &&
    !["cv-builder", "cover-letter", "motivation-letter"].includes(
      activeMode.value,
    )
  ) {
    activeMode.value = "cv-builder";
  }
});

watch(
  () => [
    activeSection.value,
    activeMode.value,
    form.title,
    form.company,
    form.logoDataUrl,
    form.mediaDataUrls,
    form.category,
    form.location,
    form.cooperationType,
    form.seniority,
    form.compensation,
    form.deadline,
    form.skills,
    form.deliverables,
    form.requirements,
    form.summary,
    form.description,
    activeDraftId.value,
  ],
  () => {
    __wfPersistEditorState();
  },
  { deep: false },
);

/* TM_WORK_DRAFT_SAVE_RESET_LOGO_PERSIST_V1 */
function __wfReadImageFile(file) {
  return new Promise((resolve) => {
    if (!file || !String(file.type || "").startsWith("image/")) {
      resolve("");
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => resolve("");
    reader.onload = () => {
      const raw = String(reader.result || "");
      if (!raw) {
        resolve("");
        return;
      }

      try {
        const img = new Image();
        img.onerror = () => resolve(raw);
        img.onload = () => {
          try {
            const maxSide = 720;
            const width = Number(img.naturalWidth || img.width || 0);
            const height = Number(img.naturalHeight || img.height || 0);

            if (!width || !height) {
              resolve(raw);
              return;
            }

            const scale = Math.min(1, maxSide / Math.max(width, height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(width * scale));
            canvas.height = Math.max(1, Math.round(height * scale));

            const ctx = canvas.getContext("2d");
            if (!ctx) {
              resolve(raw);
              return;
            }

            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL("image/jpeg", 0.82));
          } catch (_) {
            resolve(raw);
          }
        };
        img.src = raw;
      } catch (_) {
        resolve(raw);
      }
    };
    reader.readAsDataURL(file);
  });
}
/* /TM_WORK_DRAFT_SAVE_RESET_LOGO_PERSIST_V1 */

async function handleLogoUpload(event) {
  const file = event?.target?.files?.[0] || null;
  const dataUrl = await __wfReadImageFile(file);
  if (!dataUrl) return;

  form.logoDataUrl = dataUrl;
  __wfPersistEditorState();
}

async function handleMediaUpload(event) {
  const files = Array.from(event?.target?.files || []).slice(0, 4);
  const urls = (
    await Promise.all(files.map((file) => __wfReadImageFile(file)))
  ).filter(Boolean);

  form.mediaDataUrls = urls;
  __wfPersistEditorState();
}

function resetForm(message = "Formulář vyčištěn.") {
  activeDraftId.value = "";
  form.title = "";
  form.company = "";
  form.logoDataUrl = "";
  form.mediaDataUrls = [];
  form.category = "";
  form.location = "";
  form.cooperationType = "";
  form.seniority = "";
  form.compensation = "";
  form.deadline = "";
  form.skills = "";
  form.deliverables = "";
  form.requirements = "";
  form.summary = "";
  form.description = "";
  __wfPersistEditorState();
  statusMessage.value = String(message || "");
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
  // TM_WORK_HUB_HOME_TO_LANDING_V1
  router.push("/work").catch(() => {});
}

function goToWorkHub() {
  router.push("/prace").catch(() => {});
}

function goToWorkListings() {
  router.push("/prace/nabidky").catch(() => {});
}

function goToWorkProfile() {
  router.push("/prace/profil").catch(() => {});
}

function goToWorkCvBuilder() {
  router.push("/prace/cv").catch(() => {});
}

function goToWorkMotivation() {
  router.push("/prace/motivacni").catch(() => {});
}

function goToWorkCreate(type = "job-offer") {
  const nextType = String(type || "job-offer").trim() || "job-offer";
  router
    .push({ path: "/prace/vytvorit", query: { type: nextType } })
    .catch(() => {});
}

function showSuccessTips() {
  successTipsOpen.value = !successTipsOpen.value;
}

async function saveDraft() {
  const entry = __wfBuildDraftPayload("draft");

  try {
    const backendItem = await __wfSaveDraftToBackend(entry);
    const saved = __wfUpsertDraft(__wfNormalizeBackendDraft(backendItem));

    activeDraftId.value = String(saved.id || "");

    const savedTitle = String(saved.title || "").trim();
    resetForm(
      savedTitle
        ? `Draft uložen do osobní složky: ${savedTitle}. Editor je připravený pro nový draft.`
        : "Draft uložen do osobní složky. Editor je připravený pro nový draft.",
    );

    loadBackendDrafts();
  } catch (err) {
    statusMessage.value = String(err?.message || "Draft se nepodařilo uložit do backend osobní složky.");
  }
}

function __wfModeLabel(mode = "") {
  return String(MODE_META?.[mode]?.label || "Draft").trim();
}

function __wfSectionBrand(section = "") {
  const key = String(section || "").trim();
  if (key === "jobs") return "Práce";
  if (key === "freelance") return "Freelance";
  if (key === "career") return "Kariéra";
  return "Draft";
}

function __wfDraftLogo(entry = {}) {
  const label = String(__wfSectionBrand(entry.section) || "D").trim();
  return label.slice(0, 1).toUpperCase() || "D";
}

function __wfRelativeTime(iso = "") {
  const ts = new Date(iso || "").getTime();
  if (!Number.isFinite(ts)) return "uloženo nedávno";

  const diff = Date.now() - ts;
  if (diff < 60 * 1000) return "právě teď";
  if (diff < 60 * 60 * 1000) {
    return `před ${Math.max(1, Math.floor(diff / (60 * 1000)))} min`;
  }
  if (diff < 24 * 60 * 60 * 1000) {
    return `před ${Math.max(1, Math.floor(diff / (60 * 60 * 1000)))} h`;
  }
  if (diff < 7 * 24 * 60 * 60 * 1000) {
    return `před ${Math.max(1, Math.floor(diff / (24 * 60 * 60 * 1000)))} d`;
  }

  return new Date(ts).toLocaleDateString("cs-CZ");
}


/* TM_WORK_RESOLVE_CATEGORY_HELPER_V1 */
function __wfResolveWorkCategory(value = "") {
  const raw = String(value || "").trim();

  const map = {
    it: "IT / Technologie",
    "it-technologie": "IT / Technologie",
    technologie: "IT / Technologie",
    tech: "IT / Technologie",
    marketing: "Marketing / Obchod",
    obchod: "Marketing / Obchod",
    sales: "Marketing / Obchod",
    administrativa: "Administrativa",
    admin: "Administrativa",
    finance: "Finance / Účetnictví",
    ucetnictvi: "Finance / Účetnictví",
    účetnictví: "Finance / Účetnictví",
    doprava: "Logistika / Doprava",
    logistika: "Logistika / Doprava",
    "logistika-doprava": "Logistika / Doprava",
    vyroba: "Výroba / Řemesla",
    výroba: "Výroba / Řemesla",
    remesla: "Výroba / Řemesla",
    řemesla: "Výroba / Řemesla",
    gastro: "Gastro / Služby",
    sluzby: "Gastro / Služby",
    služby: "Gastro / Služby",
    zdravotnictvi: "Zdravotnictví / Péče",
    zdravotnictví: "Zdravotnictví / Péče",
    pece: "Zdravotnictví / Péče",
    péče: "Zdravotnictví / Péče",
  };

  const key = raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return map[key] || raw || "Obor";
}
/* /TM_WORK_RESOLVE_CATEGORY_HELPER_V1 */

const draftCards = computed(() => {
  const list = Array.isArray(savedDrafts.value) ? savedDrafts.value : [];
  return list.map((entry) => {
    const normalized = __wfNormalizeDraft(entry || {});
    const meta = MODE_META[normalized.mode] || MODE_META["job-offer"];

    const company = String(normalized.company || "").trim() || "Trezzo Work";
    const title =
      String(normalized.title || "").trim() || meta.placeholders.title;
    const summary =
      String(normalized.summary || "").trim() ||
      String(normalized.description || "").trim() ||
      meta.placeholders.summary;

    return {
      id: normalized.id,
      raw: normalized,
      title,
      summary,
      company,
      logoSrc: String(
        normalized.logoDataUrl || normalized.logoUrl || "",
      ).trim(),
      logo: company.slice(0, 1).toUpperCase() || "T",
      media: (Array.isArray(normalized.mediaDataUrls)
        ? normalized.mediaDataUrls
        : []
      )
        .map((x) => String(x || "").trim())
        .filter(Boolean)
        .slice(0, 4),
      locationText:
        String(normalized.location || "").trim() || "Lokalita / Remote",
      typeLabel: meta.label || normalized.mode || "Draft",
      category: String(normalized.category || "").trim() || "Obor",
      cooperation:
        String(normalized.cooperationType || "").trim() || "Typ spolupráce",
      seniority: String(normalized.seniority || "").trim() || "Seniorita",
      compensation:
        String(normalized.compensation || "").trim() ||
        "Mzda / odměna neuvedena",
      deadline: String(normalized.deadline || "").trim() || "Dle dohody",
      skills:
        String(normalized.skills || "").trim() ||
        "Dovednosti doplníš v editoru",
      deliverables:
        String(normalized.deliverables || "").trim() ||
        "Výstupy budou upřesněny",
      requirements:
        String(normalized.requirements || "").trim() ||
        "Požadavky budou upřesněny",
      description:
        String(normalized.description || "").trim() ||
        meta.placeholders.description,
      time: __wfRelativeTime(
        normalized.updatedAt || normalized.createdAt || "",
      ),
    };
  });
});

function openDraftCard(entry) {
  __wfHydrateFromDraft(entry || {});
  __wfPersistEditorState();
  statusMessage.value = String(entry?.title || "").trim()
    ? `Draft načten: ${String(entry.title).trim()}`
    : "Draft načten do editoru.";
}

function deleteDraftCard(entry) {
  const id = String(entry?.id || "").trim();
  if (!id) return;

  if (!window.confirm("Opravdu chceš tento draft smazat?")) return;

  savedDrafts.value = (
    Array.isArray(savedDrafts.value) ? savedDrafts.value : []
  ).filter((x) => String(x?.id || "").trim() !== id);

  __wfPersistDrafts();

  if (String(activeDraftId.value || "").trim() === id) {
    activeDraftId.value = "";
    __wfPersistEditorState();
  }

  statusMessage.value = "Draft byl smazán.";
}

function applyTemplate(kind = "") {
  const key = String(kind || "").trim();

  if (key === "junior-dev") {
    activeSection.value = "jobs";
    activeMode.value = "job-demand";
    form.title = "Junior developer hledá první stabilní roli";
    form.category = "IT / vývoj";
    form.location = "Remote / Brno";
    form.cooperationType = "full-time";
    form.seniority = "junior";
    form.compensation = "Dle dohody";
    form.summary =
      "Začínající developer se zaměřením na frontend a práci s moderními nástroji.";
    form.description =
      "Hledám první dlouhodobou příležitost, kde mohu růst v oblasti frontend vývoje, UI a produktového přemýšlení.";
    statusMessage.value = "Načtena šablona: Junior developer.";
    return;
  }

  if (key === "marketing") {
    activeSection.value = "jobs";
    activeMode.value = "job-offer";
    form.title = "Hledáme marketing specialistu pro značku a kampaně";
    form.category = "Marketing";
    form.location = "Praha / Hybrid";
    form.cooperationType = "full-time";
    form.seniority = "mid";
    form.compensation = "45 000–65 000 Kč";
    form.summary =
      "Správa kampaní, obsah, brand a spolupráce s kreativním týmem.";
    form.description =
      "Hledáme člověka, který zvládne obsah, kampaně, koordinaci výstupů a samostatné přemýšlení nad výkonem.";
    statusMessage.value = "Načtena šablona: Marketing specialista.";
    return;
  }

  if (key === "designer") {
    activeSection.value = "freelance";
    activeMode.value = "freelance-demand";
    form.title = "Freelance designér pro branding a moderní UI";
    form.category = "Design / branding";
    form.location = "Remote";
    form.cooperationType = "freelance";
    form.seniority = "senior";
    form.compensation = "Od 900 Kč / hod";
    form.summary = "Nabízím vizuální identitu, UI design a produktové myšlení.";
    form.description =
      "Pomáhám značkám a produktům s vizuální identitou, rozhraním, strukturou a celkovou důvěryhodností výstupu.";
    statusMessage.value = "Načtena šablona: Freelance designér.";
    return;
  }

  if (key === "assistant") {
    activeSection.value = "freelance";
    activeMode.value = "freelance-offer";
    form.title = "Hledáme virtuálního asistenta pro dlouhodobou spolupráci";
    form.category = "Administrativa / podpora";
    form.location = "Remote";
    form.cooperationType = "contract";
    form.seniority = "mid";
    form.compensation = "Dle rozsahu spolupráce";
    form.summary = "Správa komunikace, kalendáře, podkladů a lehká operativa.";
    form.description =
      "Sháníme spolehlivého člověka na administrativní podporu, koordinaci úkolů, přípravu podkladů a běžnou operativu.";
    statusMessage.value = "Načtena šablona: Virtuální asistent.";
    return;
  }

  statusMessage.value = "";
}
</script>

<style scoped>
/* TM_WORK_FREELANCE_SCREENSHOT_MATCH_V1 */

.wf-app {
  min-height: 100%;
  display: grid;
  grid-template-columns: 360px minmax(0, 1fr);
  gap: 22px;
  padding: 22px;
  color: #eef4ff;
  background:
    radial-gradient(circle at 0% 0%, rgba(91, 79, 255, 0.18), transparent 24%),
    radial-gradient(
      circle at 100% 0%,
      rgba(150, 64, 255, 0.14),
      transparent 22%
    ),
    radial-gradient(circle at 80% 20%, rgba(0, 133, 255, 0.1), transparent 18%),
    linear-gradient(180deg, #030817 0%, #040b1b 48%, #050c1d 100%);
}

.wf-side {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.wf-side__brand {
  padding: 14px 10px 4px;
}

.wf-side__eyebrow {
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #b8c4ea;
}

.wf-side__nav {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px;
  border-radius: 28px;
  border: 1px solid rgba(105, 121, 255, 0.18);
  background:
    linear-gradient(180deg, rgba(8, 16, 40, 0.96), rgba(5, 11, 29, 0.96)),
    linear-gradient(135deg, rgba(107, 92, 255, 0.06), rgba(0, 132, 255, 0.03));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 20px 50px rgba(0, 0, 0, 0.28);
}

.wf-side__navItem {
  appearance: none;
  border: 1px solid rgba(110, 126, 255, 0.12);
  background: linear-gradient(
    180deg,
    rgba(13, 22, 50, 0.96),
    rgba(8, 14, 34, 0.96)
  );
  border-radius: 22px;
  min-height: 76px;
  padding: 16px 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  color: #eef4ff;
  text-align: left;
  cursor: pointer;
  transition:
    transform 160ms ease,
    border-color 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;
}

.wf-side__navItem:hover {
  transform: translateY(-1px);
  border-color: rgba(129, 112, 255, 0.24);
  box-shadow: 0 16px 34px rgba(0, 0, 0, 0.22);
}

.wf-side__navItem.is-active {
  border-color: rgba(118, 102, 255, 0.34);
  background:
    linear-gradient(180deg, rgba(32, 26, 102, 0.94), rgba(16, 22, 70, 0.96)),
    linear-gradient(135deg, rgba(123, 92, 255, 0.18), rgba(61, 121, 255, 0.1));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.05),
    0 18px 40px rgba(57, 46, 162, 0.22);
}

.wf-side__navIcon {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  font-size: 22px;
  background: rgba(108, 91, 255, 0.18);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  flex: 0 0 auto;
}

.wf-side__navText {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wf-side__navText strong {
  font-size: 18px;
  line-height: 1.15;
}

.wf-side__navText small {
  color: #9aacd7;
  font-size: 15px;
  line-height: 1.3;
}

.wf-sideCard {
  border-radius: 28px;
  border: 1px solid rgba(105, 121, 255, 0.16);
  padding: 22px 20px;
  background:
    linear-gradient(180deg, rgba(8, 16, 40, 0.96), rgba(5, 11, 29, 0.96)),
    linear-gradient(135deg, rgba(107, 92, 255, 0.05), rgba(0, 132, 255, 0.02));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 18px 44px rgba(0, 0, 0, 0.24);
  display: flex;
  gap: 16px;
}

.wf-sideCard__icon {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  font-size: 24px;
  background: rgba(107, 92, 255, 0.16);
  color: #cfc8ff;
  flex: 0 0 auto;
}

.wf-sideCard__body h3 {
  margin: 0 0 10px;
  font-size: 18px;
}

.wf-sideCard__body p {
  margin: 0;
  color: #9aacd7;
  line-height: 1.7;
  font-size: 16px;
}

.wf-sideCard__link {
  margin-top: 18px;
  appearance: none;
  border: 0;
  background: transparent;
  color: #7c69ff;
  font-weight: 800;
  font-size: 18px;
  cursor: pointer;
  padding: 0;
}

.wf-mainShell {
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
}

.wf-topbar {
  display: flex;
  justify-content: flex-end;
}

.wf-topbar__actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.wf-topbar__iconBtn {
  width: 56px;
  height: 56px;
  border-radius: 20px;
  border: 1px solid rgba(102, 119, 255, 0.18);
  background: linear-gradient(
    180deg,
    rgba(11, 19, 44, 0.96),
    rgba(7, 13, 32, 0.96)
  );
  color: #eef4ff;
  font-size: 22px;
  cursor: pointer;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 12px 28px rgba(0, 0, 0, 0.2);
}

.wf-topbar__primary {
  appearance: none;
  border: 1px solid rgba(145, 104, 255, 0.32);
  background: linear-gradient(135deg, #5430ff, #7f35ff);
  color: #ffffff;
  min-height: 58px;
  padding: 0 26px;
  border-radius: 20px;
  font-size: 21px;
  font-weight: 800;
  cursor: pointer;
  box-shadow:
    0 18px 34px rgba(90, 48, 255, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.wf-heroCard,
.wf-panel {
  position: relative;
  overflow: hidden;
  border-radius: 32px;
  border: 1px solid rgba(104, 122, 255, 0.18);
  background:
    linear-gradient(180deg, rgba(5, 12, 32, 0.98), rgba(4, 10, 25, 0.98)),
    linear-gradient(135deg, rgba(106, 89, 255, 0.05), rgba(0, 136, 255, 0.03));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 26px 58px rgba(0, 0, 0, 0.3);
}

.wf-heroCard {
  min-height: 430px;
  padding: 42px 42px 34px;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) 520px;
  gap: 24px;
}

.wf-heroCard::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      circle at 70% 18%,
      rgba(157, 74, 255, 0.18),
      transparent 20%
    ),
    radial-gradient(circle at 92% 22%, rgba(0, 124, 255, 0.14), transparent 24%);
  pointer-events: none;
}

.wf-heroCard__content,
.wf-heroCard__visual {
  position: relative;
  z-index: 1;
}

.wf-heroCard__eyebrow {
  font-size: 15px;
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6f6cff;
  margin-bottom: 18px;
}

.wf-heroCard h1 {
  margin: 0 0 18px;
  font-size: clamp(56px, 6vw, 78px);
  line-height: 0.98;
  letter-spacing: -0.05em;
  color: #ffffff;
  font-weight: 900;
}

.wf-heroCard p {
  max-width: 760px;
  margin: 0;
  font-size: 25px;
  line-height: 1.55;
  color: #a7b8de;
}

.wf-heroCard__chips {
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.wf-chip {
  display: inline-flex;
  align-items: center;
  min-height: 54px;
  padding: 0 22px;
  border-radius: 999px;
  border: 1px solid rgba(108, 122, 255, 0.18);
  background: linear-gradient(
    180deg,
    rgba(10, 18, 43, 0.94),
    rgba(6, 11, 28, 0.94)
  );
  color: #dfe8ff;
  font-size: 17px;
  font-weight: 700;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.wf-heroCard__visual {
  display: grid;
  place-items: center;
}

.wf-visual {
  display: grid;
  place-items: center;
  border-radius: 34px;
  border: 1px solid rgba(115, 122, 255, 0.22);
  background: linear-gradient(
    180deg,
    rgba(12, 18, 43, 0.88),
    rgba(9, 13, 30, 0.9)
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 26px 60px rgba(28, 20, 92, 0.32);
}

.wf-visual--main {
  width: 360px;
  height: 320px;
  font-size: 160px;
  color: #7e56ff;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    0 0 0 2px rgba(92, 160, 255, 0.12),
    0 28px 70px rgba(54, 42, 188, 0.34);
}

.wf-visual--small {
  position: absolute;
  width: 92px;
  height: 92px;
  font-size: 42px;
}

.wf-visual--a {
  top: 58px;
  right: 34px;
  color: #35f2b6;
}

.wf-visual--b {
  left: 12px;
  bottom: 66px;
  color: #ffb733;
}

.wf-visual--c {
  right: 18px;
  bottom: 34px;
  color: #4c8eff;
}

.wf-panel {
  padding: 28px;
}

.wf-panel__head h2 {
  margin: 0;
  font-size: 32px;
  line-height: 1.08;
  color: #ffffff;
  letter-spacing: -0.03em;
}

.wf-panel__head p,
.wf-panel__head--split p,
.wf-panel__eyebrow {
  margin: 8px 0 0;
  color: #93a7d3;
}

.wf-panel__head--split {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
}

.wf-panel__more {
  appearance: none;
  border: 1px solid rgba(103, 121, 255, 0.16);
  background: linear-gradient(
    180deg,
    rgba(10, 18, 43, 0.92),
    rgba(6, 11, 28, 0.92)
  );
  color: #dce6ff;
  min-height: 56px;
  padding: 0 22px;
  border-radius: 20px;
  font-weight: 800;
  font-size: 17px;
  cursor: pointer;
}

.wf-actionsGrid {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 18px;
}

.wf-actionCard {
  appearance: none;
  text-align: left;
  border-radius: 26px;
  min-height: 250px;
  padding: 26px;
  border: 1px solid rgba(101, 122, 255, 0.18);
  background: linear-gradient(
    180deg,
    rgba(8, 15, 39, 0.96),
    rgba(5, 10, 25, 0.96)
  );
  color: #ffffff;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    box-shadow 180ms ease;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 18px 40px rgba(0, 0, 0, 0.22);
}

.wf-actionCard:hover {
  transform: translateY(-3px);
}

.wf-actionCard__icon {
  width: 72px;
  height: 72px;
  border-radius: 22px;
  display: grid;
  place-items: center;
  font-size: 34px;
  background: rgba(108, 91, 255, 0.16);
}

.wf-actionCard__title {
  font-size: 23px;
  line-height: 1.35;
  font-weight: 800;
  max-width: 180px;
}

.wf-actionCard__arrow {
  align-self: flex-end;
  font-size: 36px;
  font-weight: 800;
}

.wf-actionCard--violet {
  box-shadow: inset 0 0 0 1px rgba(116, 82, 255, 0.3);
}
.wf-actionCard--green {
  box-shadow: inset 0 0 0 1px rgba(0, 220, 170, 0.28);
}
.wf-actionCard--blue {
  box-shadow: inset 0 0 0 1px rgba(53, 118, 255, 0.28);
}
.wf-actionCard--orange {
  box-shadow: inset 0 0 0 1px rgba(255, 145, 47, 0.3);
}
.wf-actionCard--pink {
  box-shadow: inset 0 0 0 1px rgba(255, 60, 180, 0.26);
}

/* TM_WORK_HUB_JOB_BOARD_ENTRY_STYLE_V1 */
.wf-actionCard--cyan {
  box-shadow: inset 0 0 0 1px rgba(34, 211, 238, 0.28);
}
/* /TM_WORK_HUB_JOB_BOARD_ENTRY_STYLE_V1 */

.wf-jobGrid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.wf-jobCard {
  border-radius: 28px;
  border: 1px solid rgba(100, 121, 255, 0.18);
  padding: 22px;
  background: linear-gradient(
    180deg,
    rgba(8, 15, 39, 0.96),
    rgba(5, 10, 25, 0.96)
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.04),
    0 18px 42px rgba(0, 0, 0, 0.22);
}

.wf-jobCard__top {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: flex-start;
}

.wf-jobCard__brand {
  display: flex;
  gap: 12px;
  align-items: center;
}

.wf-jobCard__logo {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #27165a, #5532ff);
  color: #fff;
  font-weight: 900;
}

.wf-jobCard__brand strong {
  display: block;
  font-size: 16px;
}

.wf-jobCard__brand span {
  display: block;
  margin-top: 4px;
  color: #8ea2ce;
  font-size: 15px;
}

.wf-jobCard__tag,
.wf-badge {
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  padding: 0 16px;
  border-radius: 999px;
  border: 1px solid rgba(108, 122, 255, 0.2);
  background: rgba(18, 27, 62, 0.9);
  color: #dce6ff;
  font-size: 15px;
  font-weight: 800;
}

.wf-jobCard h3 {
  margin: 22px 0 14px;
  font-size: 22px;
  line-height: 1.22;
  color: #ffffff;
}

.wf-jobCard p {
  margin: 0;
  color: #96abd5;
  line-height: 1.75;
  font-size: 17px;
}

.wf-jobCard__meta {
  margin-top: 28px;
  display: flex;
  justify-content: space-between;
  gap: 14px;
  align-items: center;
}

.wf-jobCard__meta strong {
  font-size: 21px;
  color: #ffffff;
}

.wf-jobCard__meta span {
  color: #8ea2ce;
  font-size: 16px;
}

.wf-jobCard--interactive {
  cursor: pointer;
}

.wf-jobCard__actions {
  margin-top: 18px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.wf-jobCard__action {
  appearance: none;
  border: 1px solid rgba(108, 122, 255, 0.18);
  background: rgba(12, 20, 48, 0.92);
  color: #eef4ff;
  min-height: 42px;
  padding: 0 14px;
  border-radius: 14px;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
}

.wf-jobCard__action--danger {
  border-color: rgba(255, 110, 138, 0.24);
  color: #ffd5df;
}

.wf-emptyState {
  border-radius: 24px;
  border: 1px dashed rgba(108, 122, 255, 0.22);
  background: rgba(10, 18, 43, 0.55);
  padding: 30px 24px;
  text-align: center;
}

.wf-emptyState__icon {
  font-size: 42px;
  margin-bottom: 10px;
}

.wf-emptyState__title {
  font-size: 20px;
  font-weight: 900;
  color: #ffffff;
  margin-bottom: 10px;
}

.wf-emptyState p {
  margin: 0;
  color: #9aacd7;
  line-height: 1.7;
  font-size: 16px;
}

.wf-panel--editor {
  padding-top: 30px;
}

.wf-editorBadges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.wf-editorGrid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.wf-editorField {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.wf-editorField--full {
  grid-column: 1 / -1;
}

.wf-editorField span {
  font-size: 14px;
  font-weight: 800;
  color: #d7e2fb;
}

.wf-editorField input,
.wf-editorField select,
.wf-editorField textarea {
  width: 100%;
  border: 1px solid rgba(102, 121, 255, 0.16);
  border-radius: 22px;
  padding: 18px 18px;
  color: #f0f5ff;
  background: linear-gradient(
    180deg,
    rgba(7, 14, 35, 0.98),
    rgba(4, 10, 26, 0.98)
  );
  outline: none;
  font-size: 17px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
}

.wf-editorField textarea {
  resize: vertical;
  min-height: 140px;
}

.wf-editorField input::placeholder,
.wf-editorField textarea::placeholder {
  color: #7188b8;
}

.wf-editorField input:focus,
.wf-editorField select:focus,
.wf-editorField textarea:focus {
  border-color: rgba(130, 99, 255, 0.38);
  box-shadow:
    0 0 0 4px rgba(107, 92, 255, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.wf-editorActions {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.wf-btn {
  appearance: none;
  min-height: 54px;
  padding: 0 20px;
  border-radius: 18px;
  border: 1px solid rgba(102, 121, 255, 0.18);
  font-weight: 800;
  font-size: 16px;
  cursor: pointer;
}

.wf-btn--ghost {
  background: linear-gradient(
    180deg,
    rgba(11, 19, 44, 0.96),
    rgba(7, 13, 32, 0.96)
  );
  color: #e4ecff;
}

.wf-btn--primary {
  background: linear-gradient(135deg, #5430ff, #7f35ff);
  color: #ffffff;
  box-shadow: 0 18px 34px rgba(90, 48, 255, 0.28);
}

.wf-notice {
  margin-top: 18px;
  border-radius: 20px;
  padding: 14px 16px;
  border: 1px solid rgba(114, 95, 255, 0.22);
  background: rgba(95, 82, 255, 0.12);
  color: #e7e0ff;
  font-weight: 700;
}

@media (max-width: 1600px) {
  .wf-actionsGrid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .wf-heroCard {
    grid-template-columns: minmax(0, 1fr);
  }

  .wf-heroCard__visual {
    min-height: 280px;
  }
}

@media (max-width: 1180px) {
  .wf-app {
    grid-template-columns: 1fr;
  }

  .wf-side {
    order: 2;
  }

  .wf-mainShell {
    order: 1;
  }

  .wf-jobGrid,
  .wf-actionsGrid,
  .wf-editorGrid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .wf-app {
    padding: 14px;
  }

  .wf-heroCard,
  .wf-panel,
  .wf-side__nav,
  .wf-sideCard {
    border-radius: 24px;
  }

  .wf-heroCard {
    padding: 24px 20px;
    min-height: auto;
  }

  .wf-heroCard h1 {
    font-size: 42px;
  }

  .wf-heroCard p {
    font-size: 18px;
  }

  .wf-topbar__actions {
    width: 100%;
    justify-content: flex-end;
    flex-wrap: wrap;
  }

  .wf-panel__head--split,
  .wf-jobCard__top,
  .wf-jobCard__meta,
  .wf-editorActions {
    flex-direction: column;
    align-items: stretch;
  }

  .wf-visual--main {
    width: 260px;
    height: 220px;
    font-size: 110px;
  }

  .wf-visual--small {
    width: 74px;
    height: 74px;
    font-size: 32px;
  }
}

/* TM_WORK_SUCCESS_TIPS_PANEL_V1 */
.wf-successTips {
  margin-top: 16px;
  padding: 14px;
  border-radius: 18px;
  border: 1px solid rgba(124, 105, 255, 0.22);
  background: rgba(124, 105, 255, 0.1);
  color: #dbeafe;
}

.wf-successTips strong {
  display: block;
  margin-bottom: 8px;
  color: #ffffff;
  font-size: 14px;
}

.wf-successTips ul {
  margin: 0;
  padding-left: 18px;
  color: #aebde0;
  line-height: 1.55;
  font-size: 13px;
}

/* TM_WORK_FREELANCE_LIGHT_COLOR_POLISH_V1 */
/* Work hub: světlý Work design, původní rozložení a karty zachované */
.wf-app {
  color: #080d1c !important;
  background:
    radial-gradient(
      circle at 12% 0%,
      rgba(99, 102, 241, 0.12),
      transparent 30%
    ),
    radial-gradient(circle at 92% 6%, rgba(37, 99, 235, 0.1), transparent 28%),
    linear-gradient(180deg, #fbfcff 0%, #f5f7fb 48%, #ffffff 100%) !important;
}

.wf-side__eyebrow,
.wf-heroCard__eyebrow {
  color: #6254ff !important;
}

.wf-side__nav,
.wf-sideCard,
.wf-heroCard,
.wf-panel {
  border: 1px solid #e5eaf3 !important;
  background: #ffffff !important;
  color: #080d1c !important;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.08) !important;
}

.wf-side__navItem,
.wf-topbar__iconBtn,
.wf-panel__more,
.wf-jobCard,
.wf-emptyState,
.wf-editorField input,
.wf-editorField select,
.wf-editorField textarea,
.wf-btn--ghost {
  border-color: #e5eaf3 !important;
  background: #f8fafc !important;
  color: #080d1c !important;
  box-shadow: none !important;
}

.wf-side__navItem.is-active {
  border-color: rgba(99, 102, 241, 0.3) !important;
  background: linear-gradient(180deg, #ffffff 0%, #f4f3ff 100%) !important;
  box-shadow: 0 18px 44px rgba(79, 70, 229, 0.12) !important;
}

.wf-side__navIcon,
.wf-sideCard__icon,
.wf-actionCard__icon,
.wf-jobCard__logo {
  background: linear-gradient(135deg, #6254ff, #4f46e5) !important;
  color: #ffffff !important;
}

.wf-heroCard {
  background:
    linear-gradient(
      90deg,
      rgba(2, 6, 23, 0.94) 0%,
      rgba(9, 13, 26, 0.91) 48%,
      rgba(67, 56, 202, 0.86) 100%
    ),
    radial-gradient(circle at 72% 18%, rgba(99, 102, 241, 0.5), transparent 34%) !important;
  color: #ffffff !important;
}

.wf-heroCard h1 {
  color: #ffffff !important;
}

.wf-heroCard p {
  color: rgba(226, 232, 240, 0.82) !important;
}

.wf-chip {
  border-color: rgba(255, 255, 255, 0.16) !important;
  background: rgba(255, 255, 255, 0.1) !important;
  color: #ffffff !important;
}

.wf-panel__head h2,
.wf-actionCard__title,
.wf-jobCard h3,
.wf-jobCard__brand strong,
.wf-jobCard__meta strong,
.wf-emptyState__title,
.wf-sideCard__body h3 {
  color: #080d1c !important;
}

.wf-panel__head p,
.wf-panel__head--split p,
.wf-panel__eyebrow,
.wf-side__navText small,
.wf-sideCard__body p,
.wf-jobCard p,
.wf-jobCard__brand span,
.wf-jobCard__meta span,
.wf-emptyState p {
  color: #667085 !important;
}

.wf-actionCard {
  border: 1px solid #e5eaf3 !important;
  background: linear-gradient(180deg, #ffffff 0%, #fbfcff 100%) !important;
  color: #080d1c !important;
  box-shadow: 0 20px 54px rgba(15, 23, 42, 0.07) !important;
}

.wf-actionCard:hover {
  border-color: rgba(99, 102, 241, 0.28) !important;
  box-shadow: 0 28px 80px rgba(15, 23, 42, 0.12) !important;
}

.wf-jobCard__tag,
.wf-badge {
  border-color: #dfe5ef !important;
  background: #f8fafc !important;
  color: #334155 !important;
}

.wf-editorField span {
  color: #334155 !important;
}

.wf-editorField input::placeholder,
.wf-editorField textarea::placeholder {
  color: #7b8798 !important;
  opacity: 1 !important;
}

.wf-btn--primary,
.wf-topbar__primary {
  border-color: rgba(165, 180, 252, 0.5) !important;
  background: linear-gradient(135deg, #6254ff, #4f46e5) !important;
  color: #ffffff !important;
  box-shadow: 0 16px 36px rgba(79, 70, 229, 0.24) !important;
}

.wf-successTips,
.wf-notice {
  border-color: #e5eaf3 !important;
  background: #f8fafc !important;
  color: #334155 !important;
}
/* /TM_WORK_FREELANCE_LIGHT_COLOR_POLISH_V1 */

/* TM_WORK_HUB_PRO_KPI_V1 */
.wf-kpiPanel{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:14px!important}
.wf-kpiCard{display:grid!important;gap:8px!important;padding:22px!important;border:1px solid #e5eaf3!important;border-radius:26px!important;background:#fff!important;box-shadow:0 24px 70px rgba(15,23,42,.08)!important}
.wf-kpiCard span{color:#64748b!important;font-size:13px!important;font-weight:900!important;text-transform:uppercase!important;letter-spacing:.08em!important}
.wf-kpiCard strong{color:#080d1c!important;font-size:34px!important;line-height:1!important}
.wf-kpiCard small{color:#667085!important;font-size:13px!important;line-height:1.45!important}
@media(max-width:1180px){.wf-kpiPanel{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:640px){.wf-kpiPanel{grid-template-columns:1fr!important}}
/* /TM_WORK_HUB_PRO_KPI_V1 */

 /* TM_WORK_EDITOR_PREVIEW_CARD_V1 */
.wf-panel--editor {
  padding: 24px !important;
}

.wf-editorPreviewLayout {
  margin-top: 20px !important;
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) 390px !important;
  gap: 22px !important;
  align-items: start !important;
}

.wf-editorForm {
  min-width: 0 !important;
}

.wf-editorGrid {
  margin-top: 0 !important;
  gap: 14px !important;
}

.wf-editorField input,
.wf-editorField select {
  min-height: 52px !important;
  padding: 13px 16px !important;
}

.wf-editorField textarea {
  padding: 14px 16px !important;
}

.wf-livePreview {
  position: sticky !important;
  top: 96px !important;
  display: grid !important;
  gap: 12px !important;
}

.wf-livePreview__label {
  color: #667085 !important;
  font-size: 13px !important;
  font-weight: 950 !important;
  letter-spacing: 0.12em !important;
  text-transform: uppercase !important;
}

.wf-previewJobCard {
  border: 1px solid #e5eaf3 !important;
  border-radius: 30px !important;
  padding: 20px !important;
  background:
    radial-gradient(circle at 18% 0%, rgba(99, 102, 241, 0.1), transparent 36%),
    linear-gradient(180deg, #ffffff 0%, #fbfcff 100%) !important;
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.1) !important;
}

.wf-previewJobCard__top,
.wf-previewJobCard__meta {
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 12px !important;
}

.wf-previewJobCard__brand {
  min-width: 0 !important;
  display: flex !important;
  align-items: center !important;
  gap: 12px !important;
}

.wf-previewJobCard__logo {
  width: 54px !important;
  height: 54px !important;
  flex: 0 0 54px !important;
  border-radius: 18px !important;
  overflow: hidden !important;
  display: grid !important;
  place-items: center !important;
  background: linear-gradient(135deg, #6254ff, #4f46e5) !important;
  color: #ffffff !important;
  font-weight: 950 !important;
  box-shadow: 0 16px 34px rgba(79, 70, 229, 0.22) !important;
}

.wf-previewJobCard__logo img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  display: block !important;
}

.wf-previewJobCard__brand strong {
  display: block !important;
  color: #080d1c !important;
  font-size: 16px !important;
  font-weight: 950 !important;
  line-height: 1.1 !important;
}

.wf-previewJobCard__brand span {
  display: block !important;
  margin-top: 5px !important;
  color: #667085 !important;
  font-size: 13px !important;
  font-weight: 800 !important;
}

.wf-previewJobCard__tag,
.wf-previewJobCard__chips span {
  display: inline-flex !important;
  align-items: center !important;
  min-height: 30px !important;
  padding: 0 11px !important;
  border-radius: 999px !important;
  border: 1px solid rgba(99, 102, 241, 0.16) !important;
  background: rgba(99, 102, 241, 0.08) !important;
  color: #4f46e5 !important;
  font-size: 12px !important;
  font-weight: 950 !important;
  white-space: nowrap !important;
}

.wf-previewJobCard h3 {
  margin: 22px 0 8px !important;
  color: #080d1c !important;
  font-size: 28px !important;
  line-height: 1.06 !important;
  letter-spacing: -0.05em !important;
  font-weight: 950 !important;
}

.wf-previewJobCard p {
  margin: 0 !important;
  color: #667085 !important;
  font-size: 15px !important;
  line-height: 1.55 !important;
  font-weight: 650 !important;
}

.wf-previewJobCard__chips {
  margin-top: 18px !important;
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 8px !important;
}

.wf-previewJobCard__meta {
  margin-top: 18px !important;
  padding-top: 16px !important;
  border-top: 1px solid #e5eaf3 !important;
}

.wf-previewJobCard__meta strong {
  color: #080d1c !important;
  font-size: 16px !important;
  font-weight: 950 !important;
}

.wf-previewJobCard__meta span {
  color: #98a2b3 !important;
  font-size: 12px !important;
  font-weight: 900 !important;
}

@media (max-width: 1180px) {
  .wf-editorPreviewLayout {
    grid-template-columns: 1fr !important;
  }

  .wf-livePreview {
    position: relative !important;
    top: auto !important;
  }
}
/* TM_WORK_EDITOR_LOCAL_UPLOADS_V1 */
.wf-editorField input[type="file"] {
  cursor: pointer !important;
  padding: 14px 16px !important;
  background: #ffffff !important;
}

.wf-uploadHint {
  color: #667085 !important;
  font-size: 13px !important;
  font-weight: 750 !important;
  line-height: 1.45 !important;
}
/* /TM_WORK_EDITOR_LOCAL_UPLOADS_V1 */

/* TM_WORK_EDITOR_MEDIA_RESPONSIVE_V1 */
.wf-previewJobCard__media {
  margin: 18px 0 4px !important;
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 10px !important;
}

.wf-previewJobCard__photo {
  min-height: 104px !important;
  border-radius: 18px !important;
  overflow: hidden !important;
  background: #eef2f7 !important;
  border: 1px solid #e5eaf3 !important;
}

.wf-previewJobCard__photo img {
  width: 100% !important;
  height: 100% !important;
  min-height: 104px !important;
  object-fit: cover !important;
  display: block !important;
}

@media (max-width: 900px) {
  .wf-app {
    padding: 10px !important;
    display: block !important;
  }

  .wf-mainShell {
    gap: 12px !important;
  }

  .wf-panel--editor {
    padding: 16px !important;
    border-radius: 22px !important;
  }

  .wf-editorPreviewLayout {
    grid-template-columns: 1fr !important;
    gap: 16px !important;
  }

  .wf-livePreview {
    position: relative !important;
    top: auto !important;
    width: 100% !important;
  }

  .wf-previewJobCard {
    border-radius: 22px !important;
    padding: 16px !important;
  }

  .wf-previewJobCard h3 {
    font-size: 24px !important;
  }

  .wf-editorGrid {
    grid-template-columns: 1fr !important;
  }

  .wf-editorField input,
  .wf-editorField select {
    min-height: 48px !important;
  }

  .wf-editorField textarea {
    min-height: 118px !important;
  }

  .wf-topbar__actions {
    justify-content: flex-start !important;
  }
}

@media (max-width: 560px) {
  .wf-previewJobCard__top,
  .wf-previewJobCard__meta {
    align-items: flex-start !important;
    flex-direction: column !important;
  }

  .wf-previewJobCard__media {
    grid-template-columns: 1fr !important;
  }

  .wf-previewJobCard__chips {
    gap: 6px !important;
  }

  .wf-previewJobCard__chips span,
  .wf-previewJobCard__tag {
    white-space: normal !important;
  }
}
/* /TM_WORK_EDITOR_MEDIA_RESPONSIVE_V1 */

/* /TM_WORK_EDITOR_PREVIEW_CARD_V1 */

/* TM_WORK_EDITOR_FINAL_CLEAN_V1 */
.wf-panel--editor {
  width: min(calc(100vw - 72px), 1240px) !important;
  max-width: 1240px !important;
  margin: 22px auto 0 !important;
  padding: 24px 26px 26px !important;
  border-radius: 30px !important;
  overflow: visible !important;
  background: linear-gradient(180deg, #ffffff 0%, #fbfcff 100%) !important;
  box-shadow: 0 26px 70px rgba(15, 23, 42, 0.08) !important;
}

.wf-panel--editor .wf-panel__head {
  display: grid !important;
  grid-template-columns: minmax(0, 1fr) auto !important;
  gap: 16px !important;
  align-items: start !important;
  margin-bottom: 18px !important;
}

.wf-panel--editor .wf-panel__head h2 {
  font-size: 30px !important;
  line-height: 1.03 !important;
  letter-spacing: -0.055em !important;
}

.wf-panel--editor .wf-panel__head p {
  max-width: 680px !important;
  font-size: 14px !important;
  line-height: 1.45 !important;
}

.wf-editorPreviewLayout {
  display: grid !important;
  grid-template-columns: minmax(0, 610px) minmax(420px, 500px) !important;
  gap: 28px !important;
  justify-content: center !important;
  align-items: start !important;
}

.wf-editorForm {
  width: 100% !important;
  max-width: 610px !important;
  min-width: 0 !important;
}

.wf-editorGrid {
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 12px !important;
}

.wf-editorField--full {
  grid-column: 1 / -1 !important;
}

.wf-editorField span {
  font-size: 12px !important;
  line-height: 1.2 !important;
}

.wf-editorField input,
.wf-editorField select {
  min-height: 42px !important;
  height: 42px !important;
  padding: 9px 13px !important;
  border-radius: 14px !important;
  font-size: 13px !important;
}

.wf-editorField textarea {
  min-height: 78px !important;
  padding: 11px 13px !important;
  border-radius: 15px !important;
  font-size: 13px !important;
  line-height: 1.42 !important;
}

.wf-editorField textarea[rows="7"] {
  min-height: 118px !important;
}

.wf-logoUpload__box {
  min-height: 78px !important;
  display: grid !important;
  grid-template-columns: 52px minmax(0, 1fr) !important;
  gap: 12px !important;
  align-items: center !important;
  padding: 11px 12px !important;
  border: 1.5px dashed rgba(99, 102, 241, 0.28) !important;
  border-radius: 18px !important;
  background: #fcfcff !important;
}

.wf-logoUpload__preview {
  width: 46px !important;
  height: 46px !important;
  border-radius: 15px !important;
  display: grid !important;
  place-items: center !important;
  overflow: hidden !important;
  background: rgba(99, 102, 241, 0.08) !important;
  border: 1px dashed rgba(99, 102, 241, 0.28) !important;
}

.wf-logoUpload__preview img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  display: block !important;
}

.wf-logoUpload__preview span {
  font-size: 0 !important;
}

.wf-logoUpload__preview span::before {
  content: "↥" !important;
  font-size: 25px !important;
  color: #5b4fff !important;
  font-weight: 900 !important;
  line-height: 1 !important;
}

.wf-logoUpload__control {
  min-width: 0 !important;
  display: grid !important;
  gap: 5px !important;
  align-content: center !important;
}

.wf-logoUpload__control input[type="file"] {
  width: 100% !important;
  max-width: 145px !important;
  min-height: 34px !important;
  height: auto !important;
  padding: 7px 8px !important;
  border-radius: 999px !important;
  font-size: 11px !important;
}

.wf-logoUpload__control small,
.wf-uploadHint {
  color: #667085 !important;
  font-size: 11px !important;
  line-height: 1.3 !important;
  font-weight: 750 !important;
}

.wf-editorActions {
  justify-content: flex-end !important;
  margin-top: 14px !important;
}

.wf-livePreview {
  width: 100% !important;
  max-width: 500px !important;
  justify-self: stretch !important;
  position: sticky !important;
  top: 88px !important;
}

.wf-livePreview__label {
  margin-bottom: 6px !important;
  font-size: 11px !important;
  letter-spacing: 0.11em !important;
}

.wf-previewJobCard {
  width: 100% !important;
  min-height: 350px !important;
  padding: 22px 24px !important;
  border-radius: 28px !important;
  box-shadow: 0 22px 60px rgba(15, 23, 42, 0.1) !important;
}

.wf-previewJobCard__logo {
  width: 50px !important;
  height: 50px !important;
  flex-basis: 50px !important;
  border-radius: 16px !important;
}

.wf-previewJobCard__brand strong {
  font-size: 14px !important;
}

.wf-previewJobCard__brand span {
  font-size: 12px !important;
}

.wf-previewJobCard h3 {
  max-width: 420px !important;
  margin: 16px 0 8px !important;
  font-size: 25px !important;
  line-height: 1.04 !important;
  letter-spacing: -0.055em !important;
}

.wf-previewJobCard p {
  max-width: 440px !important;
  font-size: 13px !important;
  line-height: 1.45 !important;
}

.wf-previewJobCard__media {
  margin: 14px 0 2px !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 9px !important;
}

.wf-previewJobCard__photo,
.wf-previewJobCard__photo img {
  min-height: 86px !important;
  border-radius: 14px !important;
}

.wf-previewJobCard__chips {
  margin-top: 14px !important;
  gap: 6px !important;
}

.wf-previewJobCard__tag,
.wf-previewJobCard__chips span {
  min-height: 26px !important;
  padding: 0 9px !important;
  font-size: 11px !important;
}

.wf-previewJobCard__meta {
  margin-top: 15px !important;
  padding-top: 14px !important;
}

.wf-previewJobCard__meta strong {
  font-size: 14px !important;
}

.wf-previewJobCard__meta span {
  font-size: 11px !important;
}

@media (max-width: 1180px) {
  .wf-panel--editor {
    width: min(calc(100vw - 36px), 980px) !important;
    padding: 20px !important;
  }

  .wf-panel--editor .wf-panel__head {
    grid-template-columns: 1fr !important;
  }

  .wf-editorPreviewLayout {
    grid-template-columns: 1fr !important;
    gap: 22px !important;
  }

  .wf-editorForm,
  .wf-livePreview {
    max-width: 100% !important;
  }

  .wf-livePreview {
    position: relative !important;
    top: auto !important;
  }

  .wf-previewJobCard {
    max-width: 620px !important;
  }
}

@media (max-width: 720px) {
  .wf-panel--editor {
    width: 100% !important;
    margin-top: 12px !important;
    padding: 14px !important;
    border-radius: 22px !important;
  }

  .wf-editorGrid {
    grid-template-columns: 1fr !important;
  }

  .wf-editorActions {
    flex-direction: column !important;
    align-items: stretch !important;
  }

  .wf-logoUpload__box {
    grid-template-columns: 48px minmax(0, 1fr) !important;
  }

  .wf-logoUpload__preview {
    width: 42px !important;
    height: 42px !important;
  }

  .wf-previewJobCard {
    max-width: none !important;
    min-height: 0 !important;
    padding: 16px !important;
  }

  .wf-previewJobCard h3 {
    font-size: 21px !important;
  }

  .wf-previewJobCard__top,
  .wf-previewJobCard__meta {
    flex-direction: column !important;
    align-items: flex-start !important;
  }
}
/* /TM_WORK_EDITOR_FINAL_CLEAN_V1 */

/* TM_WORK_EDITOR_PROPORTIONS_V2 */
.wf-panel--editor {
  width: min(calc(100vw - 88px), 1360px) !important;
  max-width: 1360px !important;
  margin: 34px auto 0 !important;
  padding: 30px 36px 34px !important;
}

.wf-editorPreviewLayout {
  grid-template-columns: minmax(0, 650px) minmax(470px, 560px) !important;
  gap: 38px !important;
}

.wf-editorForm {
  max-width: 650px !important;
}

.wf-livePreview {
  max-width: 560px !important;
}

.wf-previewJobCard {
  min-height: 390px !important;
  padding: 26px 28px !important;
}

.wf-previewJobCard h3 {
  font-size: 27px !important;
}

@media (max-width: 1180px) {
  .wf-panel--editor {
    width: min(calc(100vw - 36px), 980px) !important;
    margin-top: 18px !important;
    padding: 20px !important;
  }

  .wf-editorPreviewLayout {
    grid-template-columns: 1fr !important;
    gap: 22px !important;
  }

  .wf-editorForm,
  .wf-livePreview {
    max-width: 100% !important;
  }
}
/* /TM_WORK_EDITOR_PROPORTIONS_V2 */

/* TM_WORK_EDITOR_MISSING_FEATURES_V1 */
.wf-previewJobCard__facts {
  margin-top: 16px !important;
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 9px !important;
}

.wf-previewJobCard__facts div {
  min-width: 0 !important;
  padding: 10px 11px !important;
  border: 1px solid #e5eaf3 !important;
  border-radius: 16px !important;
  background: #fbfcff !important;
}

.wf-previewJobCard__facts small {
  display: block !important;
  margin-bottom: 4px !important;
  color: #98a2b3 !important;
  font-size: 10px !important;
  font-weight: 900 !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
}

.wf-previewJobCard__facts strong {
  display: block !important;
  overflow: hidden !important;
  color: #111827 !important;
  font-size: 12px !important;
  font-weight: 900 !important;
  line-height: 1.25 !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
}

.wf-editorPreviewLayout {
  grid-template-columns: minmax(0, 690px) minmax(500px, 600px) !important;
}

.wf-editorForm {
  max-width: 690px !important;
}

.wf-livePreview {
  max-width: 600px !important;
}

.wf-previewJobCard {
  min-height: 430px !important;
}

@media (max-width: 720px) {
  .wf-previewJobCard__facts {
    grid-template-columns: 1fr !important;
  }

  .wf-previewJobCard__facts strong {
    white-space: normal !important;
  }
}
/* /TM_WORK_EDITOR_MISSING_FEATURES_V1 */

/* TM_WORK_EDITOR_CENTER_LOGO_V1 */
.wf-app {
  grid-template-columns: 1fr !important;
  justify-items: center !important;
}

.wf-side {
  display: none !important;
}

.wf-mainShell {
  width: min(100%, 1480px) !important;
  max-width: 1480px !important;
  margin-inline: auto !important;
}

.wf-panel--editor {
  width: min(calc(100vw - 88px), 1380px) !important;
  max-width: 1380px !important;
  margin-left: auto !important;
  margin-right: auto !important;
}

.wf-previewJobCard__logoBox {
  margin: 16px 0 0 !important;
  display: grid !important;
  grid-template-columns: 58px minmax(0, 1fr) !important;
  gap: 12px !important;
  align-items: center !important;
  padding: 12px !important;
  border: 1.5px dashed rgba(99, 102, 241, 0.28) !important;
  border-radius: 18px !important;
  background: #fcfcff !important;
}

.wf-previewJobCard__logoBoxMedia {
  width: 50px !important;
  height: 50px !important;
  border-radius: 16px !important;
  display: grid !important;
  place-items: center !important;
  overflow: hidden !important;
  background: rgba(99, 102, 241, 0.08) !important;
  border: 1px dashed rgba(99, 102, 241, 0.28) !important;
  color: #5b4fff !important;
  font-weight: 950 !important;
}

.wf-previewJobCard__logoBoxMedia img {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  display: block !important;
}

.wf-previewJobCard__logoBox small {
  display: block !important;
  margin-bottom: 4px !important;
  color: #98a2b3 !important;
  font-size: 10px !important;
  font-weight: 900 !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
}

.wf-previewJobCard__logoBox strong {
  display: block !important;
  color: #111827 !important;
  font-size: 13px !important;
  font-weight: 950 !important;
  line-height: 1.2 !important;
}

@media (max-width: 720px) {
  .wf-panel--editor {
    width: 100% !important;
  }
}
/* /TM_WORK_EDITOR_CENTER_LOGO_V1 */

/* TM_WORK_PREVIEW_TWO_CARDS_V3 */
.wf-previewSectionLabel {
  margin-bottom: 14px !important;
  color: #667085 !important;
  font-size: 11px !important;
  font-weight: 950 !important;
  letter-spacing: 0.12em !important;
  text-transform: uppercase !important;
}
.wf-previewJobCard__logoBox span {
  display: block !important;
  margin-top: 3px !important;
  color: #667085 !important;
  font-size: 12px !important;
  font-weight: 800 !important;
}
.wf-previewDetailCard {
  border: 1px solid #e5eaf3 !important;
  border-radius: 28px !important;
  padding: 22px 24px !important;
  background: #fff !important;
  box-shadow: 0 18px 55px rgba(15, 23, 42, 0.08) !important;
}
.wf-previewDetailCard__head {
  display: flex !important;
  justify-content: space-between !important;
  gap: 14px !important;
  align-items: flex-start !important;
  padding-bottom: 16px !important;
  border-bottom: 1px solid #e5eaf3 !important;
}
.wf-previewDetailCard__head strong {
  color: #080d1c !important;
  font-size: 18px !important;
  line-height: 1.16 !important;
  font-weight: 950 !important;
}
.wf-previewDetailCard__head span {
  border: 1px solid rgba(99, 102, 241, 0.18) !important;
  border-radius: 999px !important;
  padding: 7px 10px !important;
  background: #f4f3ff !important;
  color: #5b4fff !important;
  font-size: 11px !important;
  font-weight: 950 !important;
}
.wf-previewDetailCard__grid {
  margin-top: 16px !important;
  display: grid !important;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 10px !important;
}
.wf-previewDetailCard__grid div,
.wf-previewDetailCard__text {
  min-width: 0 !important;
  border: 1px solid #e5eaf3 !important;
  border-radius: 18px !important;
  padding: 11px 12px !important;
  background: #fbfcff !important;
}
.wf-previewDetailCard small {
  display: block !important;
  margin-bottom: 5px !important;
  color: #98a2b3 !important;
  font-size: 10px !important;
  font-weight: 950 !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
}
.wf-previewDetailCard__grid strong {
  display: block !important;
  color: #111827 !important;
  font-size: 12px !important;
  font-weight: 950 !important;
  line-height: 1.35 !important;
  word-break: break-word !important;
}
.wf-previewDetailCard__text {
  margin-top: 10px !important;
}
.wf-previewDetailCard__text p {
  margin: 0 !important;
  color: #344054 !important;
  font-size: 13px !important;
  line-height: 1.55 !important;
  font-weight: 650 !important;
  white-space: pre-wrap !important;
  word-break: break-word !important;
}
@media (max-width: 720px) {
  .wf-previewDetailCard__grid {
    grid-template-columns: 1fr !important;
  }
  .wf-previewDetailCard__head {
    flex-direction: column !important;
  }
}
/* /TM_WORK_PREVIEW_TWO_CARDS_V3 */
/* TM_WORK_DRAFT_CARDS_MATCH_PREVIEW_V2 */
.wf-draftPreviewGrid {
  display: grid !important;
  grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)) !important;
  gap: 18px !important;
}

.wf-draftPreviewCard {
  cursor: pointer !important;
  border: 1px solid #e5eaf3 !important;
  border-radius: 30px !important;
  padding: 22px 24px !important;
  background: linear-gradient(145deg, #ffffff 0%, #fbfcff 100%) !important;
  box-shadow: 0 22px 60px rgba(15, 23, 42, 0.08) !important;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease !important;
}

.wf-draftPreviewCard:hover {
  transform: translateY(-2px) !important;
  border-color: rgba(99, 102, 241, 0.28) !important;
  box-shadow: 0 28px 80px rgba(15, 23, 42, 0.12) !important;
}

.wf-draftPreviewCard .wf-previewJobCard__media {
  margin: 16px 0 4px !important;
}

.wf-draftPreviewCard h3 {
  margin: 18px 0 8px !important;
  color: #080d1c !important;
  font-size: 24px !important;
  line-height: 0.98 !important;
  letter-spacing: -0.055em !important;
  font-weight: 950 !important;
}

.wf-draftPreviewCard p {
  margin: 0 !important;
  color: #667085 !important;
  font-size: 13px !important;
  line-height: 1.45 !important;
  font-weight: 650 !important;
}

.wf-draftPreviewCard__actions {
  margin-top: 16px !important;
  padding-top: 14px !important;
  border-top: 1px solid #e5eaf3 !important;
  display: flex !important;
  flex-wrap: wrap !important;
  gap: 8px !important;
}

@media (max-width: 720px) {
  .wf-draftPreviewGrid {
    grid-template-columns: 1fr !important;
  }

  .wf-draftPreviewCard {
    padding: 16px !important;
    border-radius: 22px !important;
  }
}
/* /TM_WORK_DRAFT_CARDS_MATCH_PREVIEW_V2 */

/* TM_WORK_DRAFT_CARDS_COMPACT_V1 */
.wf-draftPreviewGrid {
  grid-template-columns: repeat(auto-fit, minmax(280px, 420px)) !important;
  justify-content: start !important;
}

.wf-draftPreviewCard--compact {
  max-width: 420px !important;
  padding: 18px !important;
  border-radius: 24px !important;
}

.wf-draftPreviewCard__main {
  display: flex !important;
  align-items: flex-start !important;
  justify-content: space-between !important;
  gap: 12px !important;
}

.wf-draftPreviewCard--compact .wf-previewJobCard__brand small {
  display: block !important;
  margin-bottom: 3px !important;
  color: #98a2b3 !important;
  font-size: 10px !important;
  font-weight: 950 !important;
  letter-spacing: 0.1em !important;
  text-transform: uppercase !important;
}

.wf-draftPreviewCard--compact .wf-previewJobCard__logo {
  width: 42px !important;
  height: 42px !important;
  flex: 0 0 42px !important;
  border-radius: 14px !important;
}

.wf-draftPreviewCard__body {
  margin-top: 14px !important;
}

.wf-draftPreviewCard--compact h3 {
  margin: 0 0 6px !important;
  font-size: 18px !important;
  line-height: 1.08 !important;
  letter-spacing: -0.04em !important;
}

.wf-draftPreviewCard--compact p {
  display: -webkit-box !important;
  line-clamp: 2 !important;
  -webkit-line-clamp: 2 !important;
  -webkit-box-orient: vertical !important;
  overflow: hidden !important;
  font-size: 12px !important;
  line-height: 1.45 !important;
}

.wf-draftPreviewCard--compact .wf-previewJobCard__chips {
  margin-top: 12px !important;
}

.wf-draftPreviewCard--compact .wf-previewJobCard__chips span,
.wf-draftPreviewCard--compact .wf-previewJobCard__tag {
  min-height: 24px !important;
  padding: 0 9px !important;
  font-size: 10px !important;
}

.wf-draftPreviewCard__meta {
  margin-top: 14px !important;
  padding-top: 12px !important;
  border-top: 1px solid #e5eaf3 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: space-between !important;
  gap: 10px !important;
}

.wf-draftPreviewCard__meta strong {
  color: #080d1c !important;
  font-size: 14px !important;
  font-weight: 950 !important;
}

.wf-draftPreviewCard__meta span {
  color: #98a2b3 !important;
  font-size: 11px !important;
  font-weight: 900 !important;
}

.wf-draftPreviewCard--compact .wf-draftPreviewCard__actions {
  margin-top: 12px !important;
  padding-top: 12px !important;
}

@media (max-width: 720px) {
  .wf-draftPreviewGrid {
    grid-template-columns: 1fr !important;
  }

  .wf-draftPreviewCard--compact {
    max-width: none !important;
  }
}
/* /TM_WORK_DRAFT_CARDS_COMPACT_V1 */

/* TM_WORK_MOBILE_EDITOR_ACTIONS_VISIBLE_V1 */
@media (max-width: 720px) {
  .wf-mainShell {
    padding-bottom: calc(120px + env(safe-area-inset-bottom, 0px)) !important;
  }

  .wf-panel--editor {
    padding-bottom: calc(110px + env(safe-area-inset-bottom, 0px)) !important;
  }

  .wf-editorActions {
    position: sticky !important;
    bottom: calc(10px + env(safe-area-inset-bottom, 0px)) !important;
    z-index: 80 !important;
    margin: 18px -6px 0 !important;
    padding: 10px !important;
    border: 1px solid rgba(229, 234, 243, 0.95) !important;
    border-radius: 18px !important;
    background: rgba(255, 255, 255, 0.96) !important;
    box-shadow: 0 18px 55px rgba(15, 23, 42, 0.18) !important;
    backdrop-filter: blur(16px) !important;
  }

  .wf-editorActions .wf-btn {
    width: 100% !important;
    min-height: 46px !important;
    justify-content: center !important;
  }
}
/* /TM_WORK_MOBILE_EDITOR_ACTIONS_VISIBLE_V1 */


/* TM_WORK_MOBILE_EDITOR_ACTIONS_FIXED_V2 */
@media (max-width: 720px) {
  .wf-mainShell {
    padding-bottom: calc(170px + env(safe-area-inset-bottom, 0px)) !important;
  }

  .wf-panel--editor {
    padding-bottom: calc(150px + env(safe-area-inset-bottom, 0px)) !important;
  }

  .wf-editorActions {
    position: fixed !important;
    left: 12px !important;
    right: 12px !important;
    bottom: calc(12px + env(safe-area-inset-bottom, 0px)) !important;
    z-index: 9999 !important;
    margin: 0 !important;
    padding: 10px !important;
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 8px !important;
    border: 1px solid rgba(229, 234, 243, 0.95) !important;
    border-radius: 20px !important;
    background: rgba(255, 255, 255, 0.98) !important;
    box-shadow: 0 18px 55px rgba(15, 23, 42, 0.22) !important;
    backdrop-filter: blur(18px) !important;
  }

  .wf-editorActions .wf-btn {
    width: 100% !important;
    min-height: 46px !important;
    padding-inline: 10px !important;
    justify-content: center !important;
  }
}
/* /TM_WORK_MOBILE_EDITOR_ACTIONS_FIXED_V2 */


/* TM_WORK_MOBILE_TABLET_EDITOR_PRO_UI_V1 */
@media (min-width: 721px) and (max-width: 1180px) {
  .wf-app {
    display: block !important;
    padding: 18px !important;
  }

  .wf-mainShell {
    width: 100% !important;
    max-width: 920px !important;
    margin: 0 auto !important;
    gap: 18px !important;
  }

  .wf-panel--editor {
    width: 100% !important;
    max-width: 920px !important;
    margin: 18px auto 0 !important;
    padding: 22px !important;
    border-radius: 30px !important;
  }

  .wf-editorPreviewLayout {
    grid-template-columns: 1fr !important;
    gap: 18px !important;
  }

  .wf-editorForm,
  .wf-livePreview {
    max-width: 100% !important;
  }

  .wf-livePreview {
    position: relative !important;
    top: auto !important;
  }

  .wf-previewJobCard,
  .wf-previewDetailCard {
    max-width: 100% !important;
  }
}

@media (max-width: 720px) {
  .wf-app {
    display: block !important;
    padding: 8px !important;
    background: #f6f8fc !important;
  }

  .wf-mainShell {
    width: 100% !important;
    max-width: none !important;
    gap: 10px !important;
    padding-bottom: calc(170px + env(safe-area-inset-bottom, 0px)) !important;
  }

  .wf-topbar,
  .wf-heroCard,
  .wf-panel:not(.wf-panel--editor) {
    border-radius: 22px !important;
  }

  .wf-panel--editor {
    width: 100% !important;
    margin: 10px auto 0 !important;
    padding: 14px 12px calc(150px + env(safe-area-inset-bottom, 0px)) !important;
    border-radius: 24px !important;
    background: #ffffff !important;
    box-shadow: 0 18px 48px rgba(15, 23, 42, 0.1) !important;
  }

  .wf-panel--editor .wf-panel__head {
    display: block !important;
    margin-bottom: 14px !important;
  }

  .wf-panel--editor .wf-panel__head h2 {
    font-size: 25px !important;
    line-height: 1.05 !important;
    letter-spacing: -0.055em !important;
  }

  .wf-panel--editor .wf-panel__head p {
    margin-top: 7px !important;
    font-size: 13px !important;
    line-height: 1.45 !important;
  }

  .wf-editorPreviewLayout {
    display: grid !important;
    grid-template-columns: 1fr !important;
    gap: 14px !important;
  }

  .wf-editorForm,
  .wf-livePreview {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
  }

  .wf-editorGrid {
    grid-template-columns: 1fr !important;
    gap: 10px !important;
  }

  .wf-editorField {
    gap: 6px !important;
  }

  .wf-editorField span {
    font-size: 10px !important;
    letter-spacing: 0.09em !important;
  }

  .wf-editorField input,
  .wf-editorField select {
    min-height: 48px !important;
    height: 48px !important;
    padding: 11px 13px !important;
    border-radius: 16px !important;
    font-size: 14px !important;
    background: #fbfcff !important;
  }

  .wf-editorField textarea {
    min-height: 112px !important;
    padding: 12px 13px !important;
    border-radius: 17px !important;
    font-size: 14px !important;
    line-height: 1.45 !important;
    background: #fbfcff !important;
  }

  .wf-logoUpload__box {
    grid-template-columns: 48px minmax(0, 1fr) !important;
    min-height: 76px !important;
    padding: 11px !important;
    border-radius: 18px !important;
  }

  .wf-livePreview {
    position: relative !important;
    top: auto !important;
    order: 2 !important;
  }

  .wf-previewJobCard,
  .wf-previewDetailCard {
    width: 100% !important;
    max-width: 100% !important;
    min-height: 0 !important;
    padding: 16px !important;
    border-radius: 24px !important;
    box-shadow: 0 16px 38px rgba(15, 23, 42, 0.09) !important;
  }

  .wf-previewJobCard h3 {
    font-size: 22px !important;
    line-height: 1.08 !important;
    letter-spacing: -0.045em !important;
  }

  .wf-previewJobCard p,
  .wf-previewDetailCard__text p {
    font-size: 13px !important;
    line-height: 1.5 !important;
  }

  .wf-previewJobCard__facts,
  .wf-previewDetailCard__grid {
    grid-template-columns: 1fr !important;
    gap: 8px !important;
  }

  .wf-previewJobCard__media {
    grid-template-columns: 1fr !important;
  }

  .wf-previewJobCard__photo,
  .wf-previewJobCard__photo img {
    min-height: 150px !important;
  }

  .wf-previewJobCard__top,
  .wf-previewJobCard__meta,
  .wf-previewDetailCard__head {
    flex-direction: column !important;
    align-items: flex-start !important;
  }

  .wf-previewJobCard__chips {
    gap: 6px !important;
  }

  .wf-previewJobCard__chips span,
  .wf-previewJobCard__tag {
    white-space: normal !important;
  }

  .wf-editorActions {
    position: fixed !important;
    left: 10px !important;
    right: 10px !important;
    bottom: calc(10px + env(safe-area-inset-bottom, 0px)) !important;
    z-index: 9999 !important;
    margin: 0 !important;
    padding: 9px !important;
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 8px !important;
    border-radius: 20px !important;
  }

  .wf-editorActions .wf-btn {
    width: 100% !important;
    min-height: 48px !important;
  }
}
/* /TM_WORK_MOBILE_TABLET_EDITOR_PRO_UI_V1 */

</style>
