<template>
  <section class="cv-page" :class="cvExportPageClasses">
    <div class="cv-shell">
      <header class="cv-hero">
        <div class="cv-hero__nav">
          <button type="button" class="cv-glassBtn" @click="goBackSafe">
            ← Zpět
          </button>
          <button type="button" class="cv-glassBtn" @click="goToSocialHome">
            ⌂ Domů
          </button>
        </div>

        <div class="cv-hero__content">
          <div>
            <div class="cv-hero__eyebrow">Trezzo Work CV Studio</div>
            <h1>
              Životopis. Profil. Příležitosti.
            </h1>
            <p>
              Vytvoř profesionální CV během pár minut. Čistý editor, živý náhled, export a pracovní profil v jednom Work prostoru.
            </p>

            <div class="cv-hero__chips">
              <span>Profesionální CV</span>
              <span>Živý náhled</span>
              <span>PDF export</span>
              <span>Work profil</span>
            </div>
          </div>

          <div class="cv-heroCard">
            <span class="cv-heroCard__dot"></span>
            <strong>CV režim</strong>
            <small>Údaje → náhled → export → Work profil</small>
          </div>
        </div>
      </header>

      <!-- TM_WORK_CV_MOBILE_WIZARD_V1 -->
      <nav class="cv-mobileStepper" aria-label="Kroky životopisu">
        <button
          v-for="step in cvMobileSteps"
          :key="step.key"
          type="button"
          class="cv-mobileStep"
          :class="{ 'is-active': cvMobileStep === step.key }"
          @click="setCvMobileStep(step.key)"
        >
          <span>{{ step.icon }}</span>
          <b>{{ step.label }}</b>
        </button>
      </nav>

      <section class="cv-layout">
        <aside
          class="cv-sidebar"
          :class="{ 'is-mobile-active': cvMobileStep === 'templates' }"
        >
          <div class="cv-sectionTitle">
            <span>01</span>
            <div>
              <h2>Šablony</h2>
              <p>Vyber vizuální styl CV.</p>
            </div>
          </div>

          <!-- TM_WORK_CV_TEMPLATE_DROPDOWN_V1 -->
          <div class="cv-templatePicker">
            <button
              type="button"
              class="cv-templatePicker__button"
              @click="toggleTemplatePicker"
            >
              <span
                class="cv-templateCard__preview cv-templateMini"
                :class="`is-${selectedTemplate}`"
                aria-hidden="true"
              >
                <span class="cv-templateMini__paper">
                  <span class="cv-templateMini__accent"></span>
                  <span class="cv-templateMini__side">
                    <span class="cv-templateMini__photo"></span>
                    <span class="cv-templateMini__sideLine"></span>
                    <span class="cv-templateMini__sideLine is-short"></span>
                    <span class="cv-templateMini__sideLine"></span>
                  </span>
                  <span class="cv-templateMini__main">
                    <span class="cv-templateMini__name"></span>
                    <span class="cv-templateMini__role"></span>
                    <span class="cv-templateMini__section"></span>
                    <span class="cv-templateMini__line"></span>
                    <span class="cv-templateMini__line is-mid"></span>
                    <span class="cv-templateMini__section"></span>
                    <span class="cv-templateMini__line"></span>
                    <span class="cv-templateMini__line is-short"></span>
                  </span>
                </span>
              </span>

              <span class="cv-templatePicker__current">
                <small>Aktuální vizuální šablona</small>
                <strong>{{ activeTemplateName }}</strong>
                <em>{{ activeTemplateDescription }}</em>
              </span>

              <b>{{ templatePickerOpen ? "Zavřít" : "Vybrat šablonu" }}</b>
            </button>

            <div v-if="templatePickerOpen" class="cv-templatePicker__panel">
              <!-- TM_WORK_CV_TEMPLATE_FILTERS_V1 -->
              <div class="cv-templateFilters">
                <button
                  v-for="category in templateCategories"
                  :key="category.key"
                  type="button"
                  class="cv-templateFilter"
                  :class="{
                    'is-active': activeTemplateCategory === category.key,
                  }"
                  @click="activeTemplateCategory = category.key"
                >
                  <span>{{ category.label }}</span>
                  <b>{{ category.count }}</b>
                </button>
              </div>
              <!-- /TM_WORK_CV_TEMPLATE_FILTERS_V1 -->

              <button
                v-for="template in filteredTemplates"
                :key="template.id"
                type="button"
                class="cv-templateCard"
                :class="{ 'is-active': selectedTemplate === template.id }"
                @click="selectCvTemplate(template.id)"
              >
                <span
                  class="cv-templateCard__preview cv-templateMini"
                  :class="`is-${template.id}`"
                  aria-hidden="true"
                >
                  <span class="cv-templateMini__paper">
                    <span class="cv-templateMini__accent"></span>
                    <span class="cv-templateMini__side">
                      <span class="cv-templateMini__photo"></span>
                      <span class="cv-templateMini__sideLine"></span>
                      <span class="cv-templateMini__sideLine is-short"></span>
                      <span class="cv-templateMini__sideLine"></span>
                    </span>
                    <span class="cv-templateMini__main">
                      <span class="cv-templateMini__name"></span>
                      <span class="cv-templateMini__role"></span>
                      <span class="cv-templateMini__section"></span>
                      <span class="cv-templateMini__line"></span>
                      <span class="cv-templateMini__line is-mid"></span>
                      <span class="cv-templateMini__section"></span>
                      <span class="cv-templateMini__line"></span>
                      <span class="cv-templateMini__line is-short"></span>
                    </span>
                  </span>
                </span>
                <span>
                  <strong>{{ template.name }}</strong>
                  <small>{{ template.description }}</small>
                  <em>{{ template.bestFor }}</em>
                </span>
              </button>
            </div>
          </div>
          <!-- /TM_WORK_CV_TEMPLATE_DROPDOWN_V1 -->

          <div class="cv-miniPanel">
            <strong>Další krok</strong>
            <p>
              Přidáme databázové ukládání draftů, fotku, zkušenosti a export.
            </p>
          </div>
        </aside>

        <main
          class="cv-editor"
          :class="{ 'is-mobile-active': cvMobileStep === 'form' }"
        >
          <div class="cv-sectionTitle cv-sectionTitle--split">
            <div class="cv-sectionTitle__left">
              <span>02</span>
              <div>
                <h2>Obsah životopisu</h2>
                <p>První čistý základ editoru.</p>
              </div>
            </div>

            <div class="cv-actionRow">
              <button
                type="button"
                class="cv-glassBtn"
                @click="openCvExportPanel"
              >
                Tisk / PDF
              </button>
              <button type="button" class="cv-primaryBtn" @click="saveCvDraft">
                Uložit draft
              </button>
            </div>
          </div>

          <!-- TM_WORK_CV_CONTENT_PRESETS_V1 -->
          <div class="cv-presetBar">
            <div>
              <span>Rychlé profi vyplnění</span>
              <strong>Vyber oborovou šablonu obsahu</strong>
              <p>
                Doplní profesionální texty jako placené CV portály. Osobní údaje
                můžeš upravit ručně.
              </p>
            </div>

            <div class="cv-presetBar__controls">
              <select v-model="cvContentPresetId" class="cv-presetSelect">
                <option value="">Vyber typ CV…</option>
                <option
                  v-for="preset in cvContentPresets"
                  :key="preset.id"
                  :value="preset.id"
                >
                  {{ preset.label }}
                </option>
              </select>

              <button
                type="button"
                class="cv-glassBtn"
                @click="applyCvContentPreset('empty')"
              >
                Doplnit prázdná pole
              </button>
              <button
                type="button"
                class="cv-primaryBtn"
                @click="applyCvContentPreset('overwrite')"
              >
                Přepsat vzorem
              </button>
            </div>
          </div>
          <!-- /TM_WORK_CV_CONTENT_PRESETS_V1 -->

          <div class="cv-formGrid">
            <!-- TM_WORK_CV_EDITOR_PRO_SECTIONS_V1 -->
            <div class="cv-formGroupTitle">
              <span>01</span>
              <div>
                <strong>Základní údaje</strong>
                <p>Jméno, pozice a hlavní kontaktní informace.</p>
              </div>
            </div>

            <label class="cv-field">
              <span>Jméno a příjmení</span>
              <input
                v-model="form.fullName"
                type="text"
                placeholder="Např. Lukáš Caletka"
              />
            </label>

            <label class="cv-field">
              <span>Profesní titul</span>
              <input
                v-model="form.role"
                type="text"
                placeholder="Např. Frontend vývojář / Obchodník / Projektový manažer"
              />
            </label>

            <label class="cv-field">
              <span>E-mail</span>
              <input
                v-model="form.email"
                type="email"
                placeholder="email@example.cz"
              />
            </label>

            <label class="cv-field">
              <span>Telefon</span>
              <input v-model="form.phone" type="text" placeholder="+420 ..." />
            </label>

            <label class="cv-field">
              <span>Lokalita</span>
              <input
                v-model="form.location"
                type="text"
                placeholder="Praha / Brno / Remote"
              />
            </label>

            <label class="cv-field">
              <span>Web / LinkedIn</span>
              <input
                v-model="form.website"
                type="text"
                placeholder="linkedin.com/in/... / portfolio.cz"
              />
            </label>

            <div class="cv-formGroupTitle">
              <span>02</span>
              <div>
                <strong>Profesní detaily</strong>
                <p>Údaje, které se zobrazují v levém panelu CV.</p>
              </div>
            </div>

            <label class="cv-field">
              <span>Datum narození</span>
              <input
                v-model="form.birthDate"
                type="text"
                inputmode="numeric"
                placeholder="DD.MM.RRRR"
              />
              <small class="cv-field__hint"
                >Formát: 26.02.1994. V náhledu se propíše den, měsíc i
                rok.</small
              >
            </label>

            <label class="cv-field">
              <span>Řidičský průkaz</span>
              <input
                v-model="form.drivingLicense"
                type="text"
                placeholder="Např. AM, B, C"
              />
            </label>

            <!-- TM_WORK_CV_DETAILS_FIELDS_V1 -->
            <label class="cv-field">
              <span>Adresa</span>
              <input
                v-model="form.address"
                type="text"
                placeholder="Ulice / město"
              />
            </label>

            <label class="cv-field">
              <span>PSČ</span>
              <input
                v-model="form.postalCode"
                type="text"
                placeholder="Např. 750 02"
              />
            </label>

            <label class="cv-field">
              <span>Státní příslušnost</span>
              <input
                v-model="form.nationality"
                type="text"
                placeholder="Např. Česká"
              />
            </label>

            <label class="cv-field">
              <span>Dostupnost</span>
              <input
                v-model="form.availability"
                type="text"
                placeholder="Ihned / dohodou / od konkrétního data"
              />
            </label>

            <label class="cv-field">
              <span>Typ spolupráce</span>
              <input
                v-model="form.contractType"
                type="text"
                placeholder="HPP / IČO / remote / hybrid"
              />
            </label>

            <label class="cv-field">
              <span>Očekávaná mzda</span>
              <input
                v-model="form.salaryExpectation"
                type="text"
                placeholder="Např. 55 000 Kč / měsíc nebo dle dohody"
              />
            </label>
            <!-- /TM_WORK_CV_DETAILS_FIELDS_V1 -->

            <div class="cv-formGroupTitle">
              <span>03</span>
              <div>
                <strong>Fotka</strong>
                <p>Portrét pro prémiovější a důvěryhodnější CV.</p>
              </div>
            </div>

            <label class="cv-field cv-field--wide">
              <span>Fotka z PC / telefonu</span>
              <input
                ref="cvPhotoInputRef"
                type="file"
                accept="image/*"
                @change="handlePhotoUpload"
              />

              <!-- TM_WORK_CV_PHOTO_CONTROLS_V4 -->
              <div v-if="form.photoDataUrl" class="cv-photoControls">
                <label>
                  Zoom
                  <input
                    v-model.number="form.photoZoom"
                    type="range"
                    min="1"
                    max="3"
                    step="0.01"
                  />
                </label>

                <p class="cv-photoControls__hint">
                  Fotku posuň přímo v kolečku myší nebo prstem.
                </p>

                <button type="button" @click="resetCvPhotoPosition">
                  Reset fotky
                </button>
              </div>
              <small class="cv-field__hint"
                >Nahraj portrétovou fotku. Zobrazí se hned v náhledu CV.</small
              >
            </label>

            <div class="cv-formGroupTitle">
              <span>04</span>
              <div>
                <strong>Hlavní obsah</strong>
                <p>Profil, zkušenosti, vzdělání a dovednosti.</p>
              </div>
            </div>

            <label class="cv-field cv-field--wide">
              <span>Profil / O mně</span>
              <textarea
                v-model="form.summary"
                rows="5"
                placeholder="Krátké profesionální shrnutí, specializace, zkušenosti, silné stránky a typ pozice, kterou hledáš..."
              />
            </label>

            <label class="cv-field cv-field--wide">
              <span>Pracovní zkušenosti</span>
              <textarea
                v-model="form.experience"
                rows="7"
                placeholder="2022–2026 · Název pozice · Firma\n- hlavní odpovědnosti\n- výsledky / úspěchy\n- technologie / nástroje"
              />
            </label>

            <label class="cv-field cv-field--wide">
              <span>Vzdělání</span>
              <textarea
                v-model="form.education"
                rows="5"
                placeholder="Škola / kurz / certifikace · Rok\nObor, zaměření, důležité výsledky..."
              />
            </label>

            <label class="cv-field cv-field--wide">
              <span>Dovednosti</span>
              <textarea
                v-model="form.skills"
                rows="4"
                placeholder="Vue, komunikace, vedení týmu, obchod, Excel, Figma, projektové řízení..."
              />
            </label>

            <!-- TM_WORK_CV_HARD_SOFT_EDITOR_FIELDS_V1 -->
            <label class="cv-field cv-field--wide">
              <span>Technické dovednosti</span>
              <textarea
                v-model="form.hardSkills"
                rows="3"
                placeholder="REST API · Postman · SQL · Git · Chrome DevTools · Vue · Node.js · Datové toky · Debugging"
              />
            </label>

            <label class="cv-field cv-field--wide">
              <span>Osobnostní dovednosti</span>
              <textarea
                v-model="form.softSkills"
                rows="3"
                placeholder="Analytické myšlení · Důslednost · Smysl pro detail · Samostatnost · Rychlé učení · Komunikace"
              />
            </label>
            <!-- /TM_WORK_CV_HARD_SOFT_EDITOR_FIELDS_V1 -->

            <!-- TM_WORK_CV_PROJECTS_EDITOR_FIELD_V1 -->
            <label class="cv-field cv-field--wide">
              <span>Projekty</span>
              <textarea
                v-model="form.projects"
                rows="4"
                placeholder="Trezzo platforma\n- vlastní komplexní projekt\n- testování funkcí, API, formulářů, plateb a exportů"
              />
            </label>
            <!-- /TM_WORK_CV_PROJECTS_EDITOR_FIELD_V1 -->

            <div class="cv-formGroupTitle">
              <span>05</span>
              <div>
                <strong>Doplňkové sekce</strong>
                <p>Jazyky, reference, zájmy a další výhody kandidáta.</p>
              </div>
            </div>

            <!-- TM_WORK_CV_LANGUAGES_MULTI_FIELDS_V1 -->
            <div class="cv-field cv-field--wide cv-languageEditor">
              <span>Jazyky</span>

              <div class="cv-languageEditor__list">
                <div
                  v-for="(language, index) in cvLanguageItems"
                  :key="'cv-language-' + index"
                  class="cv-languageEditor__row"
                >
                  <input
                    v-model="cvLanguageItems[index]"
                    type="text"
                    :placeholder="index === 0 ? 'Čeština — rodilý mluvčí' : 'Angličtina — B1/B2'"
                    @input="syncCvLanguagesFromItems"
                  />
                  <button
                    v-if="cvLanguageItems.length > 1"
                    type="button"
                    class="cv-languageEditor__remove"
                    @click="removeCvLanguage(index)"
                  >
                    Odebrat
                  </button>
                </div>
              </div>

              <button
                type="button"
                class="cv-languageEditor__add"
                @click="addCvLanguage"
              >
                + Přidat jazyk
              </button>
            </div>
            <!-- /TM_WORK_CV_LANGUAGES_MULTI_FIELDS_V1 -->

            <label class="cv-field">
              <span>Reference</span>
              <input
                v-model="form.references"
                type="text"
                placeholder="Na vyžádání / kontakt..."
              />
            </label>

            <label class="cv-field cv-field--wide">
              <span>Zájmy / dobrovolnictví</span>
              <input
                v-model="form.interests"
                type="text"
                placeholder="Technologie, sport, cestování, dobrovolnictví..."
              />
            </label>
          </div>

          <!-- TM_WORK_CV_EXPORT_PANEL_V1 -->
          <div
            v-if="cvExportPanelOpen"
            class="cv-exportOverlay"
            @click.self="closeCvExportPanel"
          >
            <section
              class="cv-exportPanel"
              role="dialog"
              aria-modal="true"
              aria-label="Export životopisu"
            >
              <button
                class="cv-exportPanel__close"
                type="button"
                @click="closeCvExportPanel"
              >
                ×
              </button>

              <span class="cv-kicker">Export životopisu</span>
              <h2>Co chceš udělat dál?</h2>
              <p>
                Můžeš životopis rovnou vytisknout, uložit jako PDF přes
                systémové okno, nebo pokračovat v editoru a později doplnit
                další formáty.
              </p>

              <div
                class="cv-exportOptions"
                data-tm="TM_WORK_CV_EXPORT_OPTIONS_V6"
              >
                <div>
                  <strong>Formát stránky</strong>
                  <div class="cv-exportChoiceGrid">
                    <button
                      type="button"
                      class="cv-exportChoice"
                      :class="{ 'is-active': cvExportFormat === 'a4' }"
                      @click="cvExportFormat = 'a4'"
                    >
                      📄 A4
                      <small>210 × 297 mm</small>
                    </button>
                    <button
                      type="button"
                      class="cv-exportChoice"
                      :class="{ 'is-active': cvExportFormat === 'letter' }"
                      @click="cvExportFormat = 'letter'"
                    >
                      📄 Letter
                      <small>US formát</small>
                    </button>
                  </div>
                </div>
              </div>

              <div class="cv-exportPanel__actions">
                <!-- TM_WORK_CV_REAL_PDF_BUTTON_V1 -->
                <button
                  type="button"
                  class="cv-primaryBtn"
                  @click="downloadCvPdf"
                >
                  📄 Stáhnout PDF
                </button>
                <button type="button" class="cv-glassBtn" @click="printCvNow">
                  🖨️ Tisk přes prohlížeč
                </button>
                <!-- /TM_WORK_CV_REAL_PDF_BUTTON_V1 -->
                <button
                  type="button"
                  class="cv-glassBtn"
                  @click="downloadCvHtml"
                >
                  🌐 Stáhnout HTML
                </button>
                <button
                  type="button"
                  class="cv-glassBtn"
                  @click="downloadCvTxt"
                >
                  📝 Stáhnout TXT
                </button>
                <button
                  type="button"
                  class="cv-glassBtn"
                  @click="downloadCvJson"
                >
                  🧩 Stáhnout JSON
                </button>
                <button type="button" class="cv-glassBtn" @click="saveCvDraft">
                  💾 Uložit do osobní složky
                </button>
                <button
                  type="button"
                  class="cv-glassBtn"
                  @click="closeCvExportPanel"
                >
                  Zpět do editoru
                </button>
              </div>

              <small>
                PDF se stáhne přímo z aktuální A4 šablony. Tisk přes prohlížeč
                zůstává jen jako záložní možnost.
              </small>
            </section>
          </div>
        </main>

        <aside
          class="cv-preview"
          :class="{
            'is-mobile-active':
              cvMobileStep === 'preview' || cvMobileStep === 'export',
          }"
        >
          <div class="cv-preview__top">
            <span>PDF export</span>
            <strong>{{ activeTemplateName }}</strong>
          </div>

          <!-- TM_WORK_CV_PREMIUM_REFERENCE_TEMPLATE_V1 -->
          <article
            v-if="selectedTemplate === 'premium-seo-executive'"
            class="cv-paper cv-paper--premium-seo-executive cv-premiumRef"
          >
            <div class="cv-premiumRef__top">
              <div>
                <strong>📍 {{ form.location || "Lokalita" }}</strong>
                <span>{{ form.address || "Adresa" }}</span>
              </div>
              <div>
                <strong>Telefon</strong>
                <span>{{ form.phone || "+420 ..." }}</span>
              </div>
              <div>
                <strong>E-mail</strong>
                <span>{{ form.email || "email@example.cz" }}</span>
              </div>
              <div>
                <strong>Web</strong>
                <span>{{ form.website || "Web / LinkedIn" }}</span>
              </div>
            </div>

            <div class="cv-premiumRef__hero">
              <div class="cv-premiumRef__photoWrap">
                <div
                  class="cv-photo"
                  :class="{ 'is-draggable': form.photoDataUrl }"
                  @pointerdown="startCvPhotoDrag"
                >
                  <img
                    v-if="form.photoDataUrl"
                    :src="form.photoDataUrl"
                    :style="cvPhotoStyle"
                    draggable="false"
                    alt="Fotka do životopisu"
                  />
                  <span v-else>Foto</span>
                </div>
              </div>

              <header class="cv-premiumRef__headline">
                <h2>{{ form.fullName || "Tvoje jméno" }}</h2>
                <h3>{{ form.role || "Profesní titul" }}</h3>
                <p
                  v-if="cvBirthDateCompact"
                  class="cv-premiumRef__birth"
                  style="
                    display: block;
                    margin: 7mm 0 0;
                    color: #ffe08a;
                    font-size: 15px;
                    line-height: 1.2;
                    letter-spacing: 0.14em;
                    font-weight: 1000;
                    text-transform: uppercase;
                    opacity: 1;
                    visibility: visible;
                    text-shadow: 0 1px 0 rgba(0, 0, 0, 0.45);
                  "
                >
                  {{ cvBirthDateCompact }}
                </p>
              </header>
            </div>

            <div class="cv-premiumRef__body">
              <aside class="cv-premiumRef__left">
                <section>
                  <strong>Vzdělání</strong>
                  <p class="cv-multiline">
                    {{
                      form.education ||
                      "Škola / kurz / certifikace · Rok\nObor, zaměření nebo relevantní vzdělání."
                    }}
                  </p>
                </section>

                <section>
                  <strong>Detaily</strong>
                  <p v-if="form.drivingLicense">
                    Řidičský průkaz: {{ form.drivingLicense }}
                  </p>
                  <p v-if="form.nationality">
                    Státní příslušnost: {{ form.nationality }}
                  </p>
                  <p v-if="form.availability">
                    Dostupnost: {{ form.availability }}
                  </p>
                  <p v-if="form.contractType">
                    Typ spolupráce: {{ form.contractType }}
                  </p>
                </section>

                <section>
                  <strong>Jazyky</strong>
                  <!-- TM_WORK_CV_LANGUAGES_OUTPUT_LINES_V1 -->
                  <p class="cv-multiline">
                    {{ cvLanguageItems.filter(Boolean).join("\n") || "Čeština\nAngličtina" }}
                  </p>
                  <!-- /TM_WORK_CV_LANGUAGES_OUTPUT_LINES_V1 -->
                </section>
              </aside>

              <main class="cv-premiumRef__main">
                <section>
                  <strong>Profil</strong>
                  <p>
                    {{
                      form.summary ||
                      "Stručné profesionální shrnutí, zkušenosti, silné stránky a směr, kterým se chceš pracovně posunout."
                    }}
                  </p>
                </section>

                <section>
                  <strong>Pracovní zkušenosti</strong>
                  <p class="cv-multiline">
                    {{
                      form.experience ||
                      "2022–2026 · Pozice · Firma\n- odpovědnosti, projekty a výsledky\n- konkrétní přínos pro tým nebo firmu"
                    }}
                  </p>
                </section>

                <section>
                  <strong>Dovednosti</strong>
                  <p class="cv-multiline">
                    {{
                      form.skills ||
                      "Komunikace · Organizace · Technologie · Obchod · Analytické myšlení"
                    }}
                  </p>
                </section>

                <section v-if="form.hardSkills">
                  <strong>Technické dovednosti</strong>
                  <p class="cv-multiline">{{ form.hardSkills }}</p>
                </section>

                <section v-if="form.softSkills">
                  <strong>Osobnostní dovednosti</strong>
                  <p class="cv-multiline">{{ form.softSkills }}</p>
                </section>

                <section v-if="form.certifications">
                  <strong>Certifikace / kurzy</strong>
                  <p class="cv-multiline">{{ form.certifications }}</p>
                </section>

                <section v-if="form.projects">
                  <strong>Projekty</strong>
                  <p class="cv-multiline">{{ form.projects }}</p>
                </section>
              </main>
            </div>
          </article>
          <!-- /TM_WORK_CV_PREMIUM_REFERENCE_TEMPLATE_V1 -->

          <article
            v-else
            class="cv-paper"
            :class="`cv-paper--${selectedTemplate}`"
          >
            <div class="cv-paper__accent"></div>

            <div class="cv-paper__grid">
              <aside class="cv-paper__side">
                <div
                  class="cv-photo"
                  :class="{ 'is-draggable': form.photoDataUrl }"
                  @pointerdown="startCvPhotoDrag"
                >
                  <img
                    v-if="form.photoDataUrl"
                    :src="form.photoDataUrl"
                    :style="cvPhotoStyle"
                    draggable="false"
                    alt="Fotka do životopisu"
                  />
                  <span v-else>Foto</span>
                </div>

                <section class="cv-paper__block">
                  <strong>Kontakt</strong>
                  <p>{{ form.email || "email@example.cz" }}</p>
                  <p>{{ form.phone || "+420 ..." }}</p>
                  <p>{{ form.location || "Lokalita" }}</p>
                  <p v-if="form.address">{{ form.address }}</p>
                  <p v-if="form.postalCode">PSČ: {{ form.postalCode }}</p>
                  <p>{{ form.website || "Web / LinkedIn" }}</p>
                </section>

                <section class="cv-paper__block">
                  <div v-if="cvBirthDateCompact" class="cv-birthCompact">
                    {{ cvBirthDateCompact }}
                  </div>
                  <strong>Detaily</strong>
                  <p v-if="form.drivingLicense">
                    Řidičský průkaz: {{ form.drivingLicense }}
                  </p>
                  <p v-if="form.nationality">
                    Státní příslušnost: {{ form.nationality }}
                  </p>
                  <p v-if="form.availability">
                    Dostupnost: {{ form.availability }}
                  </p>
                  <p v-if="form.contractType">
                    Typ spolupráce: {{ form.contractType }}
                  </p>
                  <p v-if="form.salaryExpectation">
                    Očekávaná mzda: {{ form.salaryExpectation }}
                  </p>
                  <p v-if="form.references">Reference: {{ form.references }}</p>
                </section>

                <section class="cv-paper__block">
                  <strong>Jazyky</strong>
                  <!-- TM_WORK_CV_LANGUAGES_OUTPUT_LINES_V1 -->
                  <p class="cv-multiline">
                    {{ cvLanguageItems.filter(Boolean).join("\n") || "Čeština\nAngličtina" }}
                  </p>
                  <!-- /TM_WORK_CV_LANGUAGES_OUTPUT_LINES_V1 -->
                </section>
              </aside>

              <main class="cv-paper__main">
                <header class="cv-paper__head">
                  <div>
                    <h2>{{ form.fullName || "Tvoje jméno" }}</h2>
                    <h3>{{ form.role || "Profesní titul" }}</h3>
                  </div>
                </header>

                <section>
                  <strong>Profil</strong>
                  <p>
                    {{
                      form.summary ||
                      "Stručné profesionální shrnutí, zkušenosti, silné stránky a směr, kterým se chceš pracovně posunout."
                    }}
                  </p>
                </section>

                <section>
                  <strong>Pracovní zkušenosti</strong>
                  <p class="cv-multiline">
                    {{
                      form.experience ||
                      "2022–2026 · Pozice · Firma\n- odpovědnosti, projekty a výsledky\n- konkrétní přínos pro tým nebo firmu"
                    }}
                  </p>
                </section>

                <section>
                  <strong>Vzdělání</strong>
                  <p class="cv-multiline">
                    {{
                      form.education ||
                      "Škola / kurz / certifikace · Rok\nObor, zaměření nebo relevantní vzdělání."
                    }}
                  </p>
                </section>

                <section>
                  <strong>Dovednosti</strong>
                  <p class="cv-multiline">
                    {{
                      form.skills ||
                      "Komunikace · Organizace · Technologie · Obchod · Analytické myšlení"
                    }}
                  </p>
                </section>

                <!-- TM_WORK_CV_PREVIEW_ALL_FIELDS_V1 -->
                <section v-if="form.hardSkills">
                  <strong>Technické dovednosti</strong>
                  <p class="cv-multiline">{{ form.hardSkills }}</p>
                </section>

                <section v-if="form.softSkills">
                  <strong>Osobnostní dovednosti</strong>
                  <p class="cv-multiline">{{ form.softSkills }}</p>
                </section>

                <section v-if="form.certifications">
                  <strong>Certifikace / kurzy</strong>
                  <p class="cv-multiline">{{ form.certifications }}</p>
                </section>

                <section v-if="form.projects">
                  <strong>Projekty</strong>
                  <p class="cv-multiline">{{ form.projects }}</p>
                </section>

                <section v-if="form.achievements">
                  <strong>Výsledky / úspěchy</strong>
                  <p class="cv-multiline">{{ form.achievements }}</p>
                </section>

                <section v-if="form.interests">
                  <strong>Zájmy</strong>
                  <p>{{ form.interests }}</p>
                </section>
                <!-- /TM_WORK_CV_PREVIEW_ALL_FIELDS_V1 -->
              </main>
            </div>
          </article>
        </aside>
      </section>

      <div class="cv-mobileFooter">
        <button type="button" class="cv-glassBtn" @click="prevCvMobileStep">
          Zpět
        </button>
        <button
          v-if="cvMobileStep !== 'export'"
          type="button"
          class="cv-primaryBtn"
          @click="nextCvMobileStep"
        >
          Pokračovat
        </button>
        <button v-else type="button" class="cv-primaryBtn" @click="saveCvDraft">
          Uložit do knihovny
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { cvTemplates } from "@/lib/work/cvTemplates";

const router = useRouter();

const selectedTemplate = ref("it-pro");
const templatePickerOpen = ref(false);
const activeTemplateCategory = ref("all");

const cvMobileStep = ref("templates");
const cvMobileSteps = [
  { key: "templates", label: "Šablona", icon: "🎨" },
  { key: "form", label: "Údaje", icon: "✍️" },
  { key: "preview", label: "Náhled", icon: "👁️" },
  { key: "export", label: "Uložit", icon: "📄" },
];

function setCvMobileStep(step) {
  const key = String(step || "").trim();
  if (cvMobileSteps.some((item) => item.key === key)) cvMobileStep.value = key;
}

function selectCvTemplate(id) {
  selectedTemplate.value = String(id || "budapest");
  templatePickerOpen.value = false;
  if (
    typeof window !== "undefined" &&
    window.matchMedia?.("(max-width: 640px)")?.matches
  ) {
    cvMobileStep.value = "form";
  }
}

function toggleTemplatePicker() {
  templatePickerOpen.value = !templatePickerOpen.value;
}

function nextCvMobileStep() {
  const idx = cvMobileSteps.findIndex(
    (item) => item.key === cvMobileStep.value,
  );
  const next = cvMobileSteps[Math.min(idx + 1, cvMobileSteps.length - 1)];
  if (next) cvMobileStep.value = next.key;
}

function prevCvMobileStep() {
  const idx = cvMobileSteps.findIndex(
    (item) => item.key === cvMobileStep.value,
  );
  const prev = cvMobileSteps[Math.max(idx - 1, 0)];
  if (prev) cvMobileStep.value = prev.key;
}

const templates = cvTemplates;

const form = reactive({
  fullName: "",
  role: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  birthDate: "",
  drivingLicense: "",
  address: "",
  postalCode: "",
  nationality: "",
  availability: "",
  contractType: "",
  salaryExpectation: "",
  summary: "",
  skills: "",
  experience: "",
  education: "",
  languages: "",
  /* TM_WORK_CV_LANGUAGES_MULTI_STATE_V1 */
  languageItems: ["Čeština — rodilý mluvčí"],
  /* /TM_WORK_CV_LANGUAGES_MULTI_STATE_V1 */
  references: "",
  interests: "",
  hardSkills: "",
  softSkills: "",
  certifications: "",
  projects: "",
  achievements: "",
  photoDataUrl: "",
  photoZoom: 1,
  photoX: 0,
  photoY: 0,
});

/* TM_WORK_CV_LANGUAGES_MULTI_LOGIC_V2 */
function normalizeCvLanguageItems(items) {
  const clean = (Array.isArray(items) ? items : [])
    .map((item) => String(item || "").trim())
    .filter(Boolean);

  return clean.length ? clean : [""];
}

function splitCvLanguages(value) {
  return String(value || "")
    .split(/\s*[·•|,;]\s*/g)
    .map((item) => item.trim())
    .filter(Boolean);
}

const cvLanguageItems = computed({
  get() {
    if (Array.isArray(form.languageItems) && form.languageItems.length) {
      return form.languageItems;
    }

    const fromText = splitCvLanguages(form.languages);
    form.languageItems = fromText.length ? fromText : [""];
    return form.languageItems;
  },
  set(items) {
    form.languageItems = Array.isArray(items) ? items : [""];
    syncCvLanguagesFromItems();
  },
});

function syncCvLanguagesFromItems() {
  const clean = normalizeCvLanguageItems(form.languageItems);
  form.languageItems = clean;
  form.languages = clean.filter(Boolean).join(" · ");
}

function addCvLanguage() {
  if (!Array.isArray(form.languageItems)) {
    form.languageItems = splitCvLanguages(form.languages);
  }

  form.languageItems = [...form.languageItems, ""];
}

function removeCvLanguage(index) {
  const next = Array.isArray(form.languageItems) ? [...form.languageItems] : [""];
  next.splice(index, 1);
  form.languageItems = next.length ? next : [""];
  syncCvLanguagesFromItems();
}
/* /TM_WORK_CV_LANGUAGES_MULTI_LOGIC_V2 */

const cvPhotoInputRef = ref(null);

// TM_WORK_CV_EXPORT_PANEL_STATE_V1
const cvExportPanelOpen = ref(false);
const cvExportFormat = ref("a4");

const cvExportPageClasses = computed(() => ({
  "cv-export-format-a4": cvExportFormat.value === "a4",
  "cv-export-format-letter": cvExportFormat.value === "letter",
}));

const cvPhotoDrag = {
  active: false,
  startX: 0,
  startY: 0,
  baseX: 0,
  baseY: 0,
};

const cvPhotoStyle = computed(() => {
  const zoom = Math.max(1, Math.min(3, Number(form.photoZoom) || 1));
  const x = Math.max(-160, Math.min(160, Number(form.photoX) || 0));
  const y = Math.max(-160, Math.min(160, Number(form.photoY) || 0));

  return {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
    left: "50%",
    top: "50%",
    transformOrigin: "center center",
    transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${zoom})`,
  };
});

/* TM_WORK_CV_PHOTO_RESIZE_PERSIST_V1 */
function readCvPhotoAsOptimizedDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error("Fotku se nepodařilo načíst."));
    reader.onload = () => {
      const original = String(reader.result || "");
      const img = new Image();

      img.onerror = () => resolve(original);
      img.onload = () => {
        try {
          const maxSide = 900;
          const ratio = Math.min(
            1,
            maxSide / Math.max(img.width || maxSide, img.height || maxSide),
          );
          const width = Math.max(1, Math.round((img.width || maxSide) * ratio));
          const height = Math.max(
            1,
            Math.round((img.height || maxSide) * ratio),
          );

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);

          resolve(canvas.toDataURL("image/jpeg", 0.82));
        } catch (_) {
          resolve(original);
        }
      };

      img.src = original;
    };

    reader.readAsDataURL(file);
  });
}
/* /TM_WORK_CV_PHOTO_RESIZE_PERSIST_V1 */

function resetCvPhotoPosition() {
  stopCvPhotoDrag();

  form.photoDataUrl = "";
  form.photoZoom = 1;
  form.photoX = 0;
  form.photoY = 0;

  try {
    if (cvPhotoInputRef.value) cvPhotoInputRef.value.value = "";
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(CV_PHOTO_STORAGE_KEY);
    }
  } catch (_) {}

  saveCvAutosave();
}

function startCvPhotoDrag(event) {
  if (!form.photoDataUrl) return;
  cvPhotoDrag.active = true;
  cvPhotoDrag.startX = Number(event?.clientX || 0);
  cvPhotoDrag.startY = Number(event?.clientY || 0);
  cvPhotoDrag.baseX = Number(form.photoX || 0);
  cvPhotoDrag.baseY = Number(form.photoY || 0);

  try {
    event?.currentTarget?.setPointerCapture?.(event.pointerId);
  } catch (_) {}

  window.addEventListener("pointermove", moveCvPhotoDrag);
  window.addEventListener("pointerup", stopCvPhotoDrag);
  window.addEventListener("pointercancel", stopCvPhotoDrag);
}

function moveCvPhotoDrag(event) {
  if (!cvPhotoDrag.active) return;
  form.photoX = Math.max(
    -160,
    Math.min(
      160,
      cvPhotoDrag.baseX + Number(event?.clientX || 0) - cvPhotoDrag.startX,
    ),
  );
  form.photoY = Math.max(
    -160,
    Math.min(
      160,
      cvPhotoDrag.baseY + Number(event?.clientY || 0) - cvPhotoDrag.startY,
    ),
  );
}

function stopCvPhotoDrag() {
  cvPhotoDrag.active = false;
  window.removeEventListener("pointermove", moveCvPhotoDrag);
  window.removeEventListener("pointerup", stopCvPhotoDrag);
  window.removeEventListener("pointercancel", stopCvPhotoDrag);
}

onUnmounted(() => {
  stopCvPhotoDrag();
});

// TM_WORK_CV_PHOTO_CONTROLS_V4

// TM_WORK_CV_AUTOSAVE_V1
const CV_AUTOSAVE_KEY = "trezzo_cv_autosave_v1";
const CV_PHOTO_STORAGE_KEY = "trezzo_cv_photo_persist_v1";
let cvAutosaveReady = false;

function saveCvPhotoPersist() {
  if (typeof window === "undefined") return;
  try {
    if (!form.photoDataUrl) {
      window.localStorage.removeItem(CV_PHOTO_STORAGE_KEY);
      return;
    }

    window.localStorage.setItem(
      CV_PHOTO_STORAGE_KEY,
      JSON.stringify({
        photoDataUrl: String(form.photoDataUrl || ""),
        photoZoom: Number(form.photoZoom || 1),
        photoX: Number(form.photoX || 0),
        photoY: Number(form.photoY || 0),
        savedAt: new Date().toISOString(),
      }),
    );
  } catch (_) {}
}

function restoreCvPhotoPersist() {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(CV_PHOTO_STORAGE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (!data?.photoDataUrl) return false;

    form.photoDataUrl = String(data.photoDataUrl || "");
    form.photoZoom = Number(data.photoZoom || 1);
    form.photoX = Number(data.photoX || 0);
    form.photoY = Number(data.photoY || 0);
    return true;
  } catch (_) {
    return false;
  }
}

function cvHasUsefulData(source = form) {
  return [
    source.fullName,
    source.role,
    source.email,
    source.phone,
    source.location,
    source.website,
    source.summary,
    source.experience,
    source.education,
    source.skills,
    source.languages,
    source.certifications,
    source.projects,
    source.photoDataUrl,
  ].some((value) => String(value || "").trim());
}

function buildCvAutosaveForm() {
  const payload = { ...form };
  payload.photoDataUrl = "";
  return payload;
}

function saveCvAutosave() {
  if (!cvAutosaveReady || typeof window === "undefined") return;
  try {
    saveCvPhotoPersist();

    const nextPayload = {
      template: selectedTemplate.value,
      mobileStep: cvMobileStep.value,
      form: buildCvAutosaveForm(),
      savedAt: new Date().toISOString(),
    };

    const oldRaw = window.localStorage.getItem(CV_AUTOSAVE_KEY);
    const oldPayload = oldRaw ? JSON.parse(oldRaw) : null;

    if (
      oldPayload?.form &&
      cvHasUsefulData(oldPayload.form) &&
      !cvHasUsefulData(nextPayload.form)
    ) {
      return;
    }

    window.localStorage.setItem(CV_AUTOSAVE_KEY, JSON.stringify(nextPayload));
    window.localStorage.setItem(
      "trezzo_cv",
      JSON.stringify({
        template: selectedTemplate.value,
        form: buildCvAutosaveForm(),
      }),
    );
  } catch (_) {}
}

function restoreCvAutosave() {
  if (typeof window === "undefined") return;
  try {
    restoreCvPhotoPersist();

    const raw =
      window.localStorage.getItem(CV_AUTOSAVE_KEY) ||
      window.localStorage.getItem("trezzo_cv");
    if (!raw) return;

    const data = JSON.parse(raw);

    // TM_WORK_CV_PHOTO_SESSION_RESTORE_V1
    try {
      const photoRaw = window.sessionStorage.getItem(
        "trezzo_cv_photo_restore_v1",
      );
      if (photoRaw) {
        const photoData = JSON.parse(photoRaw);
        if (photoData?.photoDataUrl) {
          form.photoDataUrl = String(photoData.photoDataUrl || "");
          form.photoZoom = Number(photoData.photoZoom || 1);
          form.photoX = Number(photoData.photoX || 0);
          form.photoY = Number(photoData.photoY || 0);
        }
        window.sessionStorage.removeItem("trezzo_cv_photo_restore_v1");
      }
    } catch (_) {}
    if (data?.template) selectedTemplate.value = String(data.template);

    if (data?.mobileStep) {
      setCvMobileStep(data.mobileStep);
    }

    if (data?.form && typeof data.form === "object") {
      Object.keys(form).forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(data.form, key)) {
          // TM_WORK_CV_PRESERVE_SESSION_PHOTO_V1
          // Fotka obnovená ze sessionStorage nesmí být přepsaná prázdným photoDataUrl z localStorage.
          if (key === "photoDataUrl" && form.photoDataUrl && !data.form[key])
            return;
          form[key] = data.form[key];
        }
      });
    }
  } catch (_) {}
}

onMounted(() => {
  restoreCvAutosave();
  cvAutosaveReady = true;
});

watch(
  [selectedTemplate, cvMobileStep, form],
  () => {
    saveCvAutosave();
  },
  { deep: true },
);
// /TM_WORK_CV_AUTOSAVE_V1

const activeTemplate = computed(() => {
  return (
    templates.find((item) => item.id === selectedTemplate.value) ||
    templates[0] ||
    {}
  );
});

const activeTemplateName = computed(() => {
  return activeTemplate.value?.name || "Modern";
});

const activeTemplateDescription = computed(() => {
  return (
    activeTemplate.value?.description || "Vybraná profesionální šablona CV."
  );
});

/* TM_WORK_CV_TEMPLATE_FILTERS_V1 */
const templateCategoryLabels = {
  all: "Vše",
  tech: "IT / Tech",
  executive: "Executive",
  business: "Business",
  premium: "Premium",
  classic: "Classic",
  creative: "Creative",
  manual: "Řemesla",
  service: "Služby",
  student: "Junior",
  care: "Péče",
  formal: "Formální",
  "cz-sk": "CZ/SK",
  universal: "Univerzální",
  corporate: "Korporát",
};

const templateCategories = computed(() => {
  const counts = templates.reduce(
    (acc, item) => {
      const key = String(item.category || "other");
      acc.all = (acc.all || 0) + 1;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    },
    { all: 0 },
  );

  return Object.entries(counts)
    .map(([key, count]) => ({
      key,
      count,
      label: templateCategoryLabels[key] || key,
    }))
    .sort((a, b) => {
      if (a.key === "all") return -1;
      if (b.key === "all") return 1;
      return a.label.localeCompare(b.label, "cs");
    });
});

const filteredTemplates = computed(() => {
  if (activeTemplateCategory.value === "all") return templates;
  return templates.filter(
    (item) => String(item.category || "other") === activeTemplateCategory.value,
  );
});
/* /TM_WORK_CV_TEMPLATE_FILTERS_V1 */

/* TM_WORK_CV_CONTENT_PRESETS_V1 */
const cvContentPresetId = ref("");

const cvContentPresets = [
  {
    id: "qa-tester",
    label: "QA Tester / Tester aplikací",
    form: {
      role: "QA Tester / Junior tester aplikací",
      summary:
        "Pečlivý a systematický tester se zájmem o kvalitu softwaru, hledání chyb a zlepšování uživatelského zážitku. Umím postupovat podle zadání, reprodukovat chyby, popsat očekávané a skutečné chování a komunikovat výsledek srozumitelně vývojářům i netechnickému týmu.",
      experience:
        "Tester aplikací / vlastní projekty\n- testování webových aplikací, formulářů, responzivity a uživatelských scénářů\n- zapisování chyb, reprodukčních kroků a návrhů na zlepšení\n- kontrola funkčnosti po úpravách a základní regresní testování\n- práce s prohlížečem, DevTools, screenshoty a dokumentací chyb",
      education:
        "Samostudium testování softwaru a webových technologií\nZaměření: manuální testování, testovací scénáře, bug reporting, základy HTML/CSS/JavaScript, práce s webovou aplikací.",
      skills:
        "Manuální testování · Bug reporting · Testovací scénáře · Reprodukce chyb · DevTools · UX kontrola · Responzivita · Komunikace s týmem · Pečlivost · Analytické myšlení",
      hardSkills:
        "HTML · CSS · JavaScript základy · Chrome DevTools · GitHub základy · Testování formulářů · Regresní testování",
      softSkills:
        "Pečlivost · Trpělivost · Samostatnost · Logické myšlení · Zodpovědnost · Chuť učit se",
      projects:
        "Trezzo platforma\n- průběžné testování vlastních modulů, formulářů, exportů, feedu, editorů a uživatelských toků\n- kontrola chování po změnách a hledání vizuálních i funkčních chyb",
      achievements:
        "Schopnost rychle analyzovat problém, popsat ho konkrétně a ověřit opravu v reálné aplikaci.",
      contractType: "HPP / IČO / remote / hybrid",
      availability: "Ihned / dle dohody",
    },
  },
  {
    id: "frontend-dev",
    label: "Frontend vývojář / Vue",
    form: {
      role: "Frontend vývojář / Vue developer",
      summary:
        "Frontend vývojář zaměřený na tvorbu moderních, responzivních a uživatelsky přívětivých webových aplikací. Mám zkušenost s komponentovým vývojem, laděním UI, napojováním na API a postupným vylepšováním produktu podle reálného chování uživatelů.",
      experience:
        "Frontend vývojář / vlastní SaaS projekt\n- vývoj komponent ve Vue, práce s formuláři, routami a stavem aplikace\n- tvorba responzivních obrazovek, dashboardů, editorů a exportních funkcí\n- napojování frontend logiky na backend endpointy\n- optimalizace UI, práce s buildem a řešení chyb v produkčním kódu",
      education:
        "Samostudium webového vývoje\nZaměření: Vue, JavaScript, HTML, CSS, API komunikace, UX/UI návrh a build workflow.",
      skills:
        "Vue · JavaScript · HTML · CSS · Responzivní design · API integrace · UI komponenty · Debugging · Git · Produktové myšlení",
      hardSkills:
        "Vue 3 · Vite · JavaScript · CSS · REST API · GitHub · Chrome DevTools",
      softSkills:
        "Samostatnost · Rychlé učení · Řešení problémů · Důraz na detail · Vytrvalost",
      projects:
        "Trezzo SaaS platforma\n- tvorba sociálního feedu, marketplace, editorů, dashboardů, CV builderu a exportních funkcí\n- dlouhodobé rozšiřování reálné aplikace s důrazem na škálovatelnost a UX",
      achievements:
        "Vybudování rozsáhlé aplikace s více moduly, routami, editory a produkčním build workflow.",
      contractType: "Remote / hybrid / IČO",
      availability: "Dle dohody",
    },
  },
  {
    id: "manual-worker",
    label: "Manuální práce / výroba / sklad",
    form: {
      role: "Pracovník výroby / skladník / manuální pracovník",
      summary:
        "Spolehlivý a fyzicky zdatný pracovník se zodpovědným přístupem k práci. Umím dodržovat postupy, pracovat samostatně i v týmu a rychle se přizpůsobit provozu. Důležitá je pro mě dochvilnost, poctivost a dobře odvedená práce.",
      experience:
        "Manuální práce / provoz\n- práce podle pracovních postupů a pokynů nadřízeného\n- manipulace s materiálem, kontrola kvality a udržování pořádku na pracovišti\n- spolupráce v týmu a dodržování bezpečnostních pravidel\n- ochota učit se nové činnosti podle potřeb provozu",
      education:
        "Střední vzdělání / odborné vzdělání\nRelevantní praxe a ochota dalšího zaučení podle pozice.",
      skills:
        "Spolehlivost · Dochvilnost · Manuální zručnost · Fyzická zdatnost · Týmová spolupráce · Kontrola kvality · Dodržování postupů",
      softSkills:
        "Zodpovědnost · Pracovitost · Samostatnost · Ochota učit se · Pečlivost",
      contractType: "HPP / směnný provoz",
      availability: "Ihned / dle dohody",
      references: "Na vyžádání",
    },
  },
  {
    id: "admin-office",
    label: "Administrativa / office",
    form: {
      role: "Administrativní pracovník / office support",
      summary:
        "Pečlivý administrativní pracovník se smyslem pro pořádek, přesnost a spolehlivou komunikaci. Umím zpracovávat dokumenty, organizovat informace, komunikovat s lidmi a dotahovat úkoly do konce.",
      experience:
        "Administrativa / podpora provozu\n- práce s dokumenty, tabulkami a interní evidencí\n- komunikace se zákazníky, dodavateli nebo kolegy\n- organizace úkolů, kontrola údajů a příprava podkladů\n- řešení běžné operativy a podpora týmu",
      education:
        "Střední vzdělání / kurz administrativy\nZaměření: práce s PC, dokumenty, komunikace a organizace práce.",
      skills:
        "MS Office / Google Workspace · E-mailová komunikace · Evidence dat · Organizace práce · Pečlivost · Zákaznický přístup",
      hardSkills: "Excel · Word · E-mail · Administrativa · Práce s dokumenty",
      softSkills:
        "Pečlivost · Komunikace · Diskrétnost · Samostatnost · Spolehlivost",
      contractType: "HPP / zkrácený úvazek / hybrid",
      availability: "Dle dohody",
    },
  },
  {
    id: "sales",
    label: "Obchod / zákaznická péče",
    form: {
      role: "Obchodník / specialista zákaznické péče",
      summary:
        "Komunikativní kandidát se zákaznickým přístupem a schopností hledat řešení. Baví mě práce s lidmi, prezentace služeb a budování dlouhodobých vztahů. Umím naslouchat potřebám zákazníka a převést je do konkrétní nabídky nebo dalšího kroku.",
      experience:
        "Obchod / zákaznická péče\n- komunikace se zákazníky a zjišťování jejich potřeb\n- prezentace produktu nebo služby srozumitelnou formou\n- řešení dotazů, námitek a následné péče\n- práce s kontakty, evidencí a navazující komunikací",
      education:
        "Praxe / samostudium v oblasti komunikace a obchodu\nZaměření: zákaznický přístup, vyjednávání, práce s informacemi.",
      skills:
        "Komunikace · Aktivní naslouchání · Obchodní jednání · Zákaznická péče · CRM základy · Prezentace · Řešení problémů",
      softSkills:
        "Empatie · Tah na výsledek · Samostatnost · Trpělivost · Profesionální vystupování",
      contractType: "HPP / IČO / provizní složka",
      availability: "Ihned / dle dohody",
    },
  },
  {
    id: "marketing",
    label: "Marketing / social media",
    form: {
      role: "Marketingový specialista / social media",
      summary:
        "Kreativní marketingový profil se zájmem o obsah, sociální sítě a praktické zlepšování viditelnosti značky. Umím přemýšlet nad tím, jak produkt vysvětlit lidem jednoduše, srozumitelně a tak, aby vyvolal akci.",
      experience:
        "Marketing / tvorba obsahu\n- příprava příspěvků, textů a vizuálních podkladů pro online komunikaci\n- práce s obsahem pro sociální sítě a web\n- hledání silnějšího sdělení, CTA a positioning produktu\n- vyhodnocování základní reakce publika a návrhy zlepšení",
      education:
        "Samostudium online marketingu\nZaměření: sociální sítě, copywriting, obsah, landing pages, základní analytické myšlení.",
      skills:
        "Copywriting · Sociální sítě · Obsahová strategie · CTA · Landing pages · Kreativita · Canva/Figma základy · Analýza publika",
      hardSkills:
        "Meta kanály · Obsah pro web · Základy SEO · Textace · Vizuální příprava",
      softSkills:
        "Kreativita · Komunikace · Samostatnost · Empatie k zákazníkovi · Adaptabilita",
      projects:
        "Trezzo marketing\n- příprava obsahu a propagace platformy v online kanálech\n- práce s nabídkou, texty a vysvětlením hodnoty produktu",
      contractType: "Remote / hybrid / IČO",
      availability: "Dle dohody",
    },
  },
  {
    id: "project-manager",
    label: "Projektový manažer / koordinátor",
    form: {
      role: "Projektový koordinátor / junior project manager",
      summary:
        "Organizovaný kandidát se schopností držet přehled nad úkoly, prioritami a komunikací mezi lidmi. Umím rozdělit větší cíl na menší kroky, hlídat návaznosti a dotahovat věci do funkčního výsledku.",
      experience:
        "Projektová koordinace / vlastní projekty\n- plánování úkolů, priorit a postupných kroků\n- komunikace mezi částmi projektu a kontrola návazností\n- průběžné testování výstupů a sběr připomínek\n- dokumentace změn, rozhodnutí a dalšího postupu",
      education:
        "Samostudium projektového řízení a produktové práce\nZaměření: plánování, koordinace, workflow, kontrola kvality a komunikace.",
      skills:
        "Organizace práce · Prioritizace · Komunikace · Dokumentace · Kontrola kvality · Produktové myšlení · Řízení úkolů",
      softSkills:
        "Zodpovědnost · Přehled · Rozhodnost · Komunikace · Vytrvalost",
      contractType: "HPP / hybrid / remote",
      availability: "Dle dohody",
    },
  },
  {
    id: "creator-founder",
    label: "Founder / produktový tvůrce",
    form: {
      role: "Founder / produktový tvůrce / SaaS builder",
      summary:
        "Samostatný produktový tvůrce se schopností navrhovat, stavět a rozvíjet komplexní digitální produkty. Kombinuji produktové myšlení, UX cit, technickou realizaci a vytrvalost při řešení reálných problémů uživatelů.",
      experience:
        "Founder / vývoj vlastní platformy\n- návrh a vývoj rozsáhlé SaaS platformy s více moduly\n- práce na marketplace, sociálním feedu, editorech, platbách, exportech a uživatelských profilech\n- ladění UX, architektury, datových toků a reálných uživatelských scénářů\n- prioritizace funkcí a postupné rozšiřování produktu",
      education:
        "Samostudium vývoje, produktu a online podnikání\nZaměření: frontend, backend logika, UX, marketing, monetizace, škálování produktu.",
      skills:
        "Produktové myšlení · SaaS · UX/UI · Frontend · Backend spolupráce · Marketplace · Sociální platformy · Editory · Monetizace · Marketing",
      hardSkills:
        "Vue · JavaScript · CSS · Node/Express orientace · API · Git · Vite · Produktová architektura",
      softSkills:
        "Samostatnost · Vytrvalost · Kreativita · Rychlé učení · Strategické myšlení",
      projects:
        "Trezzo platforma\n- vlastní komplexní SaaS systém s marketplace, sociální vrstvou, digitálními produkty, editory, kurzy, affiliate a pracovními nástroji",
      achievements:
        "Vybudování rozsáhlého digitálního produktu jako sólo tvůrce, včetně návrhu, implementace a dlouhodobého rozvoje.",
      contractType: "IČO / remote / projektová spolupráce",
      availability: "Dle dohody",
    },
  },
  {
    id: "backend-node",
    label: "Backend vývojář / Node.js",
    form: {
      role: "Backend vývojář / Node.js",
      summary:
        "Backend vývojář se zaměřením na API, serverovou logiku, databázové modely a bezpečné zpracování dat. Umím navrhovat přehledné endpointy, řešit validace, autentizaci a propojovat backend s frontendovou aplikací.",
      experience: `Backend vývoj / API
- návrh a úprava REST endpointů
- práce s datovými modely, validacemi a serverovou logikou
- řešení autentizace, práv a chybových stavů
- spolupráce s frontendem a testování reálných toků`,
      education: `Samostudium backend vývoje
Zaměření: Node.js, Express, API, databáze, bezpečnost a architektura aplikací.`,
      skills:
        "Node.js · Express · REST API · Databáze · Autentizace · Validace · Debugging · Git · Bezpečnost",
      hardSkills:
        "Node.js · Express · MongoDB/Mongoose · REST API · JWT · bcrypt · Git",
      softSkills:
        "Analytické myšlení · Pečlivost · Samostatnost · Řešení problémů",
      contractType: "Remote / hybrid / IČO",
      availability: "Dle dohody",
    },
  },
  {
    id: "fullstack-dev",
    label: "Fullstack vývojář",
    form: {
      role: "Fullstack vývojář",
      summary:
        "Fullstack vývojář schopný pracovat napříč frontendem, backendem a produktovou logikou. Umím řešit uživatelské rozhraní, API komunikaci, datové toky i praktické testování výsledku.",
      experience: `Fullstack vývoj / vlastní produkt
- tvorba frontendových obrazovek a komponent
- napojování na backend endpointy a práce s daty
- ladění formulářů, dashboardů, editorů a exportů
- testování funkčnosti a odstraňování chyb`,
      education: `Samostudium fullstack vývoje
Zaměření: Vue, JavaScript, Node.js, API, databáze, UX a produkční build.`,
      skills:
        "Vue · JavaScript · Node.js · REST API · CSS · Databáze · Debugging · Produktové myšlení",
      hardSkills:
        "Vue 3 · Vite · Node/Express · REST API · Git · Chrome DevTools",
      softSkills: "Samostatnost · Rychlé učení · Vytrvalost · Důraz na detail",
      contractType: "Remote / hybrid / IČO",
      availability: "Dle dohody",
    },
  },
  {
    id: "ui-ux",
    label: "UX/UI designer",
    form: {
      role: "UX/UI designer",
      summary:
        "UX/UI profil zaměřený na přehledné rozhraní, moderní vizuál a jednoduché uživatelské toky. Umím navrhovat obrazovky tak, aby působily profesionálně, byly srozumitelné a vedly uživatele ke správné akci.",
      experience: `UX/UI návrh / digitální produkt
- návrh layoutů, komponent a uživatelských toků
- ladění vizuální hierarchie, kontrastu a responzivity
- práce s kartami, dashboardy, editory a formuláři
- zlepšování použitelnosti podle reálného chování uživatelů`,
      education: `Samostudium UX/UI a produktového designu
Zaměření: layout, typografie, komponenty, responzivita a uživatelská cesta.`,
      skills:
        "UX · UI · Wireframy · Typografie · Responzivita · Komponenty · Produktový design · Figma/Canva základy",
      hardSkills:
        "Figma/Canva základy · HTML/CSS orientace · Design systém · Prototypování",
      softSkills:
        "Vkus · Pečlivost · Empatie k uživateli · Kreativita · Systematičnost",
      contractType: "Remote / hybrid / IČO",
      availability: "Dle dohody",
    },
  },
  {
    id: "customer-support",
    label: "Zákaznická podpora",
    form: {
      role: "Specialista zákaznické podpory",
      summary:
        "Komunikativní a trpělivý pracovník zákaznické podpory se schopností rychle pochopit problém, vysvětlit řešení a udržet profesionální tón i v náročnější situaci.",
      experience: `Zákaznická podpora
- komunikace se zákazníky přes e-mail, telefon nebo chat
- řešení dotazů, reklamací a technických problémů
- evidence požadavků a předávání zpětné vazby týmu
- srozumitelné vysvětlení dalšího postupu`,
      education: `Praxe / samostudium komunikace se zákazníky
Zaměření: zákaznický přístup, řešení problémů a práce s informacemi.`,
      skills:
        "Komunikace · E-mail · Telefon · Chat · Řešení problémů · Empatie · Evidence požadavků",
      softSkills:
        "Trpělivost · Profesionalita · Spolehlivost · Pečlivost · Odolnost vůči stresu",
      contractType: "HPP / remote / hybrid",
      availability: "Ihned / dle dohody",
    },
  },
  {
    id: "warehouse",
    label: "Skladník / expedice",
    form: {
      role: "Skladník / pracovník expedice",
      summary:
        "Spolehlivý pracovník skladu se zodpovědným přístupem k manipulaci se zbožím, přípravě objednávek a udržování pořádku na pracovišti.",
      experience: `Sklad / expedice
- příjem, výdej a kontrola zboží
- příprava objednávek a balení zásilek
- manipulace s materiálem a práce podle pokynů
- dodržování pořádku, bezpečnosti a pracovních postupů`,
      education: `Střední vzdělání / praxe ve skladu
Zaměření: provoz, logistika, manipulace se zbožím a bezpečnost práce.`,
      skills:
        "Sklad · Expedice · Balení · Kontrola zboží · Dochvilnost · Fyzická zdatnost · Bezpečnost práce",
      softSkills: "Spolehlivost · Pečlivost · Pracovitost · Týmová spolupráce",
      contractType: "HPP / směnný provoz",
      availability: "Ihned / dle dohody",
    },
  },
  {
    id: "electrician",
    label: "Elektrikář / technik",
    form: {
      role: "Elektrikář / technik",
      summary:
        "Technicky orientovaný pracovník se smyslem pro bezpečnost, přesnost a praktické řešení problémů. Umím pracovat podle zadání, dokumentace a dodržovat pracovní postupy.",
      experience: `Technická práce / elektro
- montážní, servisní nebo kontrolní činnosti podle zadání
- práce s nářadím, technickou dokumentací a bezpečnostními pravidly
- diagnostika závad a návrh dalšího postupu
- spolupráce s týmem a předávání hotové práce`,
      education: `Odborné vzdělání / kurzy dle pozice
Zaměření: elektro, technika, bezpečnost a servisní postupy.`,
      skills:
        "Technické myšlení · Elektro orientace · Diagnostika · Nářadí · Bezpečnost práce · Pečlivost",
      hardSkills: "Technická dokumentace · Měření · Servisní postupy · BOZP",
      softSkills: "Zodpovědnost · Přesnost · Samostatnost · Praktičnost",
      contractType: "HPP / IČO",
      availability: "Dle dohody",
    },
  },
  {
    id: "driver-logistics",
    label: "Řidič / logistika",
    form: {
      role: "Řidič / pracovník logistiky",
      summary:
        "Zodpovědný pracovník se smyslem pro přesnost, dochvilnost a bezpečné plnění svěřených úkolů. Umím pracovat samostatně, plánovat trasu nebo postup práce a komunikovat profesionálně se zákazníky i kolegy.",
      experience:
        "Řidič / logistika / provoz\n- přeprava, manipulace se zbožím a kontrola dokladů\n- dodržování časů, bezpečnosti a pracovních postupů\n- komunikace se zákazníky nebo dispečinkem\n- péče o svěřené vozidlo a základní kontrola před jízdou",
      education:
        "Praxe / odborné kurzy dle požadavků pozice\nZaměření: bezpečnost, provoz, logistika a práce se zákazníkem.",
      skills:
        "Řízení · Dochvilnost · Zodpovědnost · Orientace v provozu · Komunikace · Manipulace se zbožím · Bezpečnost práce",
      drivingLicense: "B",
      contractType: "HPP / směnný provoz",
      availability: "Ihned / dle dohody",
      references: "Na vyžádání",
    },
  },
];

function applyCvContentPreset(mode = "empty") {
  const preset = cvContentPresets.find(
    (item) => item.id === cvContentPresetId.value,
  );
  if (!preset?.form) {
    alert("Vyber nejdřív typ CV.");
    return;
  }

  Object.entries(preset.form).forEach(([key, value]) => {
    if (!Object.prototype.hasOwnProperty.call(form, key)) return;
    const current = String(form[key] || "").trim();
    if (mode === "overwrite" || !current) {
      form[key] = value;
    }
  });

  saveCvAutosave();
}
/* /TM_WORK_CV_CONTENT_PRESETS_V1 */

function goBackSafe() {
  try {
    if (window.history.length > 1) {
      router.back();
      return;
    }
  } catch (_) {}
  router.push("/prace").catch(() => {});
}

async function handlePhotoUpload(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;

  if (!String(file.type || "").startsWith("image/")) {
    alert("Vyber prosím obrázek.");
    return;
  }

  try {
    form.photoDataUrl = await readCvPhotoAsOptimizedDataUrl(file);
    form.photoZoom = 1;
    form.photoX = 0;
    form.photoY = 0;
    saveCvPhotoPersist();
    saveCvAutosave();
  } catch (e) {
    alert(String(e?.message || "Fotku se nepodařilo uložit."));
  }
}

function openCvExportPanel() {
  cvExportPanelOpen.value = true;
}

function closeCvExportPanel() {
  cvExportPanelOpen.value = false;
}

function cvExportFileName(ext = "txt") {
  const base = String(form.fullName || "zivotopis")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

  return `${base || "zivotopis"}.${ext}`;
}

/* TM_WORK_CV_DETAILS_FORMATTERS_V1 */
function parseCvBirthDate(value) {
  const raw = String(value || "").trim();
  if (!raw) return { day: "", month: "", year: "" };

  const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (iso) return { day: iso[3], month: iso[2], year: iso[1] };

  const cz = raw.match(/^(\d{1,2})[.\-/\s]+(\d{1,2})[.\-/\s]+(\d{4})$/);
  if (cz) {
    return {
      day: String(cz[1]).padStart(2, "0"),
      month: String(cz[2]).padStart(2, "0"),
      year: String(cz[3]),
    };
  }

  return { day: "", month: "", year: "" };
}

const cvBirthDateParts = computed(() => parseCvBirthDate(form.birthDate));

const cvBirthDateCompact = computed(() => {
  const value = formatCvBirthDate(form.birthDate);
  return value ? String(value).trim() : "";
});

function formatCvBirthDate(value) {
  const parts = parseCvBirthDate(value);
  if (!parts.day || !parts.month || !parts.year)
    return String(value || "").trim();
  return `${parts.day}.${parts.month}.${parts.year}`;
}
/* /TM_WORK_CV_DETAILS_FORMATTERS_V1 */

function downloadBlobFile(content, filename, mime) {
  try {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 250);
  } catch (e) {
    alert(String(e?.message || "Soubor se nepodařilo stáhnout."));
  }
}

function cvPlainText() {
  return [
    form.fullName,
    form.role,
    "",
    "KONTAKT",
    form.email,
    form.phone,
    form.location,
    form.website,
    "",
    "PROFIL",
    form.summary,
    "",
    "PRACOVNÍ ZKUŠENOSTI",
    form.experience,
    "",
    "VZDĚLÁNÍ",
    form.education,
    "",
    "DOVEDNOSTI",
    form.skills,
    form.hardSkills,
    form.softSkills,
    "",
    "JAZYKY",
    form.languages,
    "",
    "PROJEKTY",
    form.projects,
    "",
    "CERTIFIKACE",
    form.certifications,
    "",
    "ÚSPĚCHY",
    form.achievements,
  ]
    .map((x) => String(x || "").trim())
    .filter(Boolean)
    .join("\n");
}

function downloadCvTxt() {
  if (!requireAuthForCvAction("download-work-cv-txt")) return;
  downloadBlobFile(
    cvPlainText(),
    cvExportFileName("txt"),
    "text/plain;charset=utf-8",
  );
}

function downloadCvJson() {
  if (!requireAuthForCvAction("download-work-cv-json")) return;
  downloadBlobFile(
    JSON.stringify(
      { template: selectedTemplate.value, form: { ...form } },
      null,
      2,
    ),
    cvExportFileName("json"),
    "application/json;charset=utf-8",
  );
}

function collectCvExportCss() {
  const chunks = [];

  try {
    for (const sheet of Array.from(document.styleSheets || [])) {
      try {
        for (const rule of Array.from(sheet.cssRules || [])) {
          const text = String(rule?.cssText || "");
          if (
            text.includes("cv-") ||
            text.includes("@page") ||
            text.includes("print-color-adjust")
          ) {
            chunks.push(text);
          }
        }
      } catch (_) {}
    }
  } catch (_) {}

  return chunks.join("\n\n");
}

function cvExportBodyClass() {
  return [
    "tm-cv-export-standalone",
    cvExportFormat.value === "letter" ? "tm-cv-print-letter" : "tm-cv-print-a4",
  ].join(" ");
}

function cvStandalonePageCss() {
  const isLetter = cvExportFormat.value === "letter";
  const pageSize = isLetter ? "216mm 279mm" : "210mm 297mm";
  const pageWidth = isLetter ? "216mm" : "210mm";
  const pageHeight = isLetter ? "279mm" : "297mm";

  return `
/* TM_WORK_CV_STANDALONE_EXPORT_FINAL_V3 */
html,
body{
  width:${pageWidth};
  min-width:${pageWidth};
  min-height:${pageHeight};
  margin:0;
  padding:0;
  background:#ffffff;
  color:#111827;
  color-scheme:light only;
  -webkit-print-color-adjust:exact;
  print-color-adjust:exact;
}

*,
*::before,
*::after{
  box-sizing:border-box;
  -webkit-print-color-adjust:exact;
  print-color-adjust:exact;
}

body.tm-cv-export-standalone{
  display:block;
  width:${pageWidth};
  min-width:${pageWidth};
  min-height:${pageHeight};
  margin:0 auto;
  padding:0;
  overflow:visible;
  background:#ffffff;
}

body.tm-cv-export-standalone .cv-paper{
  width:${pageWidth} !important;
  min-width:${pageWidth} !important;
  max-width:${pageWidth} !important;
  min-height:${pageHeight} !important;
  margin:0 !important;
  padding:0 !important;
  overflow:hidden !important;
  transform:none !important;
  border-radius:0 !important;
  box-shadow:none !important;
}

body.tm-cv-export-standalone .cv-paper__grid{
  min-height:calc(${pageHeight} - 10px) !important;
}

body.tm-cv-export-standalone img{
  max-width:none !important;
}

/* TM_WORK_CV_EXPORT_PHOTO_FIT_V3 */
body.tm-cv-export-standalone .cv-photo,
.tm-cv-pdf-export-source .cv-photo{
  position:relative !important;
  width:116px !important;
  height:116px !important;
  min-width:116px !important;
  max-width:116px !important;
  min-height:116px !important;
  max-height:116px !important;
  overflow:hidden !important;
  flex:0 0 116px !important;
  border-radius:999px !important;
}

body.tm-cv-export-standalone .cv-photo img,
.tm-cv-pdf-export-source .cv-photo img{
  position:absolute !important;
  display:block !important;
  width:100% !important;
  height:100% !important;
  max-width:none !important;
  max-height:none !important;
  left:50% !important;
  top:50% !important;
  object-fit:cover !important;
  object-position:center !important;
  border-radius:inherit !important;
  image-rendering:auto !important;
  transform-origin:center center !important;
  backface-visibility:hidden !important;
}
.tm-cv-pdf-export-source .cv-photo.is-pdf-bg-photo img{
  display:none !important;
}

.tm-cv-pdf-export-source .cv-photo.is-pdf-bg-photo{
  background-size:cover !important;
  background-position:center center !important;
  background-repeat:no-repeat !important;
}

/* /TM_WORK_CV_EXPORT_PHOTO_FIT_V3 */

@page{
  size:${pageSize};
  margin:0;
}

@media print{
  html,
  body{
    width:${pageWidth} !important;
    min-width:${pageWidth} !important;
    min-height:${pageHeight} !important;
    margin:0 !important;
    padding:0 !important;
    overflow:visible !important;
    background:#ffffff !important;
    -webkit-print-color-adjust:exact !important;
    print-color-adjust:exact !important;
  }

  body.tm-cv-export-standalone{
    display:block !important;
    width:${pageWidth} !important;
    min-width:${pageWidth} !important;
    min-height:${pageHeight} !important;
    margin:0 !important;
    padding:0 !important;
  }

  .cv-paper{
    position:relative !important;
    width:${pageWidth} !important;
    min-width:${pageWidth} !important;
    max-width:${pageWidth} !important;
    min-height:${pageHeight} !important;
    margin:0 !important;
    padding:0 !important;
    overflow:hidden !important;
    transform:none !important;
    border-radius:0 !important;
    box-shadow:none !important;
    page-break-after:auto !important;
    break-after:auto !important;
  }

  .cv-paper__grid{
    min-height:calc(${pageHeight} - 10px) !important;
  }

  .cv-paper__block,
  .cv-paper section{
    break-inside:avoid;
    page-break-inside:avoid;
  }
}
/* /TM_WORK_CV_STANDALONE_EXPORT_FINAL_V3 */
`;
}

function buildCvStandaloneHtml() {
  const paper = document.querySelector(".cv-paper");
  if (!paper) throw new Error("CV náhled nebyl nalezen.");

  const css = collectCvExportCss();
  const pageCss = cvStandalonePageCss();

  return `<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${String(form.fullName || "Životopis")}</title>
<style>
${css}
${pageCss}

/* TM_WORK_CV_PREMIUM_BIRTH_VISIBLE_V2 */
.cv-premiumRef__birth {
  margin: 3.2mm 0 0 !important;
  color: #f0d17c !important;
  font-size: 11.2px !important;
  line-height: 1.15 !important;
  letter-spacing: 0.13em !important;
  font-weight: 950 !important;
  text-transform: uppercase !important;
  opacity: 1 !important;
}

.cv-premiumRef__headline h3 {
  margin-bottom: 0 !important;
}
/* /TM_WORK_CV_PREMIUM_BIRTH_VISIBLE_V2 */

/* TM_WORK_CV_PREMIUM_BIRTH_FORCE_VISIBLE_V1 */
.cv-premiumRef .cv-premiumRef__headline .cv-premiumRef__birth {
  display: block !important;
  margin: 5.5mm 0 0 !important;
  color: #ffe08a !important;
  font-size: 14px !important;
  line-height: 1.2 !important;
  letter-spacing: 0.14em !important;
  font-weight: 1000 !important;
  text-transform: uppercase !important;
  opacity: 1 !important;
  visibility: visible !important;
  text-shadow: 0 1px 0 rgba(0,0,0,.35) !important;
}

.cv-premiumRef .cv-premiumRef__headline h3 {
  margin-bottom: 0 !important;
}
/* /TM_WORK_CV_PREMIUM_BIRTH_FORCE_VISIBLE_V1 */


/* TM_WORK_CV_PRESET_SELECT_WIDE_V1 */
.cv-presetBar {
  grid-template-columns: minmax(0, 0.95fr) minmax(360px, 0.9fr) !important;
}

.cv-presetBar__controls {
  min-width: 360px !important;
}

.cv-presetSelect {
  width: 100% !important;
  min-width: 360px !important;
  max-width: 100% !important;
  border-radius: 18px !important;
  padding: 0 18px !important;
}

@media (max-width: 900px) {
  .cv-presetBar {
    grid-template-columns: 1fr !important;
  }

  .cv-presetBar__controls,
  .cv-presetSelect {
    min-width: 0 !important;
    width: 100% !important;
  }
}
/* /TM_WORK_CV_PRESET_SELECT_WIDE_V1 */

/* TM_WORK_CV_LIGHT_MOBILE_WORK_THEME_V1 */
.cv-page,
.cv-builder,
.cv-app,
.cv-workspace {
  min-height: 100vh;
  background:
    radial-gradient(circle at 18% 0%, rgba(91,92,240,.08), transparent 30%),
    linear-gradient(180deg,#fbfcff 0%,#f7f9fc 46%,#ffffff 100%) !important;
  color: #090d1a !important;
}

.cv-shell,
.cv-layout,
.cv-editor,
.cv-main,
.cv-panel,
.cv-sidebar,
.cv-previewPanel,
.cv-templatePicker,
.cv-templatePicker__panel,
.cv-exportPanel,
.cv-exportOptions,
.cv-formGroupTitle {
  border-color: #e6eaf2 !important;
  background: #ffffff !important;
  color: #090d1a !important;
  box-shadow: 0 24px 70px rgba(15,23,42,.08) !important;
  backdrop-filter: none !important;
}

.cv-formGroupTitle {
  border-radius: 22px !important;
  padding: 15px 16px !important;
}

.cv-formGroupTitle span {
  background: linear-gradient(135deg,#5d54f2,#4338ca) !important;
  color: #ffffff !important;
}

.cv-formGroupTitle strong,
.cv-exportOptions strong,
.cv-exportPanel h2,
.cv-templatePicker h2,
.cv-panel h2,
.cv-panel h3,
.cv-sidebar h2,
.cv-sidebar h3 {
  color: #090d1a !important;
}

.cv-formGroupTitle p,
.cv-exportPanel p,
.cv-exportPanel small,
.cv-exportChoice small,
.cv-templateFilter,
.cv-panel p,
.cv-sidebar p {
  color: #64748b !important;
}

.cv-templateFilter,
.cv-exportChoice,
.cv-glassBtn,
.cv-secondaryBtn {
  border: 1px solid #dfe4ee !important;
  background: #ffffff !important;
  color: #090d1a !important;
  box-shadow: 0 10px 24px rgba(15,23,42,.04) !important;
}

.cv-templateFilter b {
  background: #f3f6fb !important;
  color: #090d1a !important;
}

.cv-templateFilter.is-active,
.cv-exportChoice.is-active,
.cv-primaryBtn {
  border-color: transparent !important;
  background: linear-gradient(135deg,#5d54f2,#4338ca) !important;
  color: #ffffff !important;
  box-shadow: 0 18px 34px rgba(79,70,229,.22) !important;
}

.cv-exportOverlay {
  background: rgba(15,23,42,.28) !important;
  backdrop-filter: blur(14px) !important;
}

.cv-exportPanel__close {
  background: #f3f6fb !important;
  color: #090d1a !important;
}

.cv-preview {
  background: #eef2f7 !important;
  border-radius: 28px !important;
  padding: 18px !important;
  overflow: auto !important;
  -webkit-overflow-scrolling: touch;
}

.cv-preview .cv-paper {
  transform-origin: top center;
}

input,
textarea,
select,
.cv-input,
.cv-textarea {
  background: #ffffff !important;
  color: #090d1a !important;
  border-color: #dfe4ee !important;
}

input::placeholder,
textarea::placeholder {
  color: #94a3b8 !important;
}

@media (max-width: 980px) {
  .cv-shell,
  .cv-layout,
  .cv-editor,
  .cv-main {
    display: grid !important;
    grid-template-columns: 1fr !important;
    width: min(100%, calc(100% - 18px)) !important;
    margin-inline: auto !important;
    gap: 14px !important;
  }

  .cv-sidebar,
  .cv-panel,
  .cv-previewPanel {
    position: relative !important;
    top: auto !important;
    width: 100% !important;
    max-width: none !important;
  }

  .cv-preview {
    width: 100% !important;
    max-width: 100% !important;
    padding: 12px !important;
  }

  .cv-preview .cv-paper {
    transform: scale(.58);
    transform-origin: top left;
    margin: 0 !important;
  }
}

@media (max-width: 640px) {
  .cv-page,
  .cv-builder,
  .cv-app,
  .cv-workspace {
    padding: 10px !important;
  }

  .cv-shell,
  .cv-layout,
  .cv-editor,
  .cv-main {
    width: 100% !important;
    gap: 12px !important;
  }

  .cv-panel,
  .cv-sidebar,
  .cv-templatePicker,
  .cv-templatePicker__panel,
  .cv-exportPanel {
    border-radius: 24px !important;
    padding: 14px !important;
  }

  .cv-templateFilters,
  .cv-exportChoiceGrid,
  .cv-templatePicker__panel {
    display: grid !important;
    grid-template-columns: 1fr !important;
  }

  .cv-primaryBtn,
  .cv-glassBtn,
  .cv-secondaryBtn,
  .cv-templateFilter,
  .cv-exportChoice {
    width: 100% !important;
    min-height: 48px !important;
    justify-content: center !important;
  }

  input,
  textarea,
  select,
  .cv-input,
  .cv-textarea {
    min-height: 48px !important;
    font-size: 16px !important;
  }

  textarea,
  .cv-textarea {
    min-height: 112px !important;
  }

  .cv-preview {
    min-height: 520px !important;
    overflow: auto !important;
  }

  .cv-preview .cv-paper {
    transform: scale(.44);
  }

  .cv-exportOverlay {
    align-items: end !important;
    padding: 10px !important;
  }

  .cv-exportPanel {
    width: 100% !important;
    max-height: calc(100vh - 24px) !important;
    overflow: auto !important;
  }
}
/* /TM_WORK_CV_LIGHT_MOBILE_WORK_THEME_V1 */


/* TM_WORK_CV_PC_CONTRAST_FINISH_V1 */
@media (min-width:641px){
  .cv-page{
    background:
      radial-gradient(circle at 18% 0%, rgba(91,92,240,.10), transparent 30%),
      linear-gradient(180deg,#f5f7fc 0%,#eef2f8 42%,#ffffff 100%) !important;
  }

  .cv-hero,
  .cv-sidebar,
  .cv-editor,
  .cv-preview{
    border:1px solid #d8deea !important;
    background:#ffffff !important;
    box-shadow:0 28px 86px rgba(15,23,42,.13) !important;
  }

  .cv-hero{
    position:relative !important;
    overflow:hidden !important;
  }

  .cv-hero::before{
    content:"" !important;
    position:absolute !important;
    left:24px !important;
    right:260px !important;
    top:86px !important;
    height:14px !important;
    border-radius:999px !important;
    background:linear-gradient(135deg,#5d54f2,#4338ca) !important;
    opacity:1 !important;
    pointer-events:none !important;
  }

  .cv-hero__eyebrow{
    position:relative !important;
    z-index:1 !important;
    display:inline-flex !important;
    min-height:24px !important;
    align-items:center !important;
    padding:0 10px !important;
    border-radius:999px !important;
    background:#111827 !important;
    color:#ffffff !important;
    letter-spacing:.14em !important;
  }

  .cv-hero h1{
    max-width:860px !important;
    margin-top:18px !important;
    color:#090d1a !important;
    text-shadow:none !important;
  }

  .cv-hero p{
    color:#475569 !important;
    font-weight:650 !important;
  }

  .cv-hero__chips span{
    background:#eef2ff !important;
    color:#4f46e5 !important;
    border:1px solid #dfe4ff !important;
    box-shadow:none !important;
  }

  .cv-heroCard,
  .cv-miniPanel{
    background:#090d1a !important;
    color:#ffffff !important;
    box-shadow:0 24px 70px rgba(15,23,42,.22) !important;
  }

  .cv-heroCard small,
  .cv-miniPanel p{
    color:rgba(255,255,255,.72) !important;
  }

  .cv-sectionTitle{
    background:transparent !important;
    border:0 !important;
    box-shadow:none !important;
    padding:0 !important;
  }

  .cv-sectionTitle span{
    background:linear-gradient(135deg,#5d54f2,#4338ca) !important;
    color:#fff !important;
    box-shadow:0 14px 30px rgba(79,70,229,.24) !important;
  }

  .cv-sectionTitle h2{
    color:#090d1a !important;
    font-size:24px !important;
  }

  .cv-sectionTitle p{
    color:#64748b !important;
    font-weight:700 !important;
  }

  .cv-templatePicker__button,
  .cv-presetBar,
  .cv-field input,
  .cv-field textarea,
  .cv-field select,
  .cv-presetSelect{
    border:1px solid #dbe2ee !important;
    background:#f8fafc !important;
    color:#090d1a !important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.9) !important;
  }

  .cv-templatePicker__button{
    background:#ffffff !important;
    box-shadow:0 20px 54px rgba(15,23,42,.08) !important;
  }

  .cv-templatePicker__current small,
  .cv-templatePicker__current em,
  .cv-presetBar p,
  .cv-field__hint{
    color:#64748b !important;
    opacity:1 !important;
  }

  .cv-templatePicker__current strong,
  .cv-presetBar strong,
  .cv-field span{
    color:#090d1a !important;
  }

  .cv-presetBar > div:first-child{
    border-radius:22px !important;
    padding:16px !important;
    background:linear-gradient(135deg,#f8fafc,#eef2ff) !important;
    border:1px solid #e3e8f4 !important;
  }

  .cv-preview{
    background:#e8edf5 !important;
    border-color:#d8deea !important;
  }

  .cv-preview__top{
    color:#64748b !important;
  }

  .cv-preview__top strong{
    color:#090d1a !important;
  }

  .cv-primaryBtn{
    background:linear-gradient(135deg,#5d54f2,#4338ca) !important;
    color:#ffffff !important;
    box-shadow:0 18px 34px rgba(79,70,229,.24) !important;
  }

  .cv-glassBtn{
    background:#ffffff !important;
    color:#090d1a !important;
    border:1px solid #dfe4ee !important;
    box-shadow:0 10px 24px rgba(15,23,42,.06) !important;
  }
}
/* /TM_WORK_CV_PC_CONTRAST_FINISH_V1 */


/* TM_WORK_CV_PC_CONTRAST_FINAL_BOTTOM_V2 */
@media (min-width:641px){
  .cv-page{
    background:
      radial-gradient(circle at 18% 0%, rgba(91,92,240,.12), transparent 30%),
      linear-gradient(180deg,#f2f5fb 0%,#e9eef7 44%,#ffffff 100%) !important;
  }

  .cv-hero,
  .cv-sidebar,
  .cv-editor,
  .cv-preview,
  .cv-templatePicker,
  .cv-templatePicker__panel,
  .cv-exportPanel,
  .cv-exportOptions,
  .cv-formGroupTitle,
  .cv-presetBar{
    border:1px solid #d5dce9 !important;
    background:#ffffff !important;
    color:#090d1a !important;
    box-shadow:0 30px 90px rgba(15,23,42,.14) !important;
    backdrop-filter:none !important;
  }

  .cv-hero{
    position:relative !important;
    overflow:hidden !important;
    background:
      linear-gradient(135deg,#ffffff 0%,#f8fafc 58%,#eef2ff 100%) !important;
  }

  .cv-hero::before{
    content:"" !important;
    position:absolute !important;
    left:24px !important;
    right:260px !important;
    top:86px !important;
    height:14px !important;
    border-radius:999px !important;
    background:linear-gradient(135deg,#5d54f2,#4338ca) !important;
    opacity:1 !important;
    pointer-events:none !important;
  }

  .cv-hero__eyebrow{
    position:relative !important;
    z-index:2 !important;
    display:inline-flex !important;
    align-items:center !important;
    min-height:24px !important;
    padding:0 10px !important;
    border-radius:999px !important;
    background:#090d1a !important;
    color:#ffffff !important;
  }

  .cv-hero h1{
    position:relative !important;
    z-index:2 !important;
    max-width:900px !important;
    margin-top:18px !important;
    color:#050817 !important;
  }

  .cv-hero p{
    position:relative !important;
    z-index:2 !important;
    color:#475569 !important;
    font-weight:700 !important;
  }

  .cv-hero__chips span{
    background:#eef2ff !important;
    color:#4f46e5 !important;
    border:1px solid #d8ddff !important;
    box-shadow:0 10px 24px rgba(79,70,229,.08) !important;
  }

  .cv-heroCard,
  .cv-miniPanel{
    background:#090d1a !important;
    color:#ffffff !important;
    border-color:#090d1a !important;
    box-shadow:0 28px 80px rgba(15,23,42,.28) !important;
  }

  .cv-sectionTitle{
    background:linear-gradient(135deg,#ffffff,#f8fafc) !important;
    border:1px solid #e0e6f1 !important;
    border-radius:26px !important;
    padding:14px !important;
    box-shadow:0 18px 44px rgba(15,23,42,.08) !important;
  }

  .cv-sectionTitle span,
  .cv-formGroupTitle span,
  .cv-primaryBtn,
  .cv-templateFilter.is-active,
  .cv-exportChoice.is-active{
    background:linear-gradient(135deg,#5d54f2,#4338ca) !important;
    color:#ffffff !important;
  }

  .cv-sectionTitle h2,
  .cv-sectionTitle h3,
  .cv-formGroupTitle strong,
  .cv-templatePicker__current strong,
  .cv-presetBar strong,
  .cv-preview__top strong{
    color:#050817 !important;
  }

  .cv-sectionTitle p,
  .cv-formGroupTitle p,
  .cv-templatePicker__current small,
  .cv-templatePicker__current em,
  .cv-presetBar p,
  .cv-field__hint,
  .cv-preview__top{
    color:#64748b !important;
    opacity:1 !important;
  }

  .cv-templatePicker__button,
  .cv-field input,
  .cv-field textarea,
  .cv-field select,
  .cv-presetSelect{
    border:1px solid #d9e1ee !important;
    background:#f8fafc !important;
    color:#090d1a !important;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.95) !important;
  }

  .cv-templatePicker__button{
    background:#ffffff !important;
    box-shadow:0 22px 60px rgba(15,23,42,.10) !important;
  }

  .cv-presetBar{
    background:linear-gradient(135deg,#ffffff,#f5f7ff) !important;
  }

  .cv-preview{
    background:#e4eaf3 !important;
    border-color:#cfd8e7 !important;
  }

  .cv-glassBtn,
  .cv-secondaryBtn,
  .cv-templateFilter,
  .cv-exportChoice{
    border:1px solid #d9e1ee !important;
    background:#ffffff !important;
    color:#090d1a !important;
    box-shadow:0 12px 28px rgba(15,23,42,.07) !important;
  }
}
/* /TM_WORK_CV_PC_CONTRAST_FINAL_BOTTOM_V2 */


/* TM_WORK_CV_MATCH_WORKPROFILE_THEME_V1 */
/* PC/tablet: sjednocení podbarvení s WorkProfileView.vue */
.cv-page{
  min-height:100vh !important;
  padding:28px !important;
  color:#090d1a !important;
  background:
    radial-gradient(circle at 18% 0%, rgba(91,92,240,.08), transparent 30%),
    linear-gradient(180deg,#fbfcff 0%,#f7f9fc 46%,#ffffff 100%) !important;
}

.cv-shell{
  width:min(1518px, calc(100% - 64px)) !important;
  max-width:none !important;
  margin:0 auto !important;
  display:grid !important;
  gap:18px !important;
}

.cv-hero,
.cv-sidebar,
.cv-editor,
.cv-preview,
.cv-templatePicker,
.cv-templatePicker__panel,
.cv-exportPanel,
.cv-exportOptions,
.cv-formGroupTitle,
.cv-presetBar{
  border:1px solid #e6eaf2 !important;
  background:#ffffff !important;
  color:#090d1a !important;
  box-shadow:0 24px 70px rgba(15,23,42,.08) !important;
  backdrop-filter:none !important;
}

.cv-hero{
  border-radius:34px !important;
  padding:26px !important;
  overflow:hidden !important;
}

.cv-hero::before{
  content:none !important;
  display:none !important;
}

.cv-hero__content{
  grid-template-columns:minmax(0,1fr) 280px !important;
  gap:24px !important;
  align-items:end !important;
}

.cv-hero__eyebrow{
  display:inline-flex !important;
  align-items:center !important;
  min-height:24px !important;
  padding:0 10px !important;
  border-radius:999px !important;
  background:linear-gradient(135deg,#5d54f2,#4338ca) !important;
  color:#ffffff !important;
  font-weight:950 !important;
  letter-spacing:.14em !important;
}

.cv-hero h1{
  max-width:920px !important;
  margin:10px 0 14px !important;
  color:#090d1a !important;
  font-size:clamp(38px,5vw,70px) !important;
  line-height:.96 !important;
  letter-spacing:-.06em !important;
}

.cv-hero p{
  max-width:760px !important;
  color:#667085 !important;
  font-size:19px !important;
  line-height:1.62 !important;
  font-weight:650 !important;
}

.cv-hero__chips span{
  background:#f3f6fb !important;
  color:#334155 !important;
  border:1px solid #dfe4ee !important;
  box-shadow:none !important;
}

.cv-heroCard,
.cv-miniPanel{
  background:#090d1a !important;
  color:#ffffff !important;
  border:1px solid rgba(15,23,42,.08) !important;
  box-shadow:0 24px 58px rgba(15,23,42,.16) !important;
}

.cv-heroCard small,
.cv-miniPanel p{
  color:rgba(255,255,255,.72) !important;
}

.cv-layout{
  display:grid !important;
  grid-template-columns:320px minmax(0,1fr) 440px !important;
  gap:18px !important;
  align-items:start !important;
  background:transparent !important;
  border:0 !important;
  box-shadow:none !important;
}

.cv-sidebar,
.cv-editor,
.cv-preview{
  border-radius:28px !important;
  padding:18px !important;
}

.cv-sectionTitle{
  background:transparent !important;
  border:0 !important;
  box-shadow:none !important;
  padding:0 !important;
}

.cv-sectionTitle span,
.cv-formGroupTitle span,
.cv-mobileStep.is-active,
.cv-primaryBtn{
  background:linear-gradient(135deg,#6254ff,#4f46e5) !important;
  color:#ffffff !important;
  border-color:rgba(165,180,252,.42) !important;
  box-shadow:0 16px 36px rgba(79,70,229,.28) !important;
}

.cv-sectionTitle h2,
.cv-sectionTitle h3,
.cv-formGroupTitle strong,
.cv-templatePicker__current strong,
.cv-presetBar strong,
.cv-preview__top strong,
.cv-exportPanel h2,
.cv-exportOptions strong,
.cv-field span{
  color:#090d1a !important;
}

.cv-sectionTitle p,
.cv-formGroupTitle p,
.cv-templatePicker__current small,
.cv-templatePicker__current em,
.cv-presetBar p,
.cv-field__hint,
.cv-preview__top,
.cv-exportPanel p,
.cv-exportPanel small,
.cv-exportChoice small{
  color:#64748b !important;
  opacity:1 !important;
}

.cv-templatePicker__button,
.cv-field input,
.cv-field textarea,
.cv-field select,
.cv-presetSelect,
.cv-glassBtn,
.cv-secondaryBtn,
.cv-templateFilter,
.cv-exportChoice{
  border:1px solid #dfe4ee !important;
  background:#ffffff !important;
  color:#090d1a !important;
  box-shadow:0 10px 24px rgba(15,23,42,.04) !important;
}

.cv-field input,
.cv-field textarea,
.cv-field select,
.cv-presetSelect{
  background:#f8fafc !important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.9) !important;
}

.cv-field input:focus,
.cv-field textarea:focus,
.cv-field select:focus,
.cv-presetSelect:focus{
  background:#ffffff !important;
  border-color:rgba(99,102,241,.38) !important;
  box-shadow:0 0 0 4px rgba(99,102,241,.10) !important;
}

.cv-presetBar{
  grid-template-columns:minmax(0,1fr) minmax(360px,.9fr) !important;
  gap:14px !important;
}

.cv-presetBar > div:first-child{
  border-radius:22px !important;
  padding:16px !important;
  background:#f8fafc !important;
  border:1px solid #e6eaf2 !important;
}

.cv-preview{
  position:sticky !important;
  top:18px !important;
  max-height:calc(100vh - 36px) !important;
  overflow:auto !important;
  -webkit-overflow-scrolling:touch !important;
  background:#eef2f7 !important;
}

.cv-preview .cv-paper{
  transform-origin:top center !important;
}

/* Mobile zůstává workflow: jen sjednotit barvy, ne rozbít šířky */
@media (max-width:1180px){
  .cv-shell{
    width:min(100%, calc(100% - 18px)) !important;
  }

  .cv-layout{
    grid-template-columns:1fr !important;
  }

  .cv-sidebar,
  .cv-editor,
  .cv-preview{
    position:relative !important;
    top:auto !important;
    max-height:none !important;
    width:100% !important;
    max-width:100% !important;
  }
}

@media (max-width:640px){
  .cv-page{
    padding:10px !important;
    overflow-x:hidden !important;
  }

  .cv-shell{
    width:100% !important;
    gap:12px !important;
  }

  .cv-hero{
    padding:18px !important;
    border-radius:26px !important;
  }

  .cv-hero__content{
    grid-template-columns:1fr !important;
  }

  .cv-hero h1{
    font-size:clamp(30px,10vw,44px) !important;
    line-height:1 !important;
  }

  .cv-mobileStepper{
    border:1px solid #e6eaf2 !important;
    background:rgba(255,255,255,.96) !important;
    box-shadow:0 16px 44px rgba(15,23,42,.10) !important;
  }

  .cv-mobileStep{
    border:1px solid #dfe4ee !important;
    background:#ffffff !important;
    color:#090d1a !important;
  }

  .cv-preview{
    background:#eef2f7 !important;
  }
}
/* /TM_WORK_CV_MATCH_WORKPROFILE_THEME_V1 */

</style>
</head>
<body class="${cvExportBodyClass()}">${paper.outerHTML}</body>
</html>`;
}

function downloadCvHtml() {
  if (!requireAuthForCvAction("download-work-cv-html")) return;
  try {
    downloadBlobFile(
      buildCvStandaloneHtml(),
      cvExportFileName("html"),
      "text/html;charset=utf-8",
    );
  } catch (e) {
    alert(String(e?.message || "HTML se nepodařilo stáhnout."));
  }
}

// TM_WORK_CV_REAL_PDF_EXPORT_V1
async function downloadCvPdf() {
  if (!requireAuthForCvAction("download-work-cv-pdf")) return;
  cvExportPanelOpen.value = false;

  const paper = document.querySelector(".cv-paper");
  if (!paper) {
    alert("CV náhled nebyl nalezen.");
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

  const isLetter = cvExportFormat.value === "letter";
  const pageWidthMm = isLetter ? 216 : 210;
  const pageHeightMm = isLetter ? 279 : 297;
  const format = isLetter ? [216, 279] : "a4";

  const host = document.createElement("div");
  const clone = paper.cloneNode(true);
  clone.classList.add("tm-cv-pdf-export-source");

  const pdfStyle = document.createElement("style");
  pdfStyle.setAttribute("data-tm", "TM_WORK_CV_PDF_RELIABLE_RENDER_V6");
  pdfStyle.textContent = [
    ".tm-cv-pdf-export-source,.tm-cv-pdf-export-source *{box-sizing:border-box!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important}",
    ".tm-cv-pdf-export-source{width:" +
      pageWidthMm +
      "mm!important;min-width:" +
      pageWidthMm +
      "mm!important;max-width:" +
      pageWidthMm +
      "mm!important;margin:0!important;padding:0!important;border-radius:0!important;box-shadow:none!important;overflow:hidden!important;background:#fff!important;color:#111827!important}",
    ".tm-cv-pdf-export-source .cv-paper__grid{min-height:calc(" +
      pageHeightMm +
      "mm - 10px)!important}",
    ".tm-cv-pdf-export-source .cv-paper__side{padding:24px 18px!important}",
    ".tm-cv-pdf-export-source .cv-paper__main{padding:32px 32px 28px!important}",
    ".tm-cv-pdf-export-source .cv-photo{width:96px!important;height:96px!important;min-width:96px!important;max-width:96px!important;min-height:96px!important;max-height:96px!important}",
    ".tm-cv-pdf-export-source .cv-paper h2{font-size:25px!important;line-height:1.05!important;margin-bottom:4px!important}",
    ".tm-cv-pdf-export-source .cv-paper h3{font-size:12px!important;margin-bottom:9px!important}",
    ".tm-cv-pdf-export-source .cv-paper p{font-size:11px!important;line-height:1.42!important}",
    ".tm-cv-pdf-export-source .cv-paper section{padding-top:12px!important;margin-top:13px!important}",
    ".tm-cv-pdf-export-source .cv-paper__block{margin-bottom:14px!important}",
    ".tm-cv-pdf-export-source img{max-width:none!important}",
    "/* TM_WORK_CV_PDF_PREMIUM_EXPORT_FIX_V1 */",
    ".tm-cv-pdf-export-source.cv-premiumRef{width:" +
      pageWidthMm +
      "mm!important;min-width:" +
      pageWidthMm +
      "mm!important;max-width:" +
      pageWidthMm +
      "mm!important;height:" +
      pageHeightMm +
      "mm!important;min-height:" +
      pageHeightMm +
      "mm!important;max-height:296mm!important;height:296mm!important;min-height:296mm!important;overflow:hidden!important;border-radius:0!important;box-shadow:none!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__top{height:18mm!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__hero{height:50mm!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__body{min-height:calc(" +
      pageHeightMm +
      "mm - 79mm)!important;max-height:none!important;height:auto!important;overflow:visible!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__left{padding:6mm 7mm 6mm!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__main{padding:6mm 9mm 6mm!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__left section{margin-top:4.2mm!important;padding-top:3mm!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__main section{margin-top:3.2mm!important;padding-top:2.6mm!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__main p,.tm-cv-pdf-export-source .cv-premiumRef__main .cv-multiline{font-size:8.75px!important;line-height:1.36!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__left p,.tm-cv-pdf-export-source .cv-premiumRef__left .cv-multiline{font-size:8.35px!important;line-height:1.32!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__main strong{font-size:13.4px!important;margin-bottom:2.2mm!important;padding-bottom:1.2mm!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef__left strong{font-size:11.8px!important;margin-bottom:2.2mm!important;padding-bottom:1.2mm!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef .cv-photo{width:45mm!important;height:45mm!important;background:#0b1220!important;background-image:none!important;overflow:hidden!important;display:flex!important;align-items:center!important;justify-content:center!important}",
    ".tm-cv-pdf-export-source .cv-premiumRef .cv-photo img{display:block!important;position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;object-fit:fill!important;object-position:center center!important;transform:none!important;border-radius:1mm!important;opacity:1!important;visibility:visible!important;background:#0b1220!important}",
    "/* /TM_WORK_CV_PDF_PREMIUM_EXPORT_FIX_V1 */",
  ].join("\n");


  /* TM_WORK_CV_PDF_CANVAS_PHOTO_CROP_V7C */
  async function buildCvPdfCroppedPhotoDataUrl(src) {
    return await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const size = 1200;
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          if (!ctx) return resolve(src);

          const zoom = Math.max(1, Math.min(3, Number(form.photoZoom) || 1));
          const x = Math.max(-160, Math.min(160, Number(form.photoX) || 0));
          const y = Math.max(-160, Math.min(160, Number(form.photoY) || 0));
          const iw = Math.max(1, Number(img.naturalWidth || img.width || 1));
          const ih = Math.max(1, Number(img.naturalHeight || img.height || 1));
          const scale = Math.max(size / iw, size / ih) * zoom;
          const dw = iw * scale;
          const dh = ih * scale;

          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.fillStyle = "#0b1220";
          ctx.fillRect(0, 0, size, size);
          ctx.drawImage(
            img,
            (size - dw) / 2 + x * 4,
            (size - dh) / 2 + y * 4,
            dw,
            dh,
          );

          resolve(canvas.toDataURL("image/jpeg", 0.96));
        } catch (_) {
          resolve(src);
        }
      };
      img.onerror = () => resolve(src);
      img.src = src;
    });
  }
  /* /TM_WORK_CV_PDF_CANVAS_PHOTO_CROP_V7C */

  const clonedPhoto = clone.querySelector(".cv-photo");
  const clonedPhotoImg = clonedPhoto?.querySelector?.("img");
  /* TM_WORK_CV_PDF_PHOTO_DATAURL_FIX_V1 */
  const pdfPhotoSrc =
    String(form?.photoDataUrl || "").trim() ||
    String(clonedPhotoImg?.getAttribute?.("src") || "").trim() ||
    String(clonedPhotoImg?.src || "").trim();

  if (clonedPhoto && pdfPhotoSrc) {
    const croppedPhotoSrc = await buildCvPdfCroppedPhotoDataUrl(pdfPhotoSrc);

    clonedPhoto.style.backgroundImage = "none";
    clonedPhoto.style.display = "block";
    clonedPhoto.style.overflow = "hidden";
    clonedPhoto.classList.add("is-pdf-img-photo");

    if (clonedPhotoImg) {
      clonedPhotoImg.setAttribute("src", croppedPhotoSrc);
      clonedPhotoImg.style.display = "block";
      clonedPhotoImg.style.position = "absolute";
      clonedPhotoImg.style.left = "0";
      clonedPhotoImg.style.top = "0";
      clonedPhotoImg.style.width = "100%";
      clonedPhotoImg.style.height = "100%";
      clonedPhotoImg.style.maxWidth = "none";
      clonedPhotoImg.style.maxHeight = "none";
      clonedPhotoImg.style.objectFit = "fill";
      clonedPhotoImg.style.objectPosition = "center center";
      clonedPhotoImg.style.transform = "none";
      clonedPhotoImg.setAttribute("data-tm", "TM_WORK_CV_PDF_CANVAS_PHOTO_CROP_V7C");
      clonedPhotoImg.style.opacity = "1";
      clonedPhotoImg.style.visibility = "visible";
    }
  }
  /* /TM_WORK_CV_PDF_PHOTO_DATAURL_FIX_V1 */

  host.setAttribute("data-tm", "TM_WORK_CV_PDF_RELIABLE_HOST_V6");
  host.style.position = "absolute";
  host.style.left = "0";
  host.style.top = "0";
  host.style.width = pageWidthMm + "mm";
  host.style.background = "#ffffff";
  host.style.opacity = "1";
  host.style.pointerEvents = "none";
  host.style.zIndex = "2147483647";

  host.appendChild(pdfStyle);
  host.appendChild(clone);
  document.body.appendChild(host);

  await Promise.all(
    Array.from(clone.querySelectorAll("img")).map((img) => {
      if (img.complete) return Promise.resolve();
      return new Promise((resolve) => {
        img.onload = resolve;
        img.onerror = resolve;
      });
    }),
  );
  await new Promise((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(resolve)),
  );

  try {
    await html2pdfFactory()
      .set({
        margin: 0,
        filename: cvExportFileName("pdf"),
        pagebreak: { mode: ["legacy"], before: [], after: [], avoid: [] },
        image: { type: "png", quality: 1 },
        /* TM_WORK_CV_PDF_BLANK_PAGE_GUARD_V2 */
        html2canvas: {
          scale: 3,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          logging: false,
          windowWidth: Math.round((pageWidthMm / 25.4) * 96),
          windowHeight: Math.round((pageHeightMm / 25.4) * 96),
        },
        jsPDF: {
          unit: "mm",
          format,
          orientation: "portrait",
          compress: true,
        },
        pagebreak: { mode: ["css", "legacy"] },
      })
      .from(clone)
      .save();
  } catch (e) {
    alert(String(e?.message || "PDF se nepodařilo vytvořit."));
  } finally {
    host.remove();
  }
}
// /TM_WORK_CV_REAL_PDF_EXPORT_V1

function printCvNow() {
  if (!requireAuthForCvAction("print-work-cv")) return;
  cvExportPanelOpen.value = false;

  let html = "";
  try {
    html = buildCvStandaloneHtml();
  } catch (e) {
    alert(String(e?.message || "Tisk životopisu se nepodařilo připravit."));
    return;
  }

  const win = window.open("", "_blank", "width=980,height=1200");
  if (!win) {
    alert(
      "Prohlížeč zablokoval tiskové okno. Povol prosím vyskakovací okna pro Trezzo.",
    );
    return;
  }

  try {
    win.document.open("text/html", "replace");
    win.document.write(html);
    win.document.close();

    const runPrint = () => {
      try {
        win.focus();
        win.print();
      } catch (_) {}
    };

    setTimeout(runPrint, 900);
  } catch (e) {
    alert(String(e?.message || "Tiskové okno se nepodařilo otevřít."));
  }
}

async function saveCvDraft() {
  if (!requireAuthForCvAction("save-work-cv-draft")) return;
  // TM_WORK_CV_SAVE_PERSONAL_FOLDER_V1
  const title = String(form.fullName || form.role || "Nový životopis").trim();

  const payload = {
    type: "cv",
    title: title ? `Životopis – ${title}` : "Životopis",
    format: "json",
    templateId: String(selectedTemplate.value || "budapest"),
    description: String(form.summary || "").trim(),
    content: {
      template: String(selectedTemplate.value || "budapest"),
      fullName: String(form.fullName || "").trim(),
      role: String(form.role || "").trim(),
      email: String(form.email || "").trim(),
      phone: String(form.phone || "").trim(),
      location: String(form.location || "").trim(),
      website: String(form.website || "").trim(),
      birthDate: String(form.birthDate || "").trim(),
      drivingLicense: String(form.drivingLicense || "").trim(),
      address: String(form.address || "").trim(),
      postalCode: String(form.postalCode || "").trim(),
      nationality: String(form.nationality || "").trim(),
      availability: String(form.availability || "").trim(),
      contractType: String(form.contractType || "").trim(),
      salaryExpectation: String(form.salaryExpectation || "").trim(),
      summary: String(form.summary || "").trim(),
      skills: String(form.skills || "").trim(),
      experience: String(form.experience || "").trim(),
      education: String(form.education || "").trim(),
      languages: String(form.languages || "").trim(),
      references: String(form.references || "").trim(),
      interests: String(form.interests || "").trim(),
      hardSkills: String(form.hardSkills || "").trim(),
      softSkills: String(form.softSkills || "").trim(),
      certifications: String(form.certifications || "").trim(),
      projects: String(form.projects || "").trim(),
      achievements: String(form.achievements || "").trim(),
      photoDataUrl: String(form.photoDataUrl || ""),
      photoZoom: Number(form.photoZoom || 1),
      photoX: Number(form.photoX || 0),
      photoY: Number(form.photoY || 0),
    },
  };

  try {
    const res = await fetch("/api/work/personal-documents", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok || data?.ok === false) {
      throw new Error(
        data?.error?.message || data?.message || `HTTP ${res.status}`,
      );
    }

    try {
      localStorage.setItem(
        "trezzo_cv",
        JSON.stringify({ template: selectedTemplate.value, form: { ...form } }),
      );
    } catch (_) {}

    alert("CV uloženo do osobní složky ✅");
  } catch (e) {
    console.error("CV save error", e);
    alert(String(e?.message || "CV se nepodařilo uložit."));
  }
}

function goToSocialHome() {
  router.push("/prace").catch(() => {});
}

/* TM_WORK_CV_PUBLIC_ACTION_GUARD_V2 */
function hasAuthHint() {
  try {
    const appUser =
      window.__TREZZO_APP__?.currentUser ||
      window.__TREZZO_APP__?.auth?.currentUser ||
      null;
    if (appUser && typeof appUser === "object") return true;

    return !!(
      localStorage.getItem("trezzo_token") ||
      localStorage.getItem("tm_token") ||
      localStorage.getItem("trezzo_user") ||
      localStorage.getItem("tm_user")
    );
  } catch (_) {
    return false;
  }
}

function currentCvReturnPath() {
  try {
    return (
      String(window.location.pathname || "/prace/cv") +
      String(window.location.search || "")
    );
  } catch (_) {
    return "/prace/cv";
  }
}

function goLoginForCvAction(action = "work-cv-action") {
  router
    .push({
      path: "/login",
      query: {
        redirect: currentCvReturnPath(),
        action,
        from: "work-cv",
      },
    })
    .catch(() => {});
}

function requireAuthForCvAction(action = "work-cv-action") {
  if (hasAuthHint()) return true;
  goLoginForCvAction(action);
  return false;
}
/* /TM_WORK_CV_PUBLIC_ACTION_GUARD_V2 */
</script>

<style scoped>
.cv-page {
  min-height: 100%;
  padding: 28px;
  color: #111827;
  background:
    radial-gradient(
      circle at 18% 0%,
      rgba(255, 255, 255, 0.95),
      transparent 26%
    ),
    radial-gradient(
      circle at 84% 8%,
      rgba(208, 228, 255, 0.9),
      transparent 28%
    ),
    linear-gradient(180deg, #f7f8fb 0%, #eef1f6 100%);
}

.cv-shell {
  max-width: 1480px;
  margin: 0 auto;
  display: grid;
  gap: 22px;
}

.cv-hero,
.cv-sidebar,
.cv-editor,
.cv-preview {
  border: 1px solid rgba(255, 255, 255, 0.78);
  background: rgba(255, 255, 255, 0.72);
  box-shadow: 0 24px 70px rgba(15, 23, 42, 0.1);
  backdrop-filter: blur(28px);
}

.cv-hero {
  border-radius: 34px;
  padding: 26px;
}

.cv-hero__nav {
  display: flex;
  gap: 10px;
  margin-bottom: 28px;
}

.cv-glassBtn,
.cv-primaryBtn {
  appearance: none;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.68);
  color: #111827;
  min-height: 42px;
  padding: 0 16px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.06);
}

.cv-primaryBtn {
  color: #fff;
  background: linear-gradient(135deg, #111827, #374151);
}

.cv-hero__content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: 24px;
  align-items: end;
}

.cv-hero__eyebrow {
  color: #6b7280;
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.cv-hero h1 {
  max-width: 920px;
  margin: 10px 0 14px;
  font-size: clamp(38px, 5vw, 70px);
  line-height: 0.96;
  letter-spacing: -0.06em;
}

.cv-hero p {
  max-width: 760px;
  margin: 0;
  color: #667085;
  font-size: 19px;
  line-height: 1.62;
}

.cv-hero__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.cv-hero__chips span {
  border-radius: 999px;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.72);
  color: #344054;
  font-weight: 800;
}

.cv-heroCard {
  border-radius: 28px;
  padding: 22px;
  background: #111827;
  color: #fff;
  display: grid;
  gap: 8px;
}

.cv-heroCard small {
  color: rgba(255, 255, 255, 0.68);
}

.cv-heroCard__dot {
  width: 42px;
  height: 42px;
  border-radius: 16px;
  background: linear-gradient(135deg, #dbeafe, #ffffff);
}

.cv-layout {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr) 420px;
  gap: 22px;
  align-items: start;
}

.cv-sidebar,
.cv-editor,
.cv-preview {
  border-radius: 32px;
  padding: 24px;
}

.cv-sectionTitle {
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.cv-sectionTitle--split {
  justify-content: space-between;
  align-items: center;
}

.cv-sectionTitle__left {
  display: flex;
  gap: 12px;
}

.cv-sectionTitle span {
  width: 34px;
  height: 34px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: #111827;
  color: #fff;
  font-size: 13px;
  font-weight: 900;
}

.cv-sectionTitle h2 {
  margin: 0 0 5px;
  font-size: 22px;
  letter-spacing: -0.03em;
}

.cv-sectionTitle p {
  margin: 0;
  color: #667085;
}

.cv-templateList {
  display: grid;
  gap: 12px;
  margin-top: 22px;
}

.cv-templateCard {
  width: 100%;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 24px;
  padding: 14px;
  display: flex;
  gap: 13px;
  align-items: center;
  text-align: left;
  background: rgba(255, 255, 255, 0.6);
  color: #111827;
  cursor: pointer;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease,
    background 160ms ease;
}

.cv-templateCard:hover,
.cv-templateCard.is-active {
  transform: translateY(-1px);
  background: #ffffff;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.1);
}

.cv-templateCard__preview {
  width: 42px;
  height: 54px;
  border-radius: 12px;
  background: linear-gradient(180deg, #111827 0 26%, #f9fafb 26%);
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08);
  flex: 0 0 auto;
}

.cv-templateCard__preview.is-premium {
  background: linear-gradient(180deg, #6d28d9 0 26%, #faf5ff 26%);
}

.cv-templateCard__preview.is-minimal {
  background: linear-gradient(180deg, #e5e7eb 0 26%, #ffffff 26%);
}

.cv-templateCard strong,
.cv-templateCard small {
  display: block;
}

.cv-templateCard small {
  margin-top: 4px;
  color: #667085;
}

.cv-miniPanel {
  margin-top: 18px;
  border-radius: 24px;
  padding: 18px;
  background: #111827;
  color: #fff;
}

.cv-miniPanel p {
  color: rgba(255, 255, 255, 0.68);
}

.cv-field__hint {
  display: block;
  margin-top: 8px;
  color: #667085;
  font-size: 13px;
}

.cv-actionRow {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.cv-formGrid {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.cv-field {
  display: grid;
  gap: 8px;
}

.cv-field--wide {
  grid-column: 1 / -1;
}

.cv-field span {
  color: #475467;
  font-size: 13px;
  font-weight: 850;
}

.cv-field input,
.cv-field textarea {
  width: 100%;
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.76);
  color: #111827;
  padding: 15px 16px;
  outline: none;
  font-size: 15px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
}

.cv-field input:focus,
.cv-field textarea:focus {
  border-color: rgba(17, 24, 39, 0.26);
  background: #fff;
}

.cv-preview {
  position: sticky;
  top: 18px;
}

.cv-preview__top {
  display: flex;
  justify-content: space-between;
  color: #667085;
  font-size: 13px;
  font-weight: 850;
  margin-bottom: 14px;
}

.cv-preview__top strong {
  color: #111827;
}

.cv-paper {
  min-height: 610px;
  border-radius: 30px;
  background: #ffffff;
  color: #101828;
  padding: 30px;
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.12);
}

.cv-paper--premium {
  background: linear-gradient(180deg, #ffffff, #f7f2ff);
}

.cv-paper--minimal {
  background: #fff;
  box-shadow: none;
  border: 1px solid #eaecf0;
}

.cv-paper__head {
  display: flex;
  align-items: center;
  gap: 18px;
}

.cv-photo {
  width: 96px;
  height: 96px;
  border-radius: 34px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #eef2ff, #f8fafc);
  color: #667085;
  font-weight: 900;
  flex: 0 0 auto;
}

.cv-paper h2 {
  margin: 0;
  font-size: 30px;
  letter-spacing: -0.04em;
}

.cv-paper h3 {
  margin: 7px 0 0;
  color: #475467;
  font-size: 16px;
}

.cv-contact {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 22px 0;
}

.cv-contact span {
  border-radius: 999px;
  padding: 8px 11px;
  background: #f2f4f7;
  color: #475467;
  font-size: 13px;
  font-weight: 750;
}

.cv-paper section {
  border-top: 1px solid #eaecf0;
  padding-top: 18px;
  margin-top: 18px;
}

.cv-paper section strong {
  display: block;
  margin-bottom: 9px;
  color: #101828;
}

.cv-paper section p {
  margin: 0;
  color: #475467;
  line-height: 1.62;
}

@media (max-width: 1180px) {
  .cv-hero__content,
  .cv-layout {
    grid-template-columns: 1fr;
  }

  .cv-preview {
    position: static;
  }
}

@media (max-width: 640px) {
  .cv-page {
    padding: 14px;
  }

  .cv-hero,
  .cv-sidebar,
  .cv-editor,
  .cv-preview {
    border-radius: 26px;
    padding: 18px;
  }

  .cv-formGrid {
    grid-template-columns: 1fr;
  }

  .cv-sectionTitle--split {
    align-items: flex-start;
    flex-direction: column;
  }

  .cv-paper__head {
    align-items: flex-start;
    flex-direction: column;
  }
}

/* TM_WORK_CV_TEMPLATES_2026_V1 */
.cv-templateCard small,
.cv-templateCard em {
  display: block;
}

.cv-templateCard em {
  margin-top: 6px;
  color: #64748b;
  font-size: 11px;
  font-style: normal;
  font-weight: 700;
}

.cv-templateCard__preview {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #f8fafc, #e2e8f0);
}

.cv-templateCard__preview i,
.cv-templateCard__preview b {
  position: absolute;
  display: block;
  content: "";
}

.cv-templateCard__preview i {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  left: 9px;
  top: 9px;
  background: rgba(15, 23, 42, 0.24);
}

.cv-templateCard__preview b {
  left: 9px;
  right: 9px;
  bottom: 10px;
  height: 18px;
  border-radius: 8px;
  background: rgba(15, 23, 42, 0.12);
}

.cv-photo {
  overflow: hidden;
}

.cv-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* preview chips */
.cv-templateCard__preview.is-apple-clean {
  background: linear-gradient(135deg, #ffffff, #dbeafe);
}

.cv-templateCard__preview.is-corporate-premium {
  background: linear-gradient(135deg, #111827, #94a3b8);
}

.cv-templateCard__preview.is-creative-gradient {
  background: linear-gradient(135deg, #ec4899, #8b5cf6 55%, #06b6d4);
}

.cv-templateCard__preview.is-developer-dark {
  background: linear-gradient(135deg, #020617, #1e293b);
}

.cv-templateCard__preview.is-minimal-elegant {
  background: linear-gradient(135deg, #fafafa, #e5e7eb);
}

.cv-templateCard__preview.is-sales-pro {
  background: linear-gradient(135deg, #fb923c, #ef4444);
}

.cv-templateCard__preview.is-student-start {
  background: linear-gradient(135deg, #22c55e, #38bdf8);
}

.cv-templateCard__preview.is-manager-executive {
  background: linear-gradient(135deg, #0f172a, #b45309);
}

.cv-templateCard__preview.is-freelance-portfolio {
  background: linear-gradient(135deg, #7c3aed, #2563eb);
}

.cv-templateCard__preview.is-european-classic {
  background: linear-gradient(135deg, #f8fafc, #1d4ed8);
}

/* CV paper themes */
.cv-paper--apple-clean {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
}

.cv-paper--corporate-premium {
  background: linear-gradient(180deg, #f8fafc, #e5e7eb);
  border-top: 8px solid #111827;
}

.cv-paper--creative-gradient {
  background:
    linear-gradient(90deg, rgba(236, 72, 153, 0.12), rgba(99, 102, 241, 0.08)),
    #ffffff;
  border-top: 8px solid #8b5cf6;
}

.cv-paper--developer-dark {
  background: linear-gradient(180deg, #020617, #0f172a);
  color: #e5e7eb;
}

.cv-paper--developer-dark h2,
.cv-paper--developer-dark h3,
.cv-paper--developer-dark strong {
  color: #ffffff;
}

.cv-paper--developer-dark p,
.cv-paper--developer-dark span {
  color: #cbd5e1;
}

.cv-paper--minimal-elegant {
  background: #ffffff;
  border: 1px solid #e5e7eb;
}

.cv-paper--sales-pro {
  background: linear-gradient(180deg, #fff7ed, #ffffff);
  border-top: 8px solid #f97316;
}

.cv-paper--student-start {
  background: linear-gradient(180deg, #f0fdf4, #ffffff);
  border-top: 8px solid #22c55e;
}

.cv-paper--manager-executive {
  background: linear-gradient(180deg, #fffbeb, #ffffff);
  border-top: 8px solid #92400e;
}

.cv-paper--freelance-portfolio {
  background:
    radial-gradient(
      circle at 100% 0%,
      rgba(124, 58, 237, 0.14),
      transparent 34%
    ),
    #ffffff;
  border-top: 8px solid #7c3aed;
}

.cv-paper--european-classic {
  background: #ffffff;
  border-left: 8px solid #1d4ed8;
}


/* TM_WORK_CV_REAL_TEMPLATES_FULL_V1 */
.cv-templateCard__preview.is-budapest {
  background: linear-gradient(90deg, #1f2937 0 34%, #f8fafc 34%);
}
.cv-templateCard__preview.is-chicago {
  background: linear-gradient(
    180deg,
    #ffffff 0 18%,
    #e5e7eb 18% 22%,
    #ffffff 22%
  );
}
.cv-templateCard__preview.is-rotterdam {
  background: linear-gradient(90deg, #e7d8c6 0 28%, #ffffff 28%);
}
.cv-templateCard__preview.is-riga {
  background: linear-gradient(180deg, #111827 0 28%, #ffffff 28%);
}
.cv-templateCard__preview.is-lima {
  background: linear-gradient(90deg, #0f172a 0 32%, #f8fafc 32%);
}
.cv-templateCard__preview.is-sydney {
  background: linear-gradient(180deg, #f8fafc, #ffffff);
}
.cv-templateCard__preview.is-prague {
  background: linear-gradient(135deg, #1d4ed8 0 26%, #ffffff 26%);
}
.cv-templateCard__preview.is-vienna {
  background: linear-gradient(90deg, #78350f 0 8%, #fff7ed 8%);
}
.cv-templateCard__preview.is-berlin {
  background: linear-gradient(135deg, #020617, #334155);
}
.cv-templateCard__preview.is-porto {
  background: linear-gradient(135deg, #7c3aed, #06b6d4);
}

.cv-paper {
  width: min(100%, 760px);
  min-height: 1060px;
  margin-inline: auto;
  padding: 0;
  overflow: hidden;
  border-radius: 18px;
  background: #ffffff;
  color: #111827;
}

.cv-paper__accent {
  height: 10px;
  background: #111827;
}

.cv-paper__grid {
  display: grid;
  grid-template-columns: 230px minmax(0, 1fr);
  min-height: 1050px;
}

.cv-paper__side {
  padding: 30px 22px;
  background: #1f2937;
  color: #f8fafc;
}

.cv-paper__main {
  padding: 34px 34px 40px;
  background: #ffffff;
}

.cv-paper__head {
  margin-bottom: 24px;
}

.cv-paper h2 {
  margin: 0;
  font-size: 38px;
  line-height: 1;
  letter-spacing: -0.05em;
  color: #111827;
}

.cv-paper h3 {
  margin: 10px 0 0;
  color: #475467;
  font-size: 17px;
  font-weight: 800;
}

.cv-paper section {
  border-top: 1px solid #e5e7eb;
  padding-top: 16px;
  margin-top: 18px;
}

.cv-paper section strong,
.cv-paper__block strong {
  display: block;
  margin-bottom: 9px;
  color: #111827;
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.cv-paper__side .cv-paper__block strong {
  color: #ffffff;
}

.cv-paper p {
  margin: 0;
  color: #475467;
  font-size: 13px;
  line-height: 1.58;
}

.cv-paper__side p {
  color: rgba(248, 250, 252, 0.82);
  word-break: break-word;
}

.cv-paper__block + .cv-paper__block {
  margin-top: 24px;
}

.cv-multiline {
  white-space: pre-line;
}

.cv-photo {
  width: 116px;
  height: 116px;
  border-radius: 999px;
  margin-bottom: 24px;
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.72);
}

.cv-paper--budapest .cv-paper__side {
  background: #2f343a;
}
.cv-paper--budapest .cv-paper__accent {
  background: #3b82f6;
}

.cv-paper--chicago .cv-paper__grid {
  grid-template-columns: 1fr;
}
.cv-paper--chicago .cv-paper__side {
  display: grid;
  grid-template-columns: 140px repeat(3, minmax(0, 1fr));
  gap: 18px;
  background: #f8fafc;
  color: #111827;
  border-bottom: 1px solid #e5e7eb;
}
.cv-paper--chicago .cv-paper__side p,
.cv-paper--chicago .cv-paper__side .cv-paper__block strong {
  color: #475467;
}
.cv-paper--chicago .cv-photo {
  margin: 0;
  color: #475467;
  background: #e5e7eb;
}

.cv-paper--rotterdam .cv-paper__side {
  background: #d8c3aa;
  color: #111827;
}
.cv-paper--rotterdam .cv-paper__side p,
.cv-paper--rotterdam .cv-paper__side .cv-paper__block strong {
  color: #3f3428;
}
.cv-paper--rotterdam .cv-paper__accent {
  background: #111827;
}

.cv-paper--riga .cv-paper__grid {
  grid-template-columns: 1fr;
}
.cv-paper--riga .cv-paper__side {
  display: grid;
  grid-template-columns: 130px repeat(3, minmax(0, 1fr));
  gap: 18px;
  background: #111827;
}
.cv-paper--riga .cv-photo {
  margin: 0;
}

.cv-paper--lima .cv-paper__side {
  background: #0f172a;
}
.cv-paper--lima .cv-paper__accent {
  background: #d4af37;
}

.cv-paper--sydney .cv-paper__grid {
  grid-template-columns: 190px minmax(0, 1fr);
}
.cv-paper--sydney .cv-paper__side {
  background: #f8fafc;
  color: #111827;
  border-right: 1px solid #e5e7eb;
}
.cv-paper--sydney .cv-paper__side p,
.cv-paper--sydney .cv-paper__side .cv-paper__block strong {
  color: #475467;
}
.cv-paper--sydney .cv-photo {
  color: #475467;
  background: #e5e7eb;
}

.cv-paper--prague .cv-paper__side {
  background: #1d4ed8;
}
.cv-paper--vienna .cv-paper__side {
  background: #78350f;
}
.cv-paper--vienna .cv-paper__accent {
  background: #f59e0b;
}
.cv-paper--it-pro {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border-top: 10px solid #020617;
}

.cv-paper--it-pro .cv-paper__side {
  background: #020617;
}

.cv-paper--it-pro .cv-paper__accent {
  background: linear-gradient(180deg, #38bdf8, #2563eb);
}

.cv-paper--it-pro .cv-paper__head h2 {
  color: #020617;
}

.cv-paper--it-pro .cv-paper__head h3 {
  color: #2563eb;
}

.cv-paper--it-pro .cv-paper__main section strong {
  color: #0f172a;
}

/* TM_WORK_CV_IT_PRO_PHOTO_FIT_V1 */
.cv-paper--it-pro .cv-photo {
  overflow: hidden;
  border: 4px solid rgba(56, 189, 248, 0.18);
  background: radial-gradient(circle at 50% 35%, #f8fafc, #dbeafe);
}

.cv-paper--it-pro .cv-photo img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center 28%;
  border-radius: inherit;
}

.cv-paper--berlin .cv-paper__side {
  background: #020617;
}
.cv-paper--berlin .cv-paper__accent {
  background: #38bdf8;
}
.cv-paper--porto .cv-paper__side {
  background: linear-gradient(180deg, #7c3aed, #2563eb);
}
.cv-paper--porto .cv-paper__accent {
  background: #06b6d4;
}

@media (max-width: 640px) {
  .cv-paper {
    width: 100%;
    min-height: auto;
  }

  .cv-paper__grid,
  .cv-paper--sydney .cv-paper__grid {
    grid-template-columns: 1fr;
  }

  .cv-paper--chicago .cv-paper__side,
  .cv-paper--riga .cv-paper__side {
    grid-template-columns: 1fr;
  }

  .cv-paper__main,
  .cv-paper__side {
    padding: 22px;
  }
}

/* TM_WORK_CV_PREVIEW_LAYOUT_FIX_V1 */
.cv-shell {
  max-width: 1720px;
}

.cv-layout {
  grid-template-columns: 280px minmax(520px, 0.9fr) minmax(760px, 1.35fr);
  align-items: start;
}

.cv-preview {
  overflow-x: auto;
}

.cv-paper {
  width: 760px;
  max-width: none;
  transform-origin: top center;
}

@media (max-width: 1560px) {
  .cv-layout {
    grid-template-columns: 280px minmax(0, 1fr);
  }

  .cv-preview {
    grid-column: 1 / -1;
    position: static;
  }
}

@media (max-width: 900px) {
  .cv-layout {
    grid-template-columns: 1fr;
  }

  .cv-paper {
    width: 100%;
    max-width: 760px;
  }
}

/* TM_WORK_CV_BUILDER_FULLPAGE_WORKFLOW_V2 */

/* Page = full workspace, not narrow card */
.cv-page {
  min-height: calc(100vh - 72px);
  padding: 28px clamp(18px, 3vw, 44px);
}

.cv-shell {
  width: 100%;
  max-width: 1880px;
}

/* Intro = compact top intro like CV wizard */
.cv-hero {
  padding: 22px 26px;
}

.cv-hero__content {
  grid-template-columns: minmax(0, 1fr) 240px;
  align-items: center;
}

.cv-hero h1 {
  max-width: 900px;
  font-size: clamp(34px, 3.2vw, 56px);
  line-height: 1;
}

.cv-hero p {
  max-width: 760px;
  font-size: 16px;
}

/* Main workflow: templates on top, editor left, live A4 right */
.cv-layout {
  display: grid;
  grid-template-columns: minmax(520px, 0.92fr) minmax(680px, 1.08fr);
  grid-template-areas:
    "templates templates"
    "editor preview";
  gap: 22px;
  align-items: start;
}

.cv-sidebar {
  grid-area: templates;
}

.cv-editor {
  grid-area: editor;
}

.cv-preview {
  grid-area: preview;
  position: sticky;
  top: 92px;
  min-height: calc(100vh - 120px);
  overflow: auto;
}

/* Template picker = horizontal gallery */
.cv-sidebar {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr) 220px;
  gap: 18px;
  align-items: start;
}

.cv-templateList {
  margin-top: 0;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(210px, 240px);
  overflow-x: auto;
  padding-bottom: 6px;
  scrollbar-width: thin;
}

.cv-templateCard {
  min-height: 92px;
}

.cv-miniPanel {
  margin-top: 0;
}

/* Editor = clean form column */
.cv-formGrid {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.cv-field--wide {
  grid-column: 1 / -1;
}

/* Preview = real A4 readable */
.cv-preview__top {
  margin-bottom: 12px;
}

.cv-paper {
  width: 760px;
  max-width: 100%;
  min-height: 1075px;
  margin-inline: auto;
}

.cv-paper__grid {
  min-height: 1065px;
}

.cv-paper__main {
  min-width: 0;
}

.cv-paper p,
.cv-paper .cv-multiline {
  overflow-wrap: anywhere;
}

/* Make preview readable on laptop widths */
@media (max-width: 1500px) {
  .cv-layout {
    grid-template-columns: minmax(500px, 1fr) minmax(560px, 0.95fr);
  }

  .cv-paper {
    width: 680px;
  }

  .cv-paper__grid {
    grid-template-columns: 205px minmax(0, 1fr);
  }

  .cv-paper h2 {
    font-size: 32px;
  }
}

/* Tablet = editor first, preview full width below */
@media (max-width: 1180px) {
  .cv-layout {
    grid-template-columns: 1fr;
    grid-template-areas:
      "templates"
      "editor"
      "preview";
  }

  .cv-sidebar {
    grid-template-columns: 1fr;
  }

  .cv-templateList {
    grid-auto-columns: minmax(190px, 230px);
  }

  .cv-preview {
    position: static;
    min-height: auto;
  }

  .cv-paper {
    width: min(100%, 760px);
  }
}

/* Phone = full mobile workflow */
@media (max-width: 640px) {
  .cv-page {
    padding: 12px;
  }

  .cv-hero__content {
    grid-template-columns: 1fr;
  }

  .cv-heroCard {
    display: none;
  }

  .cv-templateList {
    grid-auto-columns: 82%;
  }

  .cv-formGrid {
    grid-template-columns: 1fr;
  }

  .cv-paper {
    width: 100%;
    min-height: auto;
  }

  .cv-paper__grid,
  .cv-paper--sydney .cv-paper__grid {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .cv-paper--chicago .cv-paper__side,
  .cv-paper--riga .cv-paper__side {
    grid-template-columns: 1fr;
  }
}

/* Print keeps only CV */

/* TM_WORK_CV_MOBILE_WIZARD_V1 */
.cv-mobileStepper,
.cv-mobileFooter {
  display: none;
}

@media (max-width: 640px) {
  .cv-mobileStepper {
    position: sticky;
    top: 8px;
    z-index: 20;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
    padding: 8px;
    border-radius: 22px;
    background: rgba(15, 23, 42, 0.82);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(22px);
  }

  .cv-mobileStep {
    border: 0;
    border-radius: 16px;
    padding: 9px 6px;
    background: transparent;
    color: rgba(255, 255, 255, 0.68);
    font: inherit;
    display: grid;
    gap: 3px;
    place-items: center;
  }

  .cv-mobileStep span {
    font-size: 17px;
  }

  .cv-mobileStep b {
    font-size: 10px;
    line-height: 1;
  }

  .cv-mobileStep.is-active {
    background: #ffffff;
    color: #111827;
  }

  .cv-layout {
    display: block;
  }

  .cv-sidebar,
  .cv-editor,
  .cv-preview {
    display: none;
  }

  .cv-sidebar.is-mobile-active,
  .cv-editor.is-mobile-active,
  .cv-preview.is-mobile-active {
    display: block;
  }

  .cv-sidebar {
    grid-template-columns: 1fr;
  }

  .cv-templateList {
    grid-auto-flow: row;
    grid-auto-columns: unset;
    grid-template-columns: 1fr;
    overflow: visible;
  }

  .cv-templateCard {
    min-height: 104px;
  }

  .cv-paper {
    width: 760px;
    max-width: none;
  }

  .cv-preview {
    overflow-x: auto;
  }

  .cv-mobileFooter {
    position: sticky;
    bottom: 10px;
    z-index: 30;
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    gap: 10px;
    margin-top: 14px;
    padding: 10px;
    border-radius: 22px;
    background: rgba(15, 23, 42, 0.86);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(22px);
  }

  .cv-mobileFooter .cv-glassBtn,
  .cv-mobileFooter .cv-primaryBtn {
    width: 100%;
    justify-content: center;
  }
}
/* /TM_WORK_CV_MOBILE_WIZARD_V1 */

/* TM_WORK_CV_TEMPLATE_MINI_PREVIEWS_V1 */
/* TM_WORK_CV_TEMPLATE_REAL_MINIATURES_V3 */
.cv-templateMini {
  width: 74px;
  height: 96px;
  min-width: 74px;
  border-radius: 13px;
  padding: 4px;
  background: rgba(255, 255, 255, 0.9);
  overflow: hidden;
  position: relative;
  box-shadow:
    inset 0 0 0 1px rgba(15, 23, 42, 0.14),
    0 12px 26px rgba(0, 0, 0, 0.22);
}

.cv-templateMini__paper {
  position: relative;
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 9px;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgba(15, 23, 42, 0.08);
}

.cv-templateMini__accent {
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: #2563eb;
  z-index: 2;
}

.cv-templateMini__side,
.cv-templateMini__main {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 7px 4px;
}

.cv-templateMini__side {
  align-items: center;
  background: #111827;
  padding-inline: 3px;
}

.cv-templateMini__main {
  background:
    linear-gradient(
      180deg,
      transparent 0 16px,
      rgba(226, 232, 240, 0.55) 16px 17px,
      transparent 17px
    ),
    #f8fafc;
  padding-left: 6px;
  padding-right: 5px;
}

.cv-templateMini__photo,
.cv-templateMini__sideLine,
.cv-templateMini__name,
.cv-templateMini__role,
.cv-templateMini__section,
.cv-templateMini__line {
  display: block;
  border-radius: 999px;
}

.cv-templateMini__photo {
  width: 12px;
  height: 12px;
  background: #e5e7eb;
  margin-bottom: 3px;
}

.cv-templateMini__sideLine {
  width: 14px;
  height: 2px;
  background: rgba(255, 255, 255, 0.72);
}

.cv-templateMini__sideLine.is-short {
  width: 9px;
}

.cv-templateMini__name {
  width: 31px;
  height: 4px;
  background: #0f172a;
}

.cv-templateMini__role {
  width: 23px;
  height: 2px;
  background: #94a3b8;
  margin-bottom: 4px;
}

.cv-templateMini__section {
  width: 17px;
  height: 3px;
  background: #334155;
  margin-top: 3px;
}

.cv-templateMini__line {
  width: 100%;
  height: 2px;
  background: #cbd5e1;
  box-shadow:
    0 5px 0 rgba(203, 213, 225, 0.9),
    0 10px 0 rgba(203, 213, 225, 0.7);
}

.cv-templateMini__line.is-mid {
  width: 80%;
}

.cv-templateMini__line.is-short {
  width: 58%;
}

/* Budapest */
.cv-templateMini.is-budapest .cv-templateMini__accent {
  display: none;
}
.cv-templateMini.is-budapest .cv-templateMini__paper {
  grid-template-columns: 24px minmax(0, 1fr);
}
.cv-templateMini.is-budapest .cv-templateMini__side {
  background: #111827;
}

/* Chicago */
.cv-templateMini.is-chicago .cv-templateMini__paper {
  grid-template-columns: 1fr;
}
.cv-templateMini.is-chicago .cv-templateMini__side {
  height: 22px;
  flex-direction: row;
  align-items: center;
  background: #f1f5f9;
}
.cv-templateMini.is-chicago .cv-templateMini__photo {
  background: #cbd5e1;
}
.cv-templateMini.is-chicago .cv-templateMini__sideLine {
  background: #94a3b8;
}
.cv-templateMini.is-chicago .cv-templateMini__main {
  padding-top: 6px;
}

/* Rotterdam */
.cv-templateMini.is-rotterdam .cv-templateMini__side {
  background: #e7d8c6;
}
.cv-templateMini.is-rotterdam .cv-templateMini__photo,
.cv-templateMini.is-rotterdam .cv-templateMini__sideLine,
.cv-templateMini.is-rotterdam .cv-templateMini__accent {
  background: #8b6f55;
}

/* Riga */
.cv-templateMini.is-riga .cv-templateMini__paper {
  grid-template-columns: 1fr;
}
.cv-templateMini.is-riga .cv-templateMini__side {
  height: 25px;
  background: #111827;
}
.cv-templateMini.is-riga .cv-templateMini__main {
  padding-top: 7px;
}

/* Lima */
.cv-templateMini.is-lima .cv-templateMini__paper {
  grid-template-columns: 24px minmax(0, 1fr);
}
.cv-templateMini.is-lima .cv-templateMini__side {
  background: #0f172a;
}

/* Sydney */
.cv-templateMini.is-sydney .cv-templateMini__side {
  background: #f8fafc;
}
.cv-templateMini.is-sydney .cv-templateMini__photo,
.cv-templateMini.is-sydney .cv-templateMini__sideLine {
  background: #94a3b8;
}
.cv-templateMini.is-sydney .cv-templateMini__accent {
  background: #cbd5e1;
}

/* Praha */
.cv-templateMini.is-prague .cv-templateMini__accent {
  width: 11px;
  height: 11px;
  border-radius: 0 0 9px 0;
  background: #2563eb;
}
.cv-templateMini.is-prague .cv-templateMini__side {
  background: #f8fafc;
}
.cv-templateMini.is-prague .cv-templateMini__photo,
.cv-templateMini.is-prague .cv-templateMini__sideLine {
  background: #94a3b8;
}

/* Vídeň */
.cv-templateMini.is-vienna .cv-templateMini__accent {
  background: #b45309;
}
.cv-templateMini.is-vienna .cv-templateMini__side {
  background: #fff7ed;
}
.cv-templateMini.is-vienna .cv-templateMini__photo,
.cv-templateMini.is-vienna .cv-templateMini__sideLine {
  background: #b45309;
}

/* Berlín */
.cv-templateMini.is-berlin .cv-templateMini__paper,
.cv-templateMini.is-berlin .cv-templateMini__main,
.cv-templateMini.is-berlin .cv-templateMini__side {
  background: #020617;
}
.cv-templateMini.is-berlin .cv-templateMini__name,
.cv-templateMini.is-berlin .cv-templateMini__section {
  background: #f8fafc;
}
.cv-templateMini.is-berlin .cv-templateMini__role,
.cv-templateMini.is-berlin .cv-templateMini__line,
.cv-templateMini.is-berlin .cv-templateMini__sideLine,
.cv-templateMini.is-berlin .cv-templateMini__photo {
  background: rgba(226, 232, 240, 0.68);
}

/* IT Pro */
.cv-templateMini.is-it-pro .cv-templateMini__paper {
  grid-template-columns: 1fr;
  background: #ffffff;
}

.cv-templateMini.is-it-pro .cv-templateMini__accent {
  display: block;
  inset: 0 0 auto 0;
  width: 100%;
  height: 17px;
  background: linear-gradient(135deg, #020617, #2563eb);
}

.cv-templateMini.is-it-pro .cv-templateMini__side {
  height: 24px;
  flex-direction: row;
  align-items: center;
  background: transparent;
  padding-top: 6px;
}

.cv-templateMini.is-it-pro .cv-templateMini__photo {
  width: 9px;
  height: 9px;
  background: #38bdf8;
}

.cv-templateMini.is-it-pro .cv-templateMini__sideLine {
  background: rgba(226, 232, 240, 0.84);
}

.cv-templateMini.is-it-pro .cv-templateMini__main {
  background: #ffffff;
  padding-top: 7px;
}

.cv-templateMini.is-it-pro .cv-templateMini__name {
  width: 36px;
  background: #0f172a;
}

.cv-templateMini.is-it-pro .cv-templateMini__role {
  width: 31px;
  background: #2563eb;
}

.cv-templateMini.is-it-pro .cv-templateMini__section {
  background: #0f172a;
}

/* Porto */
.cv-templateMini.is-porto .cv-templateMini__paper {
  background: linear-gradient(135deg, #7c3aed, #06b6d4);
}
.cv-templateMini.is-porto .cv-templateMini__main,
.cv-templateMini.is-porto .cv-templateMini__side {
  background: transparent;
}
.cv-templateMini.is-porto .cv-templateMini__name,
.cv-templateMini.is-porto .cv-templateMini__role,
.cv-templateMini.is-porto .cv-templateMini__section,
.cv-templateMini.is-porto .cv-templateMini__line,
.cv-templateMini.is-porto .cv-templateMini__sideLine,
.cv-templateMini.is-porto .cv-templateMini__photo {
  background: rgba(255, 255, 255, 0.82);
}

@media (max-width: 640px) {
  .cv-templateMini {
    width: 74px;
    height: 96px;
    min-width: 74px;
  }
}
/* /TM_WORK_CV_TEMPLATE_MINI_PREVIEWS_V1 */

/* TM_WORK_CV_PHOTO_CONTROLS_V4 */
.cv-photo {
  position: relative;
  overflow: hidden;
  touch-action: none;
}

.cv-photo.is-draggable {
  cursor: grab;
}

.cv-photo.is-draggable:active {
  cursor: grabbing;
}

.cv-photo img {
  position: absolute;
  max-width: none;
  max-height: none;
  user-select: none;
  pointer-events: none;
  transition:
    width 0.15s ease,
    height 0.15s ease;
}

.cv-photoControls {
  margin-top: 10px;
  padding: 12px;
  border-radius: 16px;
  background: rgba(15, 23, 42, 0.4);
  display: grid;
  gap: 10px;
}

.cv-photoControls__hint {
  margin: 0;
  color: #9fb0d0;
  font-size: 12px;
  font-weight: 800;
}

.cv-photoControls button {
  border: 0;
  border-radius: 14px;
  min-height: 36px;
  font-weight: 900;
  cursor: pointer;
}
/* /TM_WORK_CV_PHOTO_CONTROLS_V4 */

/* TM_WORK_CV_CONTENT_PRESETS_STYLE_V1 */
.cv-presetBar {
  margin-top: 24px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(420px, 0.9fr);
  gap: 14px;
  align-items: end;
  padding: 18px;
  border: 1px solid rgba(96, 165, 250, 0.18);
  border-radius: 26px;
  background:
    radial-gradient(
      circle at 14% 0%,
      rgba(59, 130, 246, 0.22),
      transparent 34%
    ),
    linear-gradient(135deg, rgba(15, 23, 42, 0.82), rgba(2, 6, 23, 0.58));
  box-shadow: 0 18px 44px rgba(2, 6, 23, 0.24);
}

.cv-presetBar span {
  display: inline-flex;
  margin-bottom: 7px;
  padding: 5px 9px;
  border-radius: 999px;
  background: rgba(96, 165, 250, 0.14);
  color: #bfdbfe;
  font-size: 11px;
  font-weight: 950;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.cv-presetBar strong {
  display: block;
  color: #f8fafc;
  font-size: 18px;
  letter-spacing: -0.02em;
}

.cv-presetBar p {
  margin: 6px 0 0;
  max-width: 620px;
  color: #9fb0d0;
  font-size: 13px;
  line-height: 1.45;
}

.cv-presetBar__controls {
  display: grid;
  gap: 10px;
  min-width: 420px;
}

.cv-presetSelect {
  width: 100%;
  min-width: 420px;
  min-height: 44px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  border-radius: 999px;
  background: rgba(2, 6, 23, 0.62);
  color: #eef4ff;
  padding: 0 14px;
  font-size: 14px;
  font-weight: 850;
  outline: none;
}

@media (max-width: 900px) {
  .cv-presetBar {
    grid-template-columns: 1fr;
  }
}
/* /TM_WORK_CV_CONTENT_PRESETS_STYLE_V1 */

/* TM_WORK_CV_BIRTH_COMPACT_STYLE_V1 */
.cv-paper__side .cv-birthCompact {
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
  margin: 0 0 14px;
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(250, 204, 21, 0.18);
  border: 1px solid rgba(250, 204, 21, 0.42);
  color: #facc15;
  font-weight: 950;
  letter-spacing: 0.08em;
  font-size: 19px;
  line-height: 1;
  white-space: nowrap;
}

.cv-paper--sydney .cv-paper__side .cv-birthCompact,
.cv-paper--nordic-minimal .cv-paper__side .cv-birthCompact,
.cv-paper--legal-classic .cv-paper__side .cv-birthCompact,
.cv-paper--chicago .cv-paper__side .cv-birthCompact,
.cv-paper--rotterdam .cv-paper__side .cv-birthCompact {
  background: rgba(15, 23, 42, 0.08);
  color: #111827;
}
/* /TM_WORK_CV_BIRTH_COMPACT_STYLE_V1 */

/* TM_WORK_CV_PREVIEW_VISIBILITY_FIX_V1 */
.cv-paper__head h2,
.cv-paper__head h3 {
  opacity: 1;
  visibility: visible;
  text-shadow: none;
}

.cv-paper__side,
.cv-paper__side p,
.cv-paper__side strong {
  opacity: 1;
  visibility: visible;
}

.cv-paper--black-premium .cv-paper__main,
.cv-paper--atlas-executive .cv-paper__main,
.cv-paper--berlin .cv-paper__main,
.cv-paper--developer-dark .cv-paper__main {
  background: #ffffff;
  color: #111827;
}

.cv-paper--black-premium .cv-paper__head h2,
.cv-paper--atlas-executive .cv-paper__head h2,
.cv-paper--berlin .cv-paper__head h2,
.cv-paper--developer-dark .cv-paper__head h2,
.cv-paper--black-premium .cv-paper__main strong,
.cv-paper--atlas-executive .cv-paper__main strong,
.cv-paper--berlin .cv-paper__main strong,
.cv-paper--developer-dark .cv-paper__main strong {
  color: #111827;
}

.cv-paper--black-premium .cv-paper__head h3,
.cv-paper--atlas-executive .cv-paper__head h3,
.cv-paper--berlin .cv-paper__head h3,
.cv-paper--developer-dark .cv-paper__head h3 {
  color: #2563eb;
}

.cv-paper--black-premium .cv-paper__main p,
.cv-paper--atlas-executive .cv-paper__main p,
.cv-paper--berlin .cv-paper__main p,
.cv-paper--developer-dark .cv-paper__main p {
  color: #334155;
}

.cv-paper--black-premium .cv-paper__side p,
.cv-paper--atlas-executive .cv-paper__side p,
.cv-paper--berlin .cv-paper__side p,
.cv-paper--developer-dark .cv-paper__side p {
  color: rgba(248, 250, 252, 0.78);
}

.cv-paper--black-premium .cv-paper__side strong,
.cv-paper--atlas-executive .cv-paper__side strong,
.cv-paper--berlin .cv-paper__side strong,
.cv-paper--developer-dark .cv-paper__side strong {
  color: #ffffff;
}
/* /TM_WORK_CV_PREVIEW_VISIBILITY_FIX_V1 */

/* TM_WORK_CV_12_UNIQUE_TEMPLATE_STYLES_V2 */
.cv-templateMini.is-atlas-executive .cv-templateMini__paper,
.cv-paper--atlas-executive {
  background: linear-gradient(180deg, #111827, #1f2937);
}
.cv-paper--atlas-executive,
.cv-paper--atlas-executive h2,
.cv-paper--atlas-executive h3,
.cv-paper--atlas-executive strong,
.cv-paper--atlas-executive p {
  color: #f8fafc;
}
.cv-paper--atlas-executive .cv-paper__side {
  background: #020617;
}
.cv-paper--atlas-executive .cv-paper__accent {
  background: #d4af37;
}

.cv-templateMini.is-nordic-minimal .cv-templateMini__paper,
.cv-paper--nordic-minimal {
  background: #ffffff;
}
.cv-paper--nordic-minimal {
  border: 1px solid #e5e7eb;
  box-shadow: none;
}
.cv-paper--nordic-minimal .cv-paper__side {
  background: #f8fafc;
  color: #111827;
}

.cv-templateMini.is-silicon-valley .cv-templateMini__paper,
.cv-paper--silicon-valley {
  background: linear-gradient(135deg, #ecfeff, #ffffff);
}
.cv-paper--silicon-valley .cv-paper__side {
  background: #0f172a;
}
.cv-paper--silicon-valley .cv-paper__accent {
  background: linear-gradient(180deg, #22d3ee, #6366f1);
}

.cv-templateMini.is-qa-lab .cv-templateMini__paper,
.cv-paper--qa-lab {
  background: linear-gradient(180deg, #f8fafc, #eff6ff);
}
.cv-paper--qa-lab {
  border-top: 8px solid #2563eb;
}
.cv-paper--qa-lab .cv-paper__side {
  background: #1e3a8a;
}

.cv-templateMini.is-sales-elite .cv-templateMini__paper,
.cv-paper--sales-elite {
  background: linear-gradient(180deg, #fff7ed, #ffffff);
}
.cv-paper--sales-elite .cv-paper__side {
  background: linear-gradient(180deg, #7c2d12, #ea580c);
}
.cv-paper--sales-elite .cv-paper__accent {
  background: #f97316;
}

.cv-templateMini.is-craft-pro .cv-templateMini__paper,
.cv-paper--craft-pro {
  background: linear-gradient(180deg, #fefce8, #ffffff);
}
.cv-paper--craft-pro .cv-paper__side {
  background: #44403c;
}
.cv-paper--craft-pro .cv-paper__accent {
  background: #ca8a04;
}

.cv-templateMini.is-service-clean .cv-templateMini__paper,
.cv-paper--service-clean {
  background: linear-gradient(180deg, #f0fdfa, #ffffff);
}
.cv-paper--service-clean .cv-paper__side {
  background: #0f766e;
}

.cv-templateMini.is-graduate-start .cv-templateMini__paper,
.cv-paper--graduate-start {
  background: linear-gradient(180deg, #f0fdf4, #ffffff);
}
.cv-paper--graduate-start .cv-paper__side {
  background: #15803d;
}

.cv-templateMini.is-creative-studio .cv-templateMini__paper,
.cv-paper--creative-studio {
  background:
    radial-gradient(
      circle at 100% 0%,
      rgba(236, 72, 153, 0.18),
      transparent 34%
    ),
    linear-gradient(180deg, #ffffff, #faf5ff);
}
.cv-paper--creative-studio .cv-paper__side {
  background: linear-gradient(180deg, #7e22ce, #db2777);
}

.cv-templateMini.is-medical-calm .cv-templateMini__paper,
.cv-paper--medical-calm {
  background: linear-gradient(180deg, #ecfeff, #ffffff);
}
.cv-paper--medical-calm .cv-paper__side {
  background: #155e75;
}

.cv-templateMini.is-legal-classic .cv-templateMini__paper,
.cv-paper--legal-classic {
  background: #ffffff;
}
.cv-paper--legal-classic {
  border-left: 8px solid #111827;
}
.cv-paper--legal-classic .cv-paper__side {
  background: #f3f4f6;
  color: #111827;
}

.cv-templateMini.is-black-premium .cv-templateMini__paper,
.cv-paper--black-premium {
  background: linear-gradient(180deg, #020617, #111827);
}
.cv-paper--black-premium,
.cv-paper--black-premium h2,
.cv-paper--black-premium h3,
.cv-paper--black-premium strong,
.cv-paper--black-premium p {
  color: #f8fafc;
}
.cv-paper--black-premium .cv-paper__side {
  background: #000000;
}
.cv-paper--black-premium .cv-paper__accent {
  background: linear-gradient(180deg, #facc15, #a16207);
}
/* /TM_WORK_CV_12_UNIQUE_TEMPLATE_STYLES_V2 */

/* TM_WORK_CV_TEMPLATE_DROPDOWN_STYLE_V1 */
.cv-templatePicker {
  margin-top: 22px;
  position: relative;
}

.cv-templatePicker__button {
  width: 100%;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 14px;
  align-items: center;
  padding: 16px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 26px;
  background: linear-gradient(
    135deg,
    rgba(15, 23, 42, 0.82),
    rgba(30, 41, 59, 0.62)
  );
  color: #f8fafc;
  cursor: pointer;
  text-align: left;
  box-shadow: 0 18px 44px rgba(2, 6, 23, 0.24);
}

.cv-templatePicker__current small,
.cv-templatePicker__current strong,
.cv-templatePicker__current em {
  display: block;
}

.cv-templatePicker__current small {
  color: #93c5fd;
  font-size: 11px;
  font-weight: 950;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.cv-templatePicker__current strong {
  margin-top: 3px;
  color: #ffffff;
  font-size: 18px;
  letter-spacing: -0.03em;
}

.cv-templatePicker__current em {
  margin-top: 4px;
  color: #9fb0d0;
  font-size: 13px;
  font-style: normal;
  line-height: 1.35;
}

.cv-templatePicker__button > b {
  padding: 9px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: #e0f2fe;
  font-size: 12px;
  white-space: nowrap;
}

.cv-templatePicker__panel {
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 12px;
  padding: 14px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 28px;
  background: rgba(2, 6, 23, 0.76);
  box-shadow: 0 24px 70px rgba(2, 6, 23, 0.34);
}

.cv-templatePicker__panel .cv-templateCard {
  min-height: 112px;
}

@media (max-width: 640px) {
  .cv-templatePicker__button {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .cv-templatePicker__button > b {
    grid-column: 1 / -1;
    text-align: center;
  }

  .cv-templatePicker__panel {
    grid-template-columns: 1fr;
  }
}

/* TM_WORK_CV_TEMPLATE_FILTERS_STYLE_V1 */
.cv-templateFilters {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 4px;
}

.cv-templateFilter {
  appearance: none;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 999px;
  padding: 8px 10px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(15, 23, 42, 0.58);
  color: #cbd5e1;
  font-size: 12px;
  font-weight: 850;
  cursor: pointer;
}

.cv-templateFilter b {
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  display: inline-grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-size: 11px;
}

.cv-templateFilter.is-active {
  border-color: rgba(56, 189, 248, 0.45);
  background: linear-gradient(
    135deg,
    rgba(37, 99, 235, 0.84),
    rgba(14, 165, 233, 0.64)
  );
  color: #ffffff;
}
/* /TM_WORK_CV_TEMPLATE_FILTERS_STYLE_V1 */

/* /TM_WORK_CV_TEMPLATE_DROPDOWN_STYLE_V1 */

/* TM_WORK_CV_EDITOR_PRO_SECTIONS_STYLE_V1 */
.cv-formGroupTitle {
  grid-column: 1 / -1;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 16px 0 2px;
  padding: 15px 16px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 22px;
  background: linear-gradient(
    135deg,
    rgba(15, 23, 42, 0.72),
    rgba(30, 41, 59, 0.52)
  );
}

.cv-formGroupTitle:first-child {
  margin-top: 0;
}

.cv-formGroupTitle span {
  width: 32px;
  height: 32px;
  flex: 0 0 32px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(135deg, #2563eb, #38bdf8);
  color: #ffffff;
  font-size: 12px;
  font-weight: 950;
}

.cv-formGroupTitle strong {
  display: block;
  color: #f8fafc;
  font-size: 15px;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

.cv-formGroupTitle p {
  margin: 4px 0 0;
  color: #9fb0d0;
  font-size: 13px;
  line-height: 1.35;
}

/* TM_WORK_CV_LANGUAGES_MULTI_STYLE_V1 */
.cv-languageEditor{
  gap:12px !important;
}

.cv-languageEditor__list{
  display:grid !important;
  gap:10px !important;
}

.cv-languageEditor__row{
  display:grid !important;
  grid-template-columns:minmax(0,1fr) auto !important;
  gap:10px !important;
  align-items:center !important;
}

.cv-languageEditor__row input{
  width:100% !important;
}

.cv-languageEditor__add,
.cv-languageEditor__remove{
  border:1px solid rgba(98,84,255,.22) !important;
  border-radius:999px !important;
  background:#ffffff !important;
  color:#4f46e5 !important;
  font-weight:900 !important;
  cursor:pointer !important;
}

.cv-languageEditor__add{
  width:max-content !important;
  padding:10px 15px !important;
}

.cv-languageEditor__remove{
  padding:9px 12px !important;
  color:#64748b !important;
}

@media (max-width:640px){
  .cv-languageEditor__row{
    grid-template-columns:1fr !important;
  }
}
/* /TM_WORK_CV_LANGUAGES_MULTI_STYLE_V1 */

/* /TM_WORK_CV_EDITOR_PRO_SECTIONS_STYLE_V1 */

/* TM_WORK_CV_EXPORT_PANEL_STYLE_V1 */
.cv-exportOverlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 22px;
  background: rgba(2, 6, 23, 0.68);
  backdrop-filter: blur(18px);
}

.cv-exportPanel {
  position: relative;
  width: min(100%, 560px);
  padding: 26px;
  border-radius: 30px;
  border: 1px solid rgba(148, 163, 184, 0.2);
  background:
    radial-gradient(
      circle at 16% 0%,
      rgba(59, 130, 246, 0.22),
      transparent 34%
    ),
    linear-gradient(180deg, rgba(15, 23, 42, 0.96), rgba(2, 6, 23, 0.98));
  color: #eef4ff;
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.42);
}

.cv-exportPanel h2 {
  margin: 8px 0 8px;
  font-size: 28px;
  letter-spacing: -0.04em;
}

.cv-exportPanel p {
  margin: 0;
  color: #9fb0d0;
  line-height: 1.55;
}

.cv-exportPanel small {
  display: block;
  margin-top: 14px;
  color: #7f8faa;
  font-weight: 750;
}

.cv-exportPanel__actions {
  display: grid;
  gap: 10px;
  margin-top: 20px;
}

.cv-exportPanel__actions .cv-primaryBtn,
.cv-exportPanel__actions .cv-glassBtn {
  width: 100%;
  justify-content: center;
}

.cv-exportPanel__close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-size: 24px;
  cursor: pointer;
}
/* /TM_WORK_CV_EXPORT_PANEL_STYLE_V1 */

/* TM_WORK_CV_EXPORT_OPTIONS_STYLE_V6 */
.cv-exportOptions {
  display: grid;
  gap: 16px;
  margin-top: 20px;
  padding: 16px;
  border-radius: 22px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: rgba(15, 23, 42, 0.56);
}

.cv-exportOptions strong {
  display: block;
  margin-bottom: 9px;
  color: #f8fafc;
  font-size: 13px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.cv-exportChoiceGrid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.cv-exportChoice {
  display: grid;
  gap: 4px;
  min-height: 62px;
  padding: 12px;
  border-radius: 16px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: rgba(255, 255, 255, 0.07);
  color: #eef4ff;
  font-weight: 900;
  text-align: left;
  cursor: pointer;
}

.cv-exportChoice small {
  margin: 0;
  color: #9fb0d0;
  font-size: 12px;
  font-weight: 750;
}

.cv-exportChoice.is-active {
  border-color: rgba(96, 165, 250, 0.72);
  background: linear-gradient(
    135deg,
    rgba(37, 99, 235, 0.78),
    rgba(14, 165, 233, 0.48)
  );
  box-shadow: 0 16px 34px rgba(37, 99, 235, 0.26);
}

/* TM_WORK_CV_PRINT_FINAL_V10 */
/* A4 1:1 render: preview, print fallback, PDF source */
.cv-preview .cv-paper,
.cv-paper {
  box-sizing: border-box;
  width: 210mm;
  min-width: 210mm;
  max-width: 210mm;
  min-height: 297mm;
  margin-inline: auto;
  overflow: hidden;
  background: #ffffff;
  color: #111827;
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}

.cv-paper__grid {
  min-height: calc(297mm - 10px);
}

.cv-paper,
.cv-paper * {
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}

@page {
  size: A4 portrait;
  margin: 0;
}

@media print {
  html,
  body,
  #app {
    width: 210mm;
    min-height: 297mm;
    margin: 0 !important;
    padding: 0 !important;
    background: #ffffff !important;
  }

  body * {
    visibility: hidden !important;
  }

  .cv-paper,
  .cv-paper * {
    visibility: visible !important;
  }

  .cv-paper {
    position: fixed !important;
    inset: 0 auto auto 0 !important;
    width: 210mm !important;
    min-width: 210mm !important;
    max-width: 210mm !important;
    min-height: 297mm !important;
    margin: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    overflow: hidden !important;
    background: #ffffff !important;
  }

  .cv-paper__grid {
    min-height: calc(297mm - 10px) !important;
  }
}
/* /TM_WORK_CV_PRINT_FINAL_V10 */

/* TM_WORK_CV_FINAL_CONTRAST_FIX_V1 */
.cv-paper .cv-paper__main {
  background: #ffffff;
  color: #111827;
}

.cv-paper .cv-paper__main h2,
.cv-paper .cv-paper__main h3,
.cv-paper .cv-paper__main strong {
  opacity: 1;
  visibility: visible;
}

.cv-paper .cv-paper__main h2 {
  color: #020617;
}

.cv-paper .cv-paper__main h3 {
  color: #2563eb;
}

.cv-paper .cv-paper__main p,
.cv-paper .cv-paper__main .cv-multiline {
  color: #334155;
}

.cv-paper .cv-paper__main section strong {
  color: #0f172a;
}

.cv-paper .cv-paper__side {
  color: #f8fafc;
}

.cv-paper .cv-paper__side p {
  color: rgba(248, 250, 252, 0.88);
}

.cv-paper .cv-paper__side strong {
  color: #ffffff;
}

.cv-paper--chicago .cv-paper__side,
.cv-paper--sydney .cv-paper__side,
.cv-paper--nordic-minimal .cv-paper__side,
.cv-paper--legal-classic .cv-paper__side {
  color: #111827;
}

.cv-paper--chicago .cv-paper__side p,
.cv-paper--chicago .cv-paper__side strong,
.cv-paper--sydney .cv-paper__side p,
.cv-paper--sydney .cv-paper__side strong,
.cv-paper--nordic-minimal .cv-paper__side p,
.cv-paper--nordic-minimal .cv-paper__side strong,
.cv-paper--legal-classic .cv-paper__side p,
.cv-paper--legal-classic .cv-paper__side strong {
  color: #334155;
}
/* /TM_WORK_CV_FINAL_CONTRAST_FIX_V1 */

/* TM_WORK_CV_PRO_YELLOW_LAYOUT_V3 */
.cv-preview {
  overflow-x: auto;
}

.cv-preview .cv-paper,
.cv-paper {
  border-radius: 10px !important;
  box-shadow: 0 34px 90px rgba(0, 0, 0, 0.36) !important;
  background: #ffffff !important;
}

.cv-paper__accent {
  height: 8mm !important;
  background: #f5c400 !important;
}

.cv-paper__grid {
  display: grid !important;
  grid-template-columns: 74mm minmax(0, 1fr) !important;
  min-height: calc(297mm - 8mm) !important;
  background: #ffffff !important;
}

.cv-paper__side {
  position: relative !important;
  padding: 0 9mm 13mm !important;
  background: #f5c400 !important;
  color: #111827 !important;
}

.cv-paper__side::before {
  content: "";
  display: block;
  height: 52mm;
  margin: 0 -9mm 10mm;
  background: #1f1f2b;
}

.cv-paper__side .cv-photo {
  position: relative !important;
  z-index: 2 !important;
  width: 48mm !important;
  height: 48mm !important;
  margin: -43mm auto 10mm !important;
  border-radius: 999px !important;
  border: 4px solid #f5c400 !important;
  background: #0f172a !important;
  color: #ffffff !important;
  box-shadow: 0 18px 36px rgba(0, 0, 0, 0.28) !important;
}

.cv-paper__side .cv-photo img {
  object-fit: cover !important;
}

.cv-paper__side .cv-paper__block {
  border-top: 1px solid rgba(17, 24, 39, 0.18) !important;
  padding-top: 6mm !important;
  margin-top: 6mm !important;
}

.cv-paper__side .cv-paper__block strong {
  color: #111827 !important;
  font-size: 15px !important;
  letter-spacing: 0.12em !important;
  text-transform: uppercase !important;
  font-weight: 950 !important;
}

.cv-paper__side p {
  color: #1f2937 !important;
  font-size: 11.5px !important;
  line-height: 1.52 !important;
  font-weight: 650 !important;
}

.cv-paper__side .cv-birthCompact {
  display: inline-grid !important;
  width: 100% !important;
  min-height: 10mm !important;
  place-items: center !important;
  margin: 0 0 4mm !important;
  border-radius: 999px !important;
  background: #1f1f2b !important;
  color: #f5c400 !important;
  font-size: 18px !important;
  font-weight: 950 !important;
  letter-spacing: 0.04em !important;
}

.cv-paper__main {
  padding: 15mm 16mm 16mm !important;
  background: #ffffff !important;
  color: #111827 !important;
}

.cv-paper__main .cv-paper__head {
  margin: -15mm -16mm 12mm !important;
  padding: 14mm 16mm 13mm !important;
  background: #252435 !important;
  color: #ffffff !important;
}

.cv-paper__main h2 {
  max-width: 120mm !important;
  margin: 0 !important;
  color: #ffffff !important;
  font-size: 32px !important;
  line-height: 1.02 !important;
  letter-spacing: -0.035em !important;
  font-weight: 950 !important;
}

.cv-paper__main h3 {
  max-width: 118mm !important;
  margin: 4mm 0 0 !important;
  color: #ffffff !important;
  font-size: 13px !important;
  line-height: 1.35 !important;
  letter-spacing: 0.16em !important;
  text-transform: uppercase !important;
  font-weight: 900 !important;
}

.cv-paper__main h3::after {
  content: "";
  display: block;
  width: 42mm;
  height: 1.2mm;
  margin-top: 4mm;
  background: #f5c400;
}

.cv-paper__main section {
  border-top: 1px solid #d6dae2 !important;
  padding-top: 5mm !important;
  margin-top: 6mm !important;
}

.cv-paper__main section strong {
  color: #252435 !important;
  font-size: 14px !important;
  letter-spacing: 0.14em !important;
  text-transform: uppercase !important;
  font-weight: 950 !important;
}

.cv-paper__main p,
.cv-paper__main .cv-multiline {
  color: #374151 !important;
  font-size: 12px !important;
  line-height: 1.68 !important;
  font-weight: 600 !important;
}

.cv-contact {
  display: grid !important;
  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
  gap: 4mm !important;
  margin: 0 0 7mm !important;
}

.cv-contact span {
  border-radius: 0 !important;
  padding: 0 0 3mm !important;
  background: transparent !important;
  border-bottom: 1px solid #d6dae2 !important;
  color: #374151 !important;
  font-size: 10px !important;
  line-height: 1.35 !important;
  font-weight: 800 !important;
  word-break: break-word !important;
}

@media print {
  .cv-paper {
    border-radius: 0 !important;
    box-shadow: none !important;
  }
}
/* /TM_WORK_CV_PRO_YELLOW_LAYOUT_V3 */

/* TM_WORK_CV_PREMIUM_REFERENCE_CSS_V4 */
.cv-premiumRef {
  position: relative !important;
  width: 210mm !important;
  min-height: 297mm !important;
  overflow: hidden !important;
  border-radius: 10px !important;
  background: #ffffff !important;
  color: #111827 !important;
  box-shadow: 0 34px 90px rgba(0, 0, 0, 0.36) !important;
  font-family:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif !important;
}

.cv-premiumRef::before {
  content: "";
  position: absolute !important;
  inset: 0 !important;
  border: 1.4mm solid #111827 !important;
  pointer-events: none !important;
  z-index: 6 !important;
}

.cv-premiumRef__top {
  height: 24mm !important;
  display: grid !important;
  grid-template-columns: 73mm repeat(3, minmax(0, 1fr)) !important;
  align-items: center !important;
  background: #f8fafc !important;
  color: #111827 !important;
  border-bottom: 0.7mm solid #111827 !important;
}

.cv-premiumRef__top > div:first-child {
  height: 100% !important;
  display: flex !important;
  flex-direction: column !important;
  justify-content: center !important;
  padding: 0 9mm !important;
  background: #111827 !important;
  color: #f8fafc !important;
}

.cv-premiumRef__top > div:not(:first-child) {
  padding: 0 7mm !important;
  border-left: 1px solid #e5e7eb !important;
}

.cv-premiumRef__top strong {
  display: block !important;
  font-size: 7.7px !important;
  line-height: 1.15 !important;
  letter-spacing: 0.16em !important;
  text-transform: uppercase !important;
  color: inherit !important;
  font-weight: 950 !important;
}

.cv-premiumRef__top span {
  display: block !important;
  margin-top: 1.6mm !important;
  font-size: 7.4px !important;
  line-height: 1.34 !important;
  color: inherit !important;
  font-weight: 720 !important;
  word-break: break-word !important;
}

.cv-premiumRef__hero {
  position: relative !important;
  height: 58mm !important;
  display: grid !important;
  grid-template-columns: 73mm minmax(0, 1fr) !important;
  background: #1f2937 !important;
  color: #ffffff !important;
}

.cv-premiumRef__photoWrap {
  background: #111827 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 8mm !important;
}

.cv-premiumRef .cv-photo {
  width: 47mm !important;
  height: 47mm !important;
  margin: 0 !important;
  border: 1.2mm solid #d7b66b !important;
  border-radius: 2mm !important;
  background: #0b1220 !important;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.34) !important;
}

.cv-premiumRef .cv-photo img {
  object-fit: cover !important;
  object-position: center 28% !important;
  border-radius: 1mm !important;
}

.cv-premiumRef__headline {
  display: flex !important;
  flex-direction: column !important;
  justify-content: center !important;
  padding: 0 15mm !important;
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%) !important;
}

.cv-premiumRef__headline h2 {
  margin: 0 !important;
  color: #ffffff !important;
  font-size: 35px !important;
  line-height: 0.98 !important;
  letter-spacing: -0.038em !important;
  font-weight: 860 !important;
  text-transform: uppercase !important;
}

.cv-premiumRef__headline h3 {
  max-width: 96mm !important;
  margin: 6mm 0 0 !important;
  color: #d7b66b !important;
  font-size: 11.7px !important;
  line-height: 1.36 !important;
  letter-spacing: 0.24em !important;
  text-transform: uppercase !important;
  font-weight: 900 !important;
}

.cv-premiumRef__headline h3::before {
  content: "";
  display: block;
  width: 42mm;
  height: 0.9mm;
  margin: 0 0 4mm;
  background: linear-gradient(90deg, #d7b66b, rgba(215, 182, 107, 0));
}

.cv-premiumRef__body {
  display: grid !important;
  grid-template-columns: 73mm minmax(0, 1fr) !important;
  min-height: calc(297mm - 82mm) !important;
}

.cv-premiumRef__left {
  padding: 11mm 10mm 13mm !important;
  background: #f3f4f6 !important;
  color: #111827 !important;
  border-right: 0.7mm solid #111827 !important;
}

.cv-premiumRef__left section {
  margin-top: 10mm !important;
  padding-top: 6mm !important;
  border-top: 1px solid #cbd5e1 !important;
}

.cv-premiumRef__left section:first-child {
  margin-top: 0 !important;
}

.cv-premiumRef__left strong,
.cv-premiumRef__main strong {
  display: block !important;
  margin-bottom: 4mm !important;
  color: #111827 !important;
  line-height: 1 !important;
  letter-spacing: 0.18em !important;
  text-transform: uppercase !important;
  font-weight: 950 !important;
}

.cv-premiumRef__left strong {
  font-size: 15px !important;
  padding-bottom: 2.4mm !important;
  border-bottom: 0.7mm solid #d7b66b !important;
}

.cv-premiumRef__left p,
.cv-premiumRef__left .cv-multiline {
  color: #1f2937 !important;
  font-size: 9.7px !important;
  line-height: 1.55 !important;
  font-weight: 700 !important;
}

.cv-premiumRef .cv-birthCompact {
  margin: 0 0 5mm !important;
  min-height: 8mm !important;
  border-radius: 0 !important;
  background: #ffffff !important;
  border: 1px solid #d7b66b !important;
  color: #111827 !important;
  font-size: 13.5px !important;
  font-weight: 950 !important;
}

.cv-premiumRef__main {
  padding: 10mm 13mm 13mm !important;
  background: #ffffff !important;
}

.cv-premiumRef__main section {
  margin-top: 6mm !important;
  padding-top: 5mm !important;
  border-top: 1px solid #d9dee7 !important;
}

.cv-premiumRef__main section:first-child {
  margin-top: 0 !important;
}

.cv-premiumRef__main strong {
  font-size: 17px !important;
  padding-bottom: 2.2mm !important;
  border-bottom: 0.7mm solid #d7b66b !important;
}

.cv-premiumRef__main p,
.cv-premiumRef__main .cv-multiline {
  color: #374151 !important;
  font-size: 10.1px !important;
  line-height: 1.64 !important;
  font-weight: 660 !important;
}

@media print {
  .cv-premiumRef {
    border-radius: 0 !important;
    box-shadow: none !important;
  }
}
/* /TM_WORK_CV_PREMIUM_REFERENCE_CSS_V4 */

/* TM_WORK_CV_MOBILE_ONLY_REPAIR_V1 */
@media (max-width: 640px) {
  .cv-page,
  .cv-shell,
  .cv-layout {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    overflow-x: hidden !important;
    box-sizing: border-box !important;
  }

  .cv-page {
    padding: 10px !important;
  }

  .cv-layout {
    display: block !important;
  }

  .cv-sidebar,
  .cv-editor,
  .cv-preview {
    display: none !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }

  .cv-sidebar.is-mobile-active,
  .cv-editor.is-mobile-active,
  .cv-preview.is-mobile-active {
    display: block !important;
  }

  .cv-formGrid {
    grid-template-columns: 1fr !important;
  }

  .cv-field,
  .cv-field input,
  .cv-field textarea,
  .cv-field select,
  .cv-presetBar,
  .cv-presetBar__controls,
  .cv-presetSelect {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }

  .cv-preview {
    overflow: auto !important;
    -webkit-overflow-scrolling: touch !important;
  }

  .cv-preview .cv-paper {
    transform: scale(0.44) !important;
    transform-origin: top left !important;
    margin: 0 !important;
  }
}
/* /TM_WORK_CV_MOBILE_ONLY_REPAIR_V1 */


/* TM_WORK_CV_MATCH_WORKPROFILE_THEME_LIVE_V1 */
.cv-page{
  min-height:100vh !important;
  padding:28px !important;
  color:#090d1a !important;
  background:
    radial-gradient(circle at 18% 0%, rgba(91,92,240,.08), transparent 30%),
    linear-gradient(180deg,#fbfcff 0%,#f7f9fc 46%,#ffffff 100%) !important;
}

.cv-shell{
  width:min(1518px, calc(100% - 64px)) !important;
  max-width:none !important;
  margin:0 auto !important;
  display:grid !important;
  gap:18px !important;
}

.cv-hero,
.cv-sidebar,
.cv-editor,
.cv-preview,
.cv-templatePicker,
.cv-templatePicker__panel,
.cv-exportPanel,
.cv-exportOptions,
.cv-formGroupTitle,
.cv-presetBar{
  border:1px solid #e6eaf2 !important;
  background:#ffffff !important;
  color:#090d1a !important;
  box-shadow:0 24px 70px rgba(15,23,42,.08) !important;
  backdrop-filter:none !important;
}

.cv-hero{
  border-radius:34px !important;
  padding:26px !important;
}

.cv-hero__eyebrow,
.cv-sectionTitle span,
.cv-formGroupTitle span,
.cv-mobileStep.is-active,
.cv-primaryBtn{
  background:linear-gradient(135deg,#6254ff,#4f46e5) !important;
  color:#ffffff !important;
  border-color:rgba(165,180,252,.42) !important;
  box-shadow:0 16px 36px rgba(79,70,229,.28) !important;
}

.cv-heroCard,
.cv-miniPanel{
  background:#090d1a !important;
  color:#ffffff !important;
}

.cv-hero h1,
.cv-sectionTitle h2,
.cv-sectionTitle h3,
.cv-formGroupTitle strong,
.cv-templatePicker__current strong,
.cv-presetBar strong,
.cv-preview__top strong,
.cv-field span{
  color:#090d1a !important;
}

.cv-hero p,
.cv-sectionTitle p,
.cv-formGroupTitle p,
.cv-templatePicker__current small,
.cv-templatePicker__current em,
.cv-presetBar p,
.cv-field__hint,
.cv-preview__top{
  color:#64748b !important;
  opacity:1 !important;
}

.cv-layout{
  display:grid !important;
  grid-template-columns:320px minmax(0,1fr) 440px !important;
  gap:18px !important;
  align-items:start !important;
  background:transparent !important;
  border:0 !important;
  box-shadow:none !important;
}

.cv-sidebar,
.cv-editor,
.cv-preview{
  border-radius:28px !important;
  padding:18px !important;
}

.cv-templatePicker__button,
.cv-field input,
.cv-field textarea,
.cv-field select,
.cv-presetSelect,
.cv-glassBtn,
.cv-secondaryBtn,
.cv-templateFilter,
.cv-exportChoice{
  border:1px solid #dfe4ee !important;
  background:#ffffff !important;
  color:#090d1a !important;
  box-shadow:0 10px 24px rgba(15,23,42,.04) !important;
}

.cv-field input,
.cv-field textarea,
.cv-field select,
.cv-presetSelect{
  background:#f8fafc !important;
}

.cv-preview{
  position:sticky !important;
  top:18px !important;
  max-height:calc(100vh - 36px) !important;
  overflow:auto !important;
  background:#eef2f7 !important;
}

@media (max-width:1180px){
  .cv-shell{ width:min(100%, calc(100% - 18px)) !important; }
  .cv-layout{ grid-template-columns:1fr !important; }
  .cv-sidebar,.cv-editor,.cv-preview{
    position:relative !important;
    top:auto !important;
    max-height:none !important;
    width:100% !important;
    max-width:100% !important;
  }
}

@media (max-width:640px){
  .cv-page{ padding:10px !important; overflow-x:hidden !important; }
  .cv-shell{ width:100% !important; gap:12px !important; }
  .cv-hero{ padding:18px !important; border-radius:26px !important; }
  .cv-hero__content{ grid-template-columns:1fr !important; }
  .cv-hero h1{ font-size:clamp(30px,10vw,44px) !important; line-height:1 !important; }
  .cv-sidebar,.cv-editor,.cv-preview{ display:none !important; }
  .cv-sidebar.is-mobile-active,.cv-editor.is-mobile-active,.cv-preview.is-mobile-active{ display:block !important; }
  .cv-formGrid{ grid-template-columns:1fr !important; }
  .cv-preview .cv-paper{ transform:scale(.44) !important; transform-origin:top left !important; margin:0 !important; }
}
/* /TM_WORK_CV_MATCH_WORKPROFILE_THEME_LIVE_V1 */


/* TM_WORK_CV_PC_LAYOUT_REPAIR_V2 */
@media (min-width:1181px){
  .cv-shell{
    width:min(1480px, calc(100% - 44px)) !important;
    max-width:1480px !important;
    margin:0 auto !important;
    gap:18px !important;
  }

  .cv-layout{
    display:grid !important;
    grid-template-columns:minmax(500px,.92fr) minmax(620px,1.08fr) !important;
    grid-template-areas:
      "templates templates"
      "editor preview" !important;
    gap:18px !important;
    align-items:start !important;
  }

  .cv-sidebar{
    grid-area:templates !important;
    display:grid !important;
    grid-template-columns:220px minmax(0,1fr) 220px !important;
    gap:18px !important;
    align-items:start !important;
  }

  .cv-editor{
    grid-area:editor !important;
    min-width:0 !important;
  }

  .cv-preview{
    grid-area:preview !important;
    min-width:0 !important;
    position:sticky !important;
    top:18px !important;
    overflow:auto !important;
    max-height:calc(100vh - 36px) !important;
    min-height:820px !important;
  }

  .cv-preview .cv-paper,
  .cv-premiumRef{
    width:210mm !important;
    min-width:210mm !important;
    max-width:210mm !important;
    transform:scale(.78) !important;
    transform-origin:top center !important;
    margin-inline:auto !important;
  }

  .cv-presetBar{
    grid-template-columns:1fr !important;
  }

  .cv-presetBar__controls,
  .cv-presetSelect{
    min-width:0 !important;
    width:100% !important;
  }
}

@media (min-width:1181px) and (max-width:1380px){
  .cv-layout{
    grid-template-columns:minmax(460px,.9fr) minmax(560px,1.1fr) !important;
  }

  .cv-preview .cv-paper,
  .cv-premiumRef{
    transform:scale(.68) !important;
  }
}
/* /TM_WORK_CV_PC_LAYOUT_REPAIR_V2 */


/* TM_WORK_CV_HERO_WORK_STYLE_V1 */
/* Hero only: Trezzo Work landing style, CV scope */
.cv-hero{
  position:relative !important;
  overflow:hidden !important;
  min-height:360px !important;
  padding:42px 48px !important;
  border-radius:34px !important;
  border:1px solid rgba(255,255,255,.12) !important;
  color:#ffffff !important;
  background:
    linear-gradient(90deg, rgba(2,6,23,.96) 0%, rgba(2,6,23,.92) 42%, rgba(2,6,23,.54) 72%, rgba(79,70,229,.18) 100%),
    radial-gradient(circle at 18% 16%, rgba(99,102,241,.48), transparent 34%),
    radial-gradient(circle at 72% 24%, rgba(37,99,235,.34), transparent 30%),
    linear-gradient(135deg,#020617 0%,#0f172a 48%,#312e81 100%) !important;
  box-shadow:0 30px 90px rgba(15,23,42,.18) !important;
}

.cv-hero::before{
  content:"" !important;
  position:absolute !important;
  inset:0 !important;
  display:block !important;
  pointer-events:none !important;
  background:
    linear-gradient(90deg, rgba(255,255,255,.04) 0 1px, transparent 1px 100%),
    linear-gradient(180deg, rgba(255,255,255,.035) 0 1px, transparent 1px 100%) !important;
  background-size:42px 42px !important;
  mask-image:linear-gradient(90deg, rgba(0,0,0,.65), transparent 78%) !important;
  opacity:.55 !important;
}

.cv-hero::after{
  content:"" !important;
  position:absolute !important;
  right:-120px !important;
  top:-150px !important;
  width:520px !important;
  height:520px !important;
  border-radius:999px !important;
  background:radial-gradient(circle, rgba(99,102,241,.42), transparent 66%) !important;
  pointer-events:none !important;
}

.cv-hero__nav,
.cv-hero__content{
  position:relative !important;
  z-index:1 !important;
}

.cv-hero__nav{
  margin-bottom:42px !important;
}

.cv-hero .cv-glassBtn{
  border-color:rgba(255,255,255,.16) !important;
  background:rgba(15,23,42,.58) !important;
  color:#ffffff !important;
  box-shadow:none !important;
  backdrop-filter:blur(16px) !important;
}

.cv-hero__content{
  grid-template-columns:minmax(0,1fr) 300px !important;
  align-items:end !important;
  gap:34px !important;
}

.cv-hero__eyebrow{
  display:inline-flex !important;
  align-items:center !important;
  min-height:34px !important;
  padding:0 16px !important;
  border-radius:999px !important;
  border:1px solid rgba(129,140,248,.34) !important;
  background:rgba(79,70,229,.34) !important;
  color:#dbeafe !important;
  font-size:12px !important;
  font-weight:950 !important;
  letter-spacing:.12em !important;
  text-transform:uppercase !important;
  box-shadow:0 14px 36px rgba(79,70,229,.22) !important;
}

.cv-hero h1{
  max-width:820px !important;
  margin:24px 0 18px !important;
  color:#ffffff !important;
  font-size:clamp(46px,5.2vw,78px) !important;
  line-height:.92 !important;
  letter-spacing:-.075em !important;
  text-wrap:balance !important;
}

.cv-hero p{
  max-width:680px !important;
  color:rgba(226,232,240,.86) !important;
  font-size:19px !important;
  line-height:1.62 !important;
  font-weight:650 !important;
}

.cv-hero__chips{
  gap:12px !important;
  margin-top:28px !important;
}

.cv-hero__chips span{
  border:1px solid rgba(255,255,255,.12) !important;
  background:rgba(15,23,42,.62) !important;
  color:#ffffff !important;
  padding:11px 15px !important;
  box-shadow:none !important;
  backdrop-filter:blur(14px) !important;
}

.cv-heroCard{
  min-height:154px !important;
  border-radius:28px !important;
  padding:24px !important;
  border:1px solid rgba(255,255,255,.10) !important;
  background:rgba(2,6,23,.62) !important;
  color:#ffffff !important;
  box-shadow:0 24px 70px rgba(0,0,0,.26) !important;
  backdrop-filter:blur(18px) !important;
}

.cv-heroCard__dot{
  background:linear-gradient(135deg,#ffffff,#bfdbfe) !important;
}

.cv-heroCard small{
  color:rgba(226,232,240,.78) !important;
}

@media (max-width:1180px){
  .cv-hero{
    min-height:0 !important;
    padding:34px !important;
  }

  .cv-hero__content{
    grid-template-columns:1fr !important;
  }
}

@media (max-width:640px){
  .cv-hero{
    padding:22px !important;
    border-radius:28px !important;
  }

  .cv-hero__nav{
    margin-bottom:28px !important;
  }

  .cv-hero h1{
    font-size:clamp(38px,11vw,52px) !important;
    line-height:.96 !important;
  }

  .cv-hero p{
    font-size:16px !important;
  }

  .cv-heroCard{
    display:none !important;
  }
}
/* /TM_WORK_CV_HERO_WORK_STYLE_V1 */
</style>
