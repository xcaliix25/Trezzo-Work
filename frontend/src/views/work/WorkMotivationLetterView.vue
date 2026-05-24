<template>
  <section class="ml-page">
    <div class="ml-shell">
      <header class="ml-hero">
        <nav class="ml-nav">
          <button type="button" class="ml-glassBtn" @click="goBackSafe">← Zpět</button>
          <button type="button" class="ml-glassBtn" @click="goToSocialHome">⌂ Domů</button>
        </nav>

        <div class="ml-hero__grid">
          <div>
            <div class="ml-eyebrow">TREZZO / WORK CV DOPIS</div>
            <h1>Motivační dopis, který naváže na tvoje CV.</h1>
            <p>
              Moderní průvodce pro tvorbu motivačního dopisu, který působí osobně,
              profesionálně a sedí ke konkrétní pracovní nabídce.
            </p>
          </div>

          <div class="ml-heroCard">
            <span>✍️</span>
            <strong>{{ activeTemplateName }}</strong>
            <small>šablony → obsah → náhled → export</small>
          </div>
        </div>
      </header>

      <section class="ml-layout">
        <aside class="ml-card ml-card--templates">
          <div class="ml-card__head">
            <h2>Šablony</h2>
            <p>Vyber tón dopisu.</p>
          </div>

          <!-- TM_WORK_MOTIVATION_TEMPLATE_DROPDOWN_V1 -->
          <div class="ml-templateDropdown">
            <button
              type="button"
              class="ml-templateDropdown__button"
              @click="templateDropdownOpen = !templateDropdownOpen"
            >
              <span class="ml-templateDropdown__icon">{{ activeTemplate.icon }}</span>
              <span>
                <strong>{{ activeTemplateName }}</strong>
                <small>{{ activeTemplate.description }}</small>
              </span>
              <b>{{ templateDropdownOpen ? "⌃" : "⌄" }}</b>
            </button>

            <div v-if="templateDropdownOpen" class="ml-templateDropdown__menu">
              <button
                v-for="template in templates"
                :key="template.id"
                type="button"
                class="ml-templateDropdown__item"
                :class="{ 'is-active': selectedTemplate === template.id }"
                @click="selectMotivationTemplate(template.id)"
              >
                <span>{{ template.icon }}</span>
                <span>
                  <strong>{{ template.name }}</strong>
                  <small>{{ template.description }}</small>
                </span>
              </button>
            </div>
          </div>
          <!-- /TM_WORK_MOTIVATION_TEMPLATE_DROPDOWN_V1 -->
          <!-- TM_WORK_MOTIVATION_PROFI_PROPOSALS_V1 -->
          <div class="ml-profiProposals">
            <button
              type="button"
              class="ml-profiProposals__toggle"
              @click="profiProposalsOpen = !profiProposalsOpen"
            >
              <span>⚡</span>
              <span>
                <strong>Profi návrhy</strong>
                <small>Rychlý základ dopisu podle typu pozice.</small>
              </span>
              <b>{{ profiProposalsOpen ? "⌃" : "⌄" }}</b>
            </button>

            <div v-if="profiProposalsOpen" class="ml-profiProposals__grid">
              <button
                v-for="proposal in motivationProposals"
                :key="proposal.id"
                type="button"
                class="ml-profiProposal"
                @click="applyMotivationProposal(proposal.id)"
              >
                <span>{{ proposal.icon }}</span>
                <strong>{{ proposal.name }}</strong>
                <small>{{ proposal.description }}</small>
              </button>
            </div>
          </div>
          <!-- /TM_WORK_MOTIVATION_PROFI_PROPOSALS_V1 -->
        </aside>

        <main class="ml-card ml-card--editor">
          <div class="ml-card__head ml-card__head--split">
            <div>
              <h2>Obsah dopisu</h2>
              <p>Vyplň základ a náhled se bude tvořit automaticky.</p>
            </div>

            <div class="ml-actionRow">
              <!-- TM_WORK_MOTIVATION_PDF_BUTTONS_V1 -->
              <button type="button" class="ml-primaryBtn" @click="downloadMotivationPdf">
                📄 Stáhnout PDF
              </button>
              <button type="button" class="ml-glassBtn" @click="downloadMotivationTxt">
                📝 TXT
              </button>
              <button type="button" class="ml-primaryBtn" @click="savePersonalDocument">
                {{ savingDocument ? "Ukládám…" : "Uložit draft" }}
              </button>
              <!-- /TM_WORK_MOTIVATION_PDF_BUTTONS_V1 -->
            </div>
          </div>

          <div class="ml-form">
            <label class="ml-field">
              <span>Jméno a příjmení</span>
              <input v-model="form.fullName" type="text" placeholder="Např. Jan Novák" />
            </label>

            <label class="ml-field">
              <span>Pozice</span>
              <input v-model="form.position" type="text" placeholder="Např. Frontend vývojář" />
            </label>

            <label class="ml-field">
              <span>Firma</span>
              <input v-model="form.company" type="text" placeholder="Např. ABC s.r.o." />
            </label>

            <label class="ml-field">
              <span>Silná stránka</span>
              <input v-model="form.strength" type="text" placeholder="Např. komunikace, analytika, vedení týmu" />
            </label>

            <label class="ml-field ml-field--wide">
              <span>Proč tě pozice zaujala</span>
              <textarea
                v-model="form.reason"
                rows="4"
                placeholder="Napiš krátce, proč je tahle práce pro tebe zajímavá..."
              />
            </label>

            <label class="ml-field ml-field--wide">
              <span>Co můžeš nabídnout</span>
              <textarea
                v-model="form.value"
                rows="4"
                placeholder="Zkušenosti, výsledky, styl práce, motivace..."
              />
            </label>
          </div>
        </main>

        <aside class="ml-preview">
          <article class="ml-paper" :class="`ml-paper--${selectedTemplate}`">
            <div class="ml-paper__top">
              <div>
                <strong>{{ form.fullName || "Tvoje jméno" }}</strong>
                <span>Motivační dopis</span>
              </div>
              <div class="ml-paper__badge">{{ activeTemplateName }}</div>
            </div>

            <h2 v-if="!isCustomTemplate">
              Žádost o pozici {{ form.position || "název pozice" }}
              <template v-if="form.company"> ve společnosti {{ form.company }}</template>
            </h2>

            <p v-if="!isCustomTemplate">Dobrý den,</p>

            <template v-if="isCustomTemplate">
              <p
                v-for="(paragraph, index) in customLetterParagraphs"
                :key="'custom-letter-' + index"
              >
                <strong v-if="paragraph.strong">{{ paragraph.text }}</strong>
                  <template v-else>{{ paragraph.text }}</template>
              </p>
              <p v-if="!customLetterParagraphs.length">
                Sem vlož vlastní motivační dopis.
              </p>
            </template>

            <template v-else>
              <p
                v-for="(paragraph, index) in motivationPreviewParagraphs"
                :key="'motivation-preview-' + selectedTemplate + '-' + index"
              >
                {{ paragraph }}
              </p>
            </template>

            <p class="ml-signature">
              S pozdravem<br />
              {{ form.fullName || "Tvoje jméno" }}
            </p>
          </article>
        </aside>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import {
  getMotivationLetterTemplate,
  motivationLetterTemplates,
} from "@/lib/work/motivationLetterTemplates";

const router = useRouter();

const selectedTemplate = ref("professional");
const templateDropdownOpen = ref(false);
const profiProposalsOpen = ref(false);
const savingDocument = ref(false);

const customMotivationTemplate = {
  id: "custom",
  icon: "✍️",
  name: "Vlastní",
  description: "Čistý dopis bez automatického doplňování textů.",
  tone: "vlastní",
  intro: "",
  valueIntro: "",
  closing: "",
};

const templates = [customMotivationTemplate, ...motivationLetterTemplates];

function selectMotivationTemplate(id) {
  selectedTemplate.value = String(id || "professional");
  templateDropdownOpen.value = false;
}

const motivationProposals = [
  {
    id: "direct-production",
    icon: "⚙️",
    name: "Výroba / provoz",
    description: "Věcný dopis pro dělnické, výrobní a provozní pozice.",
    template: "professional",
    strength: "spolehlivost, dochvilnost, zodpovědný přístup a ochota pracovat podle nastavených postupů",
    reason: "Zaujala mě stabilita pozice, praktická náplň práce a možnost uplatnit zodpovědný přístup v běžném provozu.",
    value: "Mohu nabídnout pracovitost, samostatnost, respektování pravidel a ochotu rychle se zaučit do konkrétních činností."
  },
  {
    id: "it-junior",
    icon: "💻",
    name: "IT / junior",
    description: "Moderní dopis pro juniorní IT, testování a webové role.",
    template: "professional",
    strength: "rychlé učení, systematičnost, technické přemýšlení a schopnost ověřovat výsledek v reálné aplikaci",
    reason: "Pozice mě zaujala propojením technologie, praktického řešení problémů a možnosti dále růst v profesionálním týmu.",
    value: "Mohu nabídnout pečlivý přístup, schopnost popsat problém srozumitelně, práci s detaily a chuť učit se nové nástroje i postupy."
  },
  {
    id: "office-admin",
    icon: "🗂️",
    name: "Administrativa",
    description: "Čistý dopis pro office, podporu týmu a evidenci.",
    template: "professional",
    strength: "pečlivost, organizovanost, spolehlivá komunikace a schopnost dotahovat úkoly",
    reason: "Zaujala mě možnost pracovat s informacemi, podporovat chod týmu a podílet se na přehledné organizaci každodenní agendy.",
    value: "Mohu nabídnout zodpovědnost, pořádek v dokumentech, samostatnost a profesionální přístup ke komunikaci."
  },
  {
    id: "sales-support",
    icon: "🤝",
    name: "Obchod / podpora",
    description: "Lidský tón pro zákaznickou péči, obchod a komunikaci.",
    template: "creative",
    strength: "komunikace, empatie, trpělivost a schopnost hledat praktické řešení pro zákazníka",
    reason: "Pozice mě zaujala kontaktem s lidmi, možností řešit jejich potřeby a podílet se na dobré zkušenosti se službou nebo produktem.",
    value: "Mohu nabídnout příjemné vystupování, aktivní naslouchání, zodpovědnost a schopnost zachovat profesionální tón i v náročnější situaci."
  },
  {
    id: "manager-senior",
    icon: "📈",
    name: "Seniornější tón",
    description: "Sebevědomější dopis pro koordinaci, vedení a odpovědnější role.",
    template: "executive",
    strength: "samostatnost, rozhodnost, přehled nad prioritami a schopnost nést odpovědnost za výsledek",
    reason: "Zaujala mě odpovědnost spojená s pozicí, prostor pro organizaci práce a možnost přinést konkrétní výsledky.",
    value: "Mohu nabídnout systematický přístup, schopnost nastavovat priority, komunikovat s lidmi a dotahovat úkoly do funkčního výsledku."
  }
];

function applyMotivationProposal(id) {
  const proposal = motivationProposals.find((item) => item.id === id);
  if (!proposal) return;

  selectedTemplate.value = proposal.template || "professional";
  templateDropdownOpen.value = false;
  profiProposalsOpen.value = false;

  form.strength = proposal.strength || "";
  form.reason = proposal.reason || "";
  form.value = proposal.value || "";

  saveMotivationAutosave();
}

const form = reactive({
  fullName: "",
  position: "",
  company: "",
  strength: "",
  reason: "",
  value: "",
});


onMounted(() => {
  try {
    const raw = localStorage.getItem("trezzo_cv");
    if (!raw) return;

    const cv = JSON.parse(raw);
    const cvForm = cv?.form && typeof cv.form === "object" ? cv.form : cv;

    if (cvForm.fullName && !form.fullName) form.fullName = cvForm.fullName;
    if (cvForm.role && !form.position) form.position = cvForm.role;
    if (cvForm.skills && !form.strength) form.strength = cvForm.skills;
    if (cvForm.summary && !form.reason) form.reason = cvForm.summary;

  } catch (e) {
    console.warn("CV autofill fail", e);
  }
});


const activeTemplate = computed(() => {
  if (selectedTemplate.value === "custom") return customMotivationTemplate;
  return getMotivationLetterTemplate(selectedTemplate.value);
});

const isCustomTemplate = computed(() => selectedTemplate.value === "custom");

function cleanCustomLetterText(value) {
  return String(value || "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .trim();
}

const customLetterParagraphs = computed(() => {
  return [
    {
      text: form.position ? `Žádost o pozici ${form.position}${form.company ? ` ve společnosti ${form.company}` : ""}` : "",
      strong: true,
    },
    {
      text: form.strength ? `Silná stránka: ${form.strength}` : "",
      strong: true,
    },
    ...[cleanCustomLetterText(form.reason), cleanCustomLetterText(form.value)]
      .filter(Boolean)
      .join("\n\n")
      .split(/\n{2,}/)
      .map((part) => ({ text: part.trim(), strong: false })),
  ]
    .filter((paragraph) => paragraph.text);
});

const activeTemplateName = computed(() => activeTemplate.value?.name || "Profesionální");

const motivationPreviewParagraphs = computed(() => {
  const templateId = String(selectedTemplate.value || "professional");
  const company = String(form.company || "společnosti").trim();
  const position = String(form.position || "danou pozici").trim();
  const reason = String(form.reason || activeTemplate.value?.intro || "").trim();
  const strength = String(
    form.strength ||
      "zodpovědný přístup, pečlivost a schopnost rychle se přizpůsobit požadavkům pozice",
  ).trim();
  const value = String(
    form.value ||
      "Do práce přináším samostatnost, chuť učit se nové věci a snahu odvádět kvalitní výsledek.",
  ).trim();

  const variants = {
    professional: [
      `Reaguji na nabídku pozice ${position} ve společnosti ${company}. ${reason}`,
      `Za svůj hlavní přínos považuji ${strength}. ${value}`,
      "Rád se osobně představím a proberu, jak mohu být pro váš tým konkrétním přínosem.",
    ],
    creative: [
      `Vaše nabídka na pozici ${position} mě zaujala tím, že dává prostor propojit osobní přístup, nápad a praktický výsledek. ${reason}`,
      `Do týmu mohu přinést především ${strength}. ${value}`,
      "Budu rád za možnost ukázat, že za motivací stojí i konkrétní přístup a chuť odvést dobrou práci.",
    ],
    executive: [
      `Zaujala mě příležitost ucházet se o pozici ${position} ve společnosti ${company}, protože v ní vidím prostor pro odpovědnost, výsledky a dlouhodobý přínos. ${reason}`,
      `Nabídnout mohu zejména ${strength}. ${value}`,
      "Rád při osobním jednání konkrétněji vysvětlím, jak mohu přispět k cílům firmy i fungování týmu.",
    ],
    student: [
      `Rád bych se ucházel o pozici ${position}. ${reason}`,
      `I když jsem na začátku profesní cesty, mohu nabídnout ${strength}. ${value}`,
      "Budu rád za šanci ukázat motivaci, férový přístup a ochotu rychle se učit.",
    ],
    it: [
      `Zaujala mě pozice ${position}, protože propojuje technické myšlení, řešení problémů a práci na reálném produktu. ${reason}`,
      `Do týmu mohu přinést ${strength}. ${value}`,
      "Rád osobně ukážu, jak přemýšlím nad kvalitou, funkčností a praktickým posunem produktu.",
    ],
    sales: [
      `Reaguji na pozici ${position}, která mě zaujala kontaktem s lidmi, komunikací a možností přispět k dobré zákaznické zkušenosti. ${reason}`,
      `Nabídnout mohu hlavně ${strength}. ${value}`,
      "Rád proberu, jak mohu pomoci s péčí o zákazníky, obchodní komunikací a dlouhodobou spoluprací.",
    ],
    admin: [
      `Zaujala mě pozice ${position}, protože odpovídá mému zájmu o pořádek, administrativu a spolehlivou podporu chodu týmu. ${reason}`,
      `Nabídnout mohu zejména ${strength}. ${value}`,
      "Budu rád za možnost osobně ukázat svůj přístup, přesnost a schopnost dotahovat úkoly.",
    ],
    careerChange: [
      `Pozice ${position} mě zaujala jako smysluplný krok, kde mohu využít dosavadní zkušenosti novým směrem. ${reason}`,
      `Z předchozí praxe si přináším ${strength}. ${value}`,
      "Rád osobně vysvětlím svou motivaci a ukážu, proč může být můj pohled pro tým přínosem.",
    ],
    partTime: [
      `Rád bych se ucházel o pozici ${position}. ${reason}`,
      `Nabídnout mohu především ${strength}. ${value}`,
      "Budu rád za možnost krátkého pohovoru a domluvu na případné spolupráci.",
    ],
    premium: [
      `Vaše nabídka na pozici ${position} mě zaujala nejen obsahem práce, ale i možností být součástí prostředí, kde se očekává kvalita a odpovědnost. ${reason}`,
      `Za svůj hlavní přínos považuji ${strength}. ${value}`,
      "Rád se osobně představím a ukážu, jak mohu přispět ke kvalitnímu fungování vašeho týmu.",
    ],
  };

  return variants[templateId] || variants.professional;
});

function buildMotivationLetterText() {
  const companyPart = form.company ? ` ve společnosti ${form.company}` : "";

  if (isCustomTemplate.value) {
    return [
      form.fullName || "Tvoje jméno",
      "Motivační dopis",
      "",
      form.position ? `Žádost o pozici ${form.position}${form.company ? ` ve společnosti ${form.company}` : ""}` : "",
      form.strength ? `Silná stránka: ${form.strength}` : "",
      cleanCustomLetterText(form.reason),
      cleanCustomLetterText(form.value),
    ].filter(Boolean).join("\n");
  }

  return [
    form.fullName || "Tvoje jméno",
    "Motivační dopis",
    "",
    `Žádost o pozici ${form.position || "název pozice"}${companyPart}`,
    "",
    "Dobrý den,",
    "",
    `${activeTemplate.value?.intro || ""} ${form.reason || ""}`.trim(),
    "",
    `${activeTemplate.value?.valueIntro || "Věřím, že mohu nabídnout především"} ${form.strength || "silnou kombinaci praxe, zodpovědnosti a chuti posouvat věci dopředu"}. ${form.value || "Do práce přináším pečlivost, samostatnost a schopnost rychle se učit nové věci."}`.trim(),
    "",
    activeTemplate.value?.closing || "",
    "",
    "S pozdravem",
    form.fullName || "Tvoje jméno",
  ].join("\n");
}

// TM_WORK_MOTIVATION_AUTOSAVE_EXPORT_V1
const ML_AUTOSAVE_KEY = "trezzo_motivation_letter_autosave_v1";
let mlAutosaveReady = false;

function saveMotivationAutosave() {
  if (!mlAutosaveReady || typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      ML_AUTOSAVE_KEY,
      JSON.stringify({
        template: selectedTemplate.value,
        form: { ...form },
        savedAt: new Date().toISOString(),
      }),
    );
  } catch (_) {}
}

function restoreMotivationAutosave() {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(ML_AUTOSAVE_KEY);
    if (!raw) return;

    const data = JSON.parse(raw);
    if (data?.template) selectedTemplate.value = String(data.template);

    if (data?.form && typeof data.form === "object") {
      Object.keys(form).forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(data.form, key)) {
          form[key] = data.form[key];
        }
      });
    }
  } catch (_) {}
}

function motivationFileName(ext = "pdf") {
  const base = String(form.fullName || form.position || "motivacni-dopis")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

  return `${base || "motivacni-dopis"}.${ext}`;
}

/* TM_WORK_MOTIVATION_PUBLIC_ACTION_GUARD_V1 */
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

function currentMotivationReturnPath() {
  try {
    return String(window.location.pathname || "/prace/motivacni-dopis") +
      String(window.location.search || "");
  } catch (_) {
    return "/prace/motivacni-dopis";
  }
}

function goLoginForMotivationAction(action = "work-motivation-action") {
  router
    .push({
      path: "/login",
      query: {
        redirect: currentMotivationReturnPath(),
        action,
      },
    })
    .catch(() => {});
}

function requireAuthForMotivationAction(action = "work-motivation-action") {
  if (hasAuthHint()) return true;
  goLoginForMotivationAction(action);
  return false;
}
/* /TM_WORK_MOTIVATION_PUBLIC_ACTION_GUARD_V1 */

function downloadMotivationTxt() {
  if (!requireAuthForMotivationAction("download-work-motivation-txt")) return;

  const blob = new Blob([buildMotivationLetterText()], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = motivationFileName("txt");
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function downloadMotivationPdf() {
  if (!requireAuthForMotivationAction("download-work-motivation-pdf")) return;

  const paper = document.querySelector(".ml-paper");
  if (!paper) {
    alert("Náhled motivačního dopisu nebyl nalezen.");
    return;
  }

  let html2pdfFactory = null;

  try {
    const mod = await import("html2pdf.js");
    html2pdfFactory =
      typeof mod?.default === "function"
        ? mod.default
        : typeof mod === "function"
          ? mod
          : typeof mod?.default?.default === "function"
            ? mod.default.default
            : null;

    if (typeof html2pdfFactory !== "function") {
      throw new Error("html2pdf.js nebyl načten jako funkce.");
    }
  } catch (e) {
    alert(String(e?.message || "PDF export není dostupný."));
    return;
  }

  const host = document.createElement("div");
  const clone = paper.cloneNode(true);

  host.setAttribute("data-tm", "TM_WORK_MOTIVATION_PDF_HOST_V1");
  host.style.position = "fixed";
  host.style.left = "0";
  host.style.top = "0";
  host.style.width = "210mm";
  host.style.minHeight = "297mm";
  host.style.margin = "0";
  host.style.padding = "0";
  host.style.background = "#ffffff";
  host.style.zIndex = "2147483647";
  host.style.pointerEvents = "none";
  host.style.overflow = "hidden";

  clone.style.width = "210mm";
  clone.style.minHeight = "297mm";
  clone.style.margin = "0";
  clone.style.borderRadius = "0";
  clone.style.boxShadow = "none";
  clone.style.background = "#ffffff";
  clone.style.color = "#111827";

  host.appendChild(clone);
  document.body.appendChild(host);

  try {
    await html2pdfFactory()
      .set({
        margin: 0,
        filename: motivationFileName("pdf"),
        image: { type: "jpeg", quality: 1 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          logging: false,
          windowWidth: Math.round((210 / 25.4) * 96),
          windowHeight: Math.round((297 / 25.4) * 96),
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
          compress: true,
        },
        pagebreak: { mode: [] },
      })
      .from(clone)
      .save();
  } catch (e) {
    alert(String(e?.message || "PDF se nepodařilo vytvořit."));
  } finally {
    host.remove();
  }
}

onMounted(() => {
  restoreMotivationAutosave();
  mlAutosaveReady = true;
});

watch(
  [selectedTemplate, form],
  () => {
    saveMotivationAutosave();
  },
  { deep: true },
);
// /TM_WORK_MOTIVATION_AUTOSAVE_EXPORT_V1

async function savePersonalDocument() {
  if (!requireAuthForMotivationAction("save-work-motivation-draft")) return;
  if (savingDocument.value) return;
  savingDocument.value = true;

  try {
    const title = `${form.position || "Motivační dopis"}${form.company ? ` – ${form.company}` : ""}`.trim();

    const res = await fetch("/api/work/personal-documents", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "motivation_letter",
        title,
        templateId: selectedTemplate.value,
        format: "json",
        content: {
          form: { ...form },
          template: activeTemplate.value,
        },
        plainText: buildMotivationLetterText(),
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(data?.message || data?.error?.message || `HTTP ${res.status}`);
    }

    window.alert("✅ Dokument je uložený v Osobní složce.");
  } catch (err) {
    console.error("savePersonalDocument failed", err);
    window.alert(`Nepodařilo se uložit dokument: ${err?.message || "neznámá chyba"}`);
  } finally {
    savingDocument.value = false;
  }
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
</script>

<style scoped>
.ml-page {
  min-height: 100%;
  padding: 24px;
  color: #e5e7eb;
  background:
    radial-gradient(circle at 14% 0%, rgba(59, 130, 246, 0.22), transparent 34%),
    radial-gradient(circle at 88% 14%, rgba(168, 85, 247, 0.2), transparent 34%),
    linear-gradient(135deg, #07111f 0%, #0b1020 46%, #120b24 100%);
}

.ml-shell {
  width: min(100%, 1440px);
  margin: 0 auto;
  display: grid;
  gap: 22px;
}

/* unified Trezzo glass card system */
.ml-hero,
.ml-card,
.ml-preview,
.ml-heroCard,
.ml-template {
  border: 1px solid rgba(255, 255, 255, 0.085);
  background:
    linear-gradient(145deg, rgba(15, 23, 42, 0.88), rgba(17, 24, 39, 0.68)),
    radial-gradient(circle at 18% 0%, rgba(96, 165, 250, 0.12), transparent 38%);
  box-shadow:
    0 22px 58px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.035);
  backdrop-filter: blur(22px);
}

.ml-hero,
.ml-card,
.ml-preview {
  position: relative;
  overflow: hidden;
  border-radius: 30px;
}

.ml-hero {
  padding: 22px;
}

.ml-nav {
  display: flex;
  gap: 10px;
  margin-bottom: 22px;
}

.ml-glassBtn,
.ml-primaryBtn {
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  padding: 11px 16px;
  font-weight: 900;
  cursor: pointer;
  color: #fff;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.92), rgba(168, 85, 247, 0.9));
  box-shadow: 0 14px 34px rgba(99, 102, 241, 0.26);
  transition:
    transform 0.16s ease,
    box-shadow 0.16s ease,
    border-color 0.16s ease;
}

.ml-glassBtn:hover,
.ml-primaryBtn:hover,
.ml-template:hover {
  transform: translateY(-1px);
}

.ml-primaryBtn {
  background:
    linear-gradient(145deg, rgba(15, 23, 42, 0.88), rgba(17, 24, 39, 0.68)),
    radial-gradient(circle at 18% 0%, rgba(96, 165, 250, 0.1), transparent 38%);
  box-shadow:
    0 14px 34px rgba(0, 0, 0, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.ml-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 290px;
  gap: 24px;
  align-items: end;
}

.ml-eyebrow {
  color: #93c5fd;
  font-size: 12px;
  font-weight: 950;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ml-hero h1 {
  margin: 12px 0;
  max-width: 780px;
  color: #f8fafc;
  font-size: clamp(38px, 5vw, 72px);
  line-height: 0.95;
  letter-spacing: -0.065em;
}

.ml-hero p {
  max-width: 760px;
  color: #a8b3c7;
  font-size: 17px;
  line-height: 1.65;
}

.ml-heroCard {
  min-height: 210px;
  border-radius: 30px;
  padding: 24px;
  display: grid;
  align-content: end;
  gap: 8px;
  color: #e5e7eb;
}

.ml-heroCard span {
  font-size: 34px;
}

.ml-heroCard strong {
  color: #f8fafc;
  font-size: 23px;
  letter-spacing: -0.04em;
}

.ml-heroCard small {
  color: #91a0b4;
  font-weight: 900;
}

.ml-layout {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr) 430px;
  gap: 22px;
  align-items: start;
}

.ml-card,
.ml-preview {
  padding: 22px;
}

.ml-card__head h2 {
  margin: 0 0 6px;
  color: #f8fafc;
  font-size: 22px;
  letter-spacing: -0.035em;
}

.ml-card__head p {
  margin: 0;
  color: #8fa0b8;
}

.ml-card__head--split {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}

.ml-actionRow {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
}

.ml-templateList {
  display: grid;
  gap: 12px;
  margin-top: 18px;
}

.ml-template {
  display: grid;
  gap: 5px;
  border-radius: 22px;
  color: #e5e7eb;
  padding: 16px;
  text-align: left;
  cursor: pointer;
  transition:
    transform 0.16s ease,
    background 0.16s ease,
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

.ml-template.is-active {
  border-color: rgba(74, 222, 128, 0.3);
  background:
    linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(17, 24, 39, 0.72)),
    radial-gradient(circle at 18% 0%, rgba(74, 222, 128, 0.18), transparent 38%),
    radial-gradient(circle at 100% 30%, rgba(59, 130, 246, 0.14), transparent 34%);
  box-shadow:
    0 22px 58px rgba(0, 0, 0, 0.3),
    inset 0 0 0 1px rgba(74, 222, 128, 0.1);
}

.ml-template span {
  font-size: 24px;
}

.ml-template strong {
  color: #f8fafc;
}

.ml-template small {
  color: #91a0b4;
  line-height: 1.35;
}

.ml-template.is-active small {
  color: rgba(226, 232, 240, 0.86);
}

.ml-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 22px;
}

.ml-field {
  display: grid;
  gap: 8px;
}

.ml-field--wide {
  grid-column: 1 / -1;
}

.ml-field span {
  color: #aebbd0;
  font-size: 13px;
  font-weight: 900;
}

.ml-field input,
.ml-field textarea {
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.085);
  border-radius: 18px;
  color: #f8fafc;
  padding: 14px 15px;
  outline: none;
  background: rgba(255, 255, 255, 0.055);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}

.ml-field input::placeholder,
.ml-field textarea::placeholder {
  color: rgba(203, 213, 225, 0.46);
}

.ml-field input:focus,
.ml-field textarea:focus {
  border-color: rgba(96, 165, 250, 0.45);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.05),
    0 0 0 4px rgba(59, 130, 246, 0.12);
}

.ml-paper {
  box-sizing: border-box;
  min-height: 620px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border-radius: 24px;
  padding: 28px;
  color: #111827;
  box-shadow:
    0 22px 55px rgba(0, 0, 0, 0.22),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.ml-paper--creative {
  background: linear-gradient(180deg, #ffffff, #fff7fb);
}

.ml-paper--executive {
  background: linear-gradient(180deg, #ffffff, #f7f8fb);
}

.ml-paper__top {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: flex-start;
  margin-bottom: 34px;
}

.ml-paper__top strong,
.ml-paper__top span {
  display: block;
}

.ml-paper__top strong {
  font-size: 18px;
  letter-spacing: -0.025em;
}

.ml-paper__top span {
  color: #667085;
  margin-top: 4px;
}

.ml-paper__badge {
  border-radius: 999px;
  padding: 8px 12px;
  background: #eef2ff;
  color: #334155;
  font-size: 12px;
  font-weight: 950;
}

.ml-paper h2 {
  margin: 0 0 26px;
  font-size: 28px;
  line-height: 1.16;
  letter-spacing: -0.04em;
}

.ml-paper p {
  color: #465264;
  line-height: 1.72;
  margin: 0 0 18px;
}

.ml-signature {
  margin-top: 34px;
  color: #172033 !important;
  font-weight: 850;
}

@media (max-width: 1180px) {
  .ml-hero__grid,
  .ml-layout {
    grid-template-columns: 1fr;
  }

  .ml-preview {
    order: 3;
  }
}

@media (max-width: 640px) {
  .ml-page {
    padding: 12px;
  }

  .ml-shell {
    gap: 14px;
  }

  .ml-hero,
  .ml-card,
  .ml-preview {
    border-radius: 24px;
    padding: 16px;
  }

  .ml-nav {
    position: sticky;
    top: 10px;
    z-index: 20;
    margin-bottom: 18px;
  }

  .ml-glassBtn,
  .ml-primaryBtn {
    min-height: 44px;
    padding: 10px 14px;
  }

  .ml-hero__grid {
    gap: 16px;
  }

  .ml-hero h1 {
    font-size: clamp(34px, 12vw, 48px);
  }

  .ml-hero p {
    font-size: 15px;
  }

  .ml-heroCard {
    min-height: 150px;
    border-radius: 24px;
  }

  .ml-layout {
    gap: 14px;
  }

  .ml-card__head--split {
    align-items: flex-start;
    flex-direction: column;
  }

  .ml-form {
    grid-template-columns: 1fr;
  }

  .ml-templateList {
    grid-template-columns: 1fr;
  }

  .ml-paper {
    min-height: auto;
    padding: 22px;
    border-radius: 22px;
  }

  .ml-paper h2 {
    font-size: 24px;
  }
}

/* TM_WORK_MOTIVATION_PDF_STYLE_V1 */
@media print {
  .ml-page {
    padding: 0 !important;
    background: #ffffff !important;
  }

  .ml-hero,
  .ml-card,
  .ml-nav,
  .ml-card--templates,
  .ml-card--editor {
    display: none !important;
  }

  .ml-shell,
  .ml-layout,
  .ml-preview {
    display: block !important;
    width: 210mm !important;
    margin: 0 !important;
    padding: 0 !important;
    background: #ffffff !important;
    box-shadow: none !important;
    border: 0 !important;
  }

  .ml-paper {
    width: 210mm !important;
    min-height: 297mm !important;
    margin: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    break-after: auto !important;
    page-break-after: auto !important;
    print-color-adjust: exact !important;
    -webkit-print-color-adjust: exact !important;
  }
}
/* /TM_WORK_MOTIVATION_PDF_STYLE_V1 */

/* TM_WORK_MOTIVATION_TEMPLATE_DROPDOWN_STYLE_V1 */
.ml-templateDropdown {
  position: relative;
  margin-top: 18px;
}

.ml-templateDropdown__button,
.ml-templateDropdown__item {
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.105);
  color: #e5e7eb;
  background:
    linear-gradient(145deg, rgba(15, 23, 42, 0.92), rgba(17, 24, 39, 0.72)),
    radial-gradient(circle at 12% 0%, rgba(96, 165, 250, 0.14), transparent 40%);
}

.ml-templateDropdown__button {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 28px;
  gap: 12px;
  align-items: center;
  border-radius: 22px;
  padding: 15px;
  text-align: left;
  cursor: pointer;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.28);
}

.ml-templateDropdown__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 16px;
  background: rgba(96, 165, 250, 0.16);
  font-size: 22px;
}

.ml-templateDropdown strong {
  display: block;
  color: #f8fafc;
  font-weight: 950;
}

.ml-templateDropdown small {
  display: block;
  margin-top: 4px;
  color: #91a0b4;
  line-height: 1.35;
}

.ml-templateDropdown__button b {
  color: #bfdbfe;
  font-size: 20px;
  text-align: center;
}

.ml-templateDropdown__menu {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 8px;
  max-height: 420px;
  overflow-y: auto;
  overflow-x: hidden;
  margin-top: 10px;
  padding: 10px;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(2, 6, 23, 0.88);
  box-shadow:
    0 18px 48px rgba(0, 0, 0, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(22px);
  overscroll-behavior: contain;
}

.ml-templateDropdown__item {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  border-radius: 18px;
  padding: 12px;
  text-align: left;
  cursor: pointer;
}

.ml-templateDropdown__item.is-active {
  border-color: rgba(74, 222, 128, 0.38);
  background:
    linear-gradient(145deg, rgba(15, 23, 42, 0.95), rgba(17, 24, 39, 0.84)),
    radial-gradient(circle at 12% 0%, rgba(74, 222, 128, 0.18), transparent 42%);
}
/* /TM_WORK_MOTIVATION_TEMPLATE_DROPDOWN_STYLE_V1 */

/* TM_WORK_MOTIVATION_PROFI_PROPOSALS_COLLAPSE_V1 */
.ml-profiProposals__toggle {
  width: 100%;
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr) 28px;
  gap: 12px;
  align-items: center;
  padding: 14px;
  border: 1px solid rgba(255, 255, 255, 0.105);
  border-radius: 22px;
  color: #e5e7eb;
  text-align: left;
  cursor: pointer;
  background:
    linear-gradient(145deg, rgba(15, 23, 42, 0.92), rgba(17, 24, 39, 0.72)),
    radial-gradient(circle at 12% 0%, rgba(168, 85, 247, 0.16), transparent 42%);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.24);
}

.ml-profiProposals__toggle > span:first-child {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 16px;
  background: rgba(168, 85, 247, 0.16);
  font-size: 20px;
}

.ml-profiProposals__toggle strong,
.ml-profiProposals__toggle small {
  display: block;
}

.ml-profiProposals__toggle strong {
  color: #f8fafc;
  font-weight: 950;
}

.ml-profiProposals__toggle small {
  margin-top: 4px;
  color: #91a0b4;
  line-height: 1.35;
}

.ml-profiProposals__toggle b {
  color: #bfdbfe;
  font-size: 20px;
  text-align: center;
}
/* /TM_WORK_MOTIVATION_PROFI_PROPOSALS_COLLAPSE_V1 */

/* TM_WORK_MOTIVATION_PROFI_PROPOSALS_STYLE_V1 */
.ml-profiProposals {
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
}

.ml-profiProposals__head {
  display: grid;
  gap: 4px;
  margin-bottom: 12px;
}

.ml-profiProposals__head span {
  width: fit-content;
  border-radius: 999px;
  padding: 5px 9px;
  background: rgba(96, 165, 250, 0.14);
  color: #bfdbfe;
  font-size: 10px;
  font-weight: 950;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}

.ml-profiProposals__head strong {
  color: #f8fafc;
  font-size: 16px;
  line-height: 1.1;
}

.ml-profiProposals__head small {
  color: #91a0b4;
  line-height: 1.35;
}

.ml-profiProposals__grid {
  display: grid;
  gap: 9px;
}

.ml-profiProposal {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 10px;
  align-items: start;
  width: 100%;
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.105);
  border-radius: 18px;
  color: #e5e7eb;
  text-align: left;
  cursor: pointer;
  background:
    linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(17, 24, 39, 0.7)),
    radial-gradient(circle at 12% 0%, rgba(168, 85, 247, 0.14), transparent 42%);
  transition:
    transform 0.16s ease,
    border-color 0.16s ease,
    background 0.16s ease;
}

.ml-profiProposal:hover {
  transform: translateY(-1px);
  border-color: rgba(96, 165, 250, 0.32);
}

.ml-profiProposal span {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 14px;
  background: rgba(96, 165, 250, 0.14);
  font-size: 18px;
}

.ml-profiProposal strong {
  display: block;
  color: #f8fafc;
  font-weight: 950;
}

.ml-profiProposal small {
  display: block;
  margin-top: 4px;
  color: #91a0b4;
  line-height: 1.35;
}
/* /TM_WORK_MOTIVATION_PROFI_PROPOSALS_STYLE_V1 */


/* TM_WORK_MOTIVATION_WORK_HERO_THEME_V1 */
/* Hero sjednocený s Trezzo Work landing stylem */
.ml-page{
  background:
    radial-gradient(circle at 16% 0%, rgba(91,92,240,.08), transparent 30%),
    linear-gradient(180deg,#fbfcff 0%,#f7f9fc 46%,#ffffff 100%) !important;
  color:#090d1a !important;
}

.ml-shell{
  width:min(1480px, calc(100% - 44px)) !important;
  max-width:none !important;
  margin:0 auto !important;
}

.ml-hero{
  position:relative !important;
  overflow:hidden !important;
  border-radius:34px !important;
  padding:42px 58px !important;
  min-height:390px !important;
  color:#ffffff !important;
  background:
    linear-gradient(90deg, rgba(2,6,23,.98) 0%, rgba(2,6,23,.94) 39%, rgba(15,23,42,.70) 62%, rgba(37,99,235,.22) 100%),
    radial-gradient(circle at 17% 20%, rgba(98,84,255,.34), transparent 31%),
    linear-gradient(135deg,#020617 0%,#0f172a 55%,#2b195c 100%) !important;
  border:1px solid rgba(255,255,255,.10) !important;
  box-shadow:0 28px 86px rgba(15,23,42,.18) !important;
}

.ml-hero::before{
  content:"" !important;
  position:absolute !important;
  inset:0 !important;
  background:
    linear-gradient(90deg, rgba(2,6,23,.12), rgba(2,6,23,.64)),
    radial-gradient(circle at 76% 42%, rgba(98,84,255,.34), transparent 22%) !important;
  pointer-events:none !important;
}

.ml-hero::after{
  content:"" !important;
  position:absolute !important;
  right:78px !important;
  top:92px !important;
  width:270px !important;
  height:190px !important;
  border-radius:34px !important;
  background:
    linear-gradient(135deg, rgba(255,255,255,.12), rgba(255,255,255,.04)),
    radial-gradient(circle at 20% 20%, rgba(99,102,241,.38), transparent 34%) !important;
  border:1px solid rgba(255,255,255,.14) !important;
  box-shadow:0 28px 70px rgba(0,0,0,.28) !important;
  pointer-events:none !important;
}

.ml-nav,
.ml-hero__grid{
  position:relative !important;
  z-index:2 !important;
}

.ml-nav{
  margin-bottom:34px !important;
}

.ml-hero .ml-glassBtn{
  border:1px solid rgba(255,255,255,.16) !important;
  background:rgba(255,255,255,.10) !important;
  color:#ffffff !important;
  box-shadow:none !important;
}

.ml-hero__grid{
  display:grid !important;
  grid-template-columns:minmax(0,1fr) 260px !important;
  gap:44px !important;
  align-items:center !important;
}

.ml-eyebrow{
  display:inline-flex !important;
  width:fit-content !important;
  min-height:34px !important;
  align-items:center !important;
  padding:0 15px !important;
  border-radius:999px !important;
  background:rgba(98,84,255,.30) !important;
  color:#dbeafe !important;
  border:1px solid rgba(165,180,252,.28) !important;
  font-size:12px !important;
  font-weight:950 !important;
  letter-spacing:.14em !important;
  text-transform:uppercase !important;
}

.ml-hero h1{
  max-width:830px !important;
  margin:24px 0 18px !important;
  color:#ffffff !important;
  font-size:clamp(48px,5.4vw,86px) !important;
  line-height:.91 !important;
  letter-spacing:-.075em !important;
  font-weight:950 !important;
}

.ml-hero h1::after{
  content:"" !important;
  display:block !important;
  width:132px !important;
  height:8px !important;
  margin-top:20px !important;
  border-radius:999px !important;
  background:linear-gradient(135deg,#6254ff,#4f46e5) !important;
}

.ml-hero p{
  max-width:710px !important;
  margin:0 !important;
  color:rgba(226,232,240,.86) !important;
  font-size:18px !important;
  line-height:1.62 !important;
  font-weight:650 !important;
}

.ml-heroCard{
  position:relative !important;
  z-index:3 !important;
  min-height:170px !important;
  border-radius:30px !important;
  padding:24px !important;
  display:grid !important;
  align-content:center !important;
  gap:12px !important;
  color:#ffffff !important;
  background:rgba(8,13,28,.74) !important;
  border:1px solid rgba(255,255,255,.13) !important;
  box-shadow:0 26px 70px rgba(0,0,0,.24) !important;
  backdrop-filter:blur(18px) !important;
}

.ml-heroCard span{
  width:48px !important;
  height:48px !important;
  border-radius:18px !important;
  display:grid !important;
  place-items:center !important;
  background:linear-gradient(135deg,#6254ff,#4f46e5) !important;
  box-shadow:0 18px 36px rgba(79,70,229,.34) !important;
}

.ml-heroCard strong{
  color:#ffffff !important;
  font-size:23px !important;
  line-height:1.05 !important;
  letter-spacing:-.04em !important;
}

.ml-heroCard small{
  color:rgba(226,232,240,.74) !important;
  font-weight:800 !important;
}

.ml-card,
.ml-preview{
  background:#ffffff !important;
  color:#090d1a !important;
  border:1px solid #e6eaf2 !important;
  box-shadow:0 24px 70px rgba(15,23,42,.08) !important;
  backdrop-filter:none !important;
}

.ml-card__head h2,
.ml-field span{
  color:#090d1a !important;
}

.ml-card__head p{
  color:#64748b !important;
}

.ml-field input,
.ml-field textarea{
  background:#f8fafc !important;
  color:#090d1a !important;
  border:1px solid #dfe4ee !important;
}

.ml-templateDropdown__button,
.ml-profiProposals__toggle,
.ml-profiProposal,
.ml-templateDropdown__item{
  background:#ffffff !important;
  color:#090d1a !important;
  border:1px solid #dfe4ee !important;
  box-shadow:0 10px 24px rgba(15,23,42,.04) !important;
}

.ml-templateDropdown strong,
.ml-profiProposals__toggle strong,
.ml-profiProposal strong{
  color:#090d1a !important;
}

.ml-templateDropdown small,
.ml-profiProposals__toggle small,
.ml-profiProposal small{
  color:#64748b !important;
}

.ml-primaryBtn{
  background:linear-gradient(135deg,#6254ff,#4f46e5) !important;
  color:#ffffff !important;
  border-color:rgba(165,180,252,.42) !important;
  box-shadow:0 16px 36px rgba(79,70,229,.28) !important;
}

.ml-card .ml-glassBtn{
  background:#ffffff !important;
  color:#090d1a !important;
  border:1px solid #dfe4ee !important;
}

@media (max-width:900px){
  .ml-hero{
    padding:28px !important;
    min-height:auto !important;
  }

  .ml-hero::after{
    display:none !important;
  }

  .ml-hero__grid{
    grid-template-columns:1fr !important;
  }

  .ml-hero h1{
    font-size:clamp(40px,10vw,62px) !important;
  }
}

@media (max-width:640px){
  .ml-shell{
    width:100% !important;
  }

  .ml-hero{
    padding:20px !important;
    border-radius:26px !important;
  }

  .ml-hero h1{
    font-size:clamp(34px,11vw,48px) !important;
    letter-spacing:-.065em !important;
  }

  .ml-hero p{
    font-size:15px !important;
  }

  .ml-heroCard{
    min-height:132px !important;
  }
}

/* TM_WORK_MOTIVATION_PLACEHOLDER_CONTRAST_V1 */

.ml-field input::placeholder,
.ml-field textarea::placeholder{
  color:rgba(148,163,184,.92) !important;
  opacity:1 !important;
  font-weight:600 !important;
}

.ml-field input,
.ml-field textarea{
  color:#f8fafc !important;
}

.ml-field input:focus::placeholder,
.ml-field textarea:focus::placeholder{
  color:rgba(148,163,184,.56) !important;
}

/* /TM_WORK_MOTIVATION_PLACEHOLDER_CONTRAST_V1 */

/* /TM_WORK_MOTIVATION_WORK_HERO_THEME_V1 */

</style>
