import { I18N } from "./data/i18n.js";
import { CASES, OTHER_WORK } from "./data/cases.js";
import { CAREER, EDUCATION, SELF_PR, SKILLS, AWARDS, CLIENT_NAMES } from "./data/career.js";
import { PERSONAL_ZINE } from "./data/personal.js";

const EMAIL = "mickeylar.29@gmail.com";
const PERSONAL_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Hachi+Maru+Pop&family=Klee+One:wght@400;600&family=Long+Cang&family=Reenie+Beanie&family=ZCOOL+KuaiLe&display=swap";

const validLangs = ["jp", "zh", "en"];
const validModes = ["work", "personal"];
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = () => window.matchMedia("(pointer: fine)").matches;

function findCaseById(id) {
  return CASES.find((c) => c.id === id) || null;
}

// Read initial state from URL parameters (?lang=jp|zh|en&mode=work|personal&case=<id>)
const initialParams = new URLSearchParams(window.location.search);
const initialCaseParam = initialParams.get("case");
const validInitialCase = initialCaseParam && findCaseById(initialCaseParam) ? initialCaseParam : null;

const state = {
  lang: validLangs.includes(initialParams.get("lang")) ? initialParams.get("lang") : "jp",
  mode: validInitialCase ? "work" : validModes.includes(initialParams.get("mode")) ? initialParams.get("mode") : "work",
  openCareerIds: new Set(["tokyo-it"]), // Current Tokyo role open by default
  activeCaseId: null,
  pushedCaseHistory: false,
  closingModalFromPopstate: false,
  lastModalTriggerEl: null,
  lastModalCaseId: null,
  lastLightboxTriggerEl: null,
  menuClosedViaNavLink: false,
  lightboxImages: [],
  lightboxIndex: 0,
  personalFontsLoaded: false,
  metricsAnimated: false
};

function ensurePersonalFonts() {
  if (state.personalFontsLoaded) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = PERSONAL_FONTS_URL;
  document.head.appendChild(link);
  state.personalFontsLoaded = true;
}

function buildUrl({ lang = state.lang, mode = state.mode, caseId = state.activeCaseId } = {}) {
  const url = new URL(window.location.href);
  url.searchParams.set("lang", lang);
  url.searchParams.set("mode", mode);
  if (caseId && mode === "work") {
    url.searchParams.set("case", caseId);
  } else {
    url.searchParams.delete("case");
  }
  return url.toString();
}

function syncUrl({ push = false, caseId = state.activeCaseId } = {}) {
  const targetUrl = buildUrl({ caseId });
  const historyState = caseId ? { caseId } : {};
  if (push) {
    window.history.pushState(historyState, "", targetUrl);
  } else {
    window.history.replaceState(historyState, "", targetUrl);
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("is-visible");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

/* ==========================================================================
   HEADER, COPY & METRICS
   ========================================================================== */
function renderHeaderAndText() {
  const t = I18N[state.lang];
  const w = t.work;

  document.documentElement.lang = state.lang === "jp" ? "ja" : state.lang === "zh" ? "zh-CN" : "en";
  document.title = t.siteTitle;
  document.body.dataset.mode = state.mode;

  if (state.mode === "personal") {
    ensurePersonalFonts();
  }

  // Toggle views
  const isWork = state.mode === "work";
  document.getElementById("workView").classList.toggle("is-hidden", !isWork);
  document.getElementById("personalView").classList.toggle("is-hidden", isWork);

  // Header & Mobile Drawer labels
  document.getElementById("navWorkMode").textContent = t.nav.workMode;
  document.getElementById("navPersonalMode").textContent = t.nav.personalMode;
  document.getElementById("navWorks").textContent = t.nav.works;
  document.getElementById("navCareer").textContent = t.nav.career;
  document.getElementById("navProfile").textContent = t.nav.profile;
  document.getElementById("navContact").textContent = t.nav.contact;

  document.getElementById("mobileNavWorks").textContent = t.nav.works;
  document.getElementById("mobileNavCareer").textContent = t.nav.career;
  document.getElementById("mobileNavProfile").textContent = t.nav.profile;
  document.getElementById("mobileNavContact").textContent = t.nav.contact;
  document.getElementById("mobileMenuBtn").setAttribute("aria-label", t.nav.menuOpen);
  document.getElementById("mobileMenuClose").setAttribute("aria-label", t.nav.menuClose);

  // Active switches
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.mode === state.mode);
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === state.lang);
  });

  // Work copy
  document.getElementById("heroEyebrow").textContent = w.eyebrow;
  document.getElementById("heroStatement").textContent = w.statement;
  document.getElementById("heroSubline").textContent = w.subline;
  document.getElementById("scrollHint").textContent = w.scrollHint;
  document.getElementById("photoCaption").textContent = w.photoCaption;
  document.getElementById("pauseStatement").textContent = w.pauseStatement;
  document.getElementById("pauseDesc").textContent = w.pauseDesc;

  document.getElementById("metricsStrip").innerHTML = w.metrics
    .map(
      (m) => `
      <div>
        <div class="metric-value" data-target="${m.value}">${m.value}</div>
        <div class="metric-label">${m.label}</div>
      </div>`
    )
    .join("");

  document.getElementById("worksEyebrow").textContent = w.worksEyebrow;
  document.getElementById("worksStatement").textContent = w.worksStatement;
  document.getElementById("worksHint").textContent = w.worksHint;
  document.getElementById("otherWorkTitle").textContent = w.otherWorkTitle;

  document.getElementById("careerEyebrow").textContent = w.careerEyebrow;
  document.getElementById("careerStatement").textContent = w.careerStatement;
  document.getElementById("careerExpandHint").textContent = w.careerExpandHint;
  document.getElementById("educationTitle").textContent = w.educationTitle;

  document.getElementById("prEyebrow").textContent = w.prEyebrow;
  document.getElementById("prStatement").textContent = w.prStatement;
  document.getElementById("skillsEyebrow").textContent = w.skillsEyebrow;

  document.getElementById("awardsEyebrow").textContent = w.awardsEyebrow;
  document.getElementById("awardsStatement").textContent = w.awardsStatement;
  document.getElementById("awardsTitle").textContent = w.awardsTitle;
  document.getElementById("clientsTitle").textContent = w.clientsTitle;

  document.getElementById("contactEyebrow").textContent = w.contactEyebrow;
  document.getElementById("contactStatement").textContent = w.contactStatement;
  document.getElementById("contactMeta").textContent = w.contactMeta;
  document.getElementById("copyEmailBtn").textContent = w.copyEmail;
  document.getElementById("sendEmailLink").textContent = w.sendEmail;

  // Footer
  document.getElementById("footerStatus").textContent = t.footer.status;
  document.getElementById("footerCopyright").textContent = t.footer.copyright;
}

/* ==========================================================================
   PERSONAL MODE — 3-Spread Indie Zine Collage
   ========================================================================== */
function zineItemHtml(item, lang) {
  const kindClass = `zine-item--${item.kind}`;
  const cropClass = item.crop ? `zine-crop--${item.crop}` : "";
  const heroClass = item.hero ? "zine-item--hero" : "";
  const label = item.caption ? item.caption[lang] : item.id;
  const style = `--x:${item.pos.left}%; --y:${item.pos.top}%; --w:${item.pos.width}%; --rot:${item.pos.rot}deg; --z:${item.pos.z};`;
  const polaroidIcon =
    item.polaroidIcon
      ? `<img class="zine-inline-icon zine-inline-icon--polaroid" src="${item.polaroidIcon}" alt="" aria-hidden="true" />`
      : "";
  const polaroidCaption =
    item.kind === "polaroid" && item.polaroidNote
      ? `<span class="zine-polaroid-note">${item.polaroidNote[lang]}${polaroidIcon}</span>`
      : "";

  return `
    <div class="zine-item ${kindClass} ${cropClass} ${heroClass} js-personal-photo"
         style="${style}"
         data-full-src="${item.fullSrc}"
         tabindex="0"
         role="button"
         aria-label="${label}">
      <img src="${item.displaySrc}" alt="${label}" loading="lazy" />
      ${polaroidCaption}
    </div>`;
}

function zineLabelHtml(lbl, lang) {
  const style = `--x:${lbl.pos.left}%; --y:${lbl.pos.top}%; --rot:${lbl.pos.rot}deg; --z:${lbl.pos.z};`;
  const kindClass = `zine-lbl-kind--${lbl.kind || "main"}`;
  const circledClass = lbl.circled ? "zine-label--circled" : "";
  const haloClass = lbl.halo ? "zine-label--halo" : "";
  const iconAfter = lbl.iconAfter
    ? `<img class="zine-inline-icon" src="${lbl.iconAfter}" alt="" aria-hidden="true" />`
    : "";
  const ovalSvg = lbl.circled
    ? `<svg class="zine-label-oval" viewBox="0 0 260 88" preserveAspectRatio="none" aria-hidden="true"><path d="M22 64 C-8 46, 10 14, 128 10 C244 6, 266 36, 238 64 C214 84, 58 84, 16 68" fill="none" stroke="#1B40B4" stroke-width="2.4" stroke-linecap="round" opacity="0.78" /></svg>`
    : "";

  if (lbl.kind === "inline") {
    return `
      <div class="zine-label ${kindClass} ${circledClass} ${haloClass} zine-label--${lbl.tone} zine-size--${lbl.size}" style="${style}">
        ${ovalSvg}
        <span class="zine-lbl-main">${lbl.text[lang]}</span>
        ${lbl.sub ? `<span class="zine-lbl-sub">${lbl.sub[lang]}</span>` : ""}
        ${iconAfter}
      </div>`;
  }

  if (lbl.kind === "sub") {
    return `
      <div class="zine-label ${kindClass} ${haloClass} zine-label--${lbl.tone} zine-size--${lbl.size}" style="${style}">
        <span class="zine-lbl-sub">${lbl.text[lang]}</span>
        ${iconAfter}
      </div>`;
  }

  return `
    <div class="zine-label ${kindClass} ${circledClass} ${haloClass} zine-label--${lbl.tone} zine-size--${lbl.size}" style="${style}">
      ${ovalSvg}
      <span class="zine-lbl-main">${lbl.text[lang]}</span>
      ${iconAfter}
    </div>`;
}

function zineOrnamentHtml(orn) {
  const style = `--x:${orn.pos.left}%; --y:${orn.pos.top}%; --w:${orn.pos.width}%; --rot:${orn.pos.rot}deg; --z:${orn.pos.z};`;
  return `<img class="zine-orn" src="${orn.src}" alt="" aria-hidden="true" style="${style}" loading="lazy" />`;
}

function zineWhisperHtml(w) {
  const style = `--x:${w.pos.left}%; --y:${w.pos.top}%; --rot:${w.pos.rot}deg; --z:${w.pos.z};`;
  return `<span class="zine-whisper zine-whisper--${w.tone}" style="${style}" aria-hidden="true">${w.text}</span>`;
}

function zinePatchHtml(patch) {
  const style = `--x:${patch.pos.left}%; --y:${patch.pos.top}%; --w:${patch.pos.width}%; --h:${patch.pos.height}%; --rot:${patch.pos.rot}deg; --z:${patch.pos.z};`;
  return `<div class="zine-patch zine-patch--${patch.kind}" style="${style}" aria-hidden="true"></div>`;
}

function zineClipHtml(clip) {
  const style = `--x:${clip.pos.left}%; --y:${clip.pos.top}%; --w:${clip.pos.width}%; --rot:${clip.pos.rot}deg; --z:${clip.pos.z};`;
  return `
    <svg class="zine-clip zine-clip--${clip.color}" viewBox="0 0 38 96" style="${style}" aria-hidden="true">
      <defs>
        <linearGradient id="goldClipGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#E7C97A" />
          <stop offset="45%" stop-color="#B99142" />
          <stop offset="100%" stop-color="#F1DA98" />
        </linearGradient>
      </defs>
      <path d="M12 34 L12 72 C12 84 28 84 28 72 L28 18 C28 7 10 7 10 18 L10 68 C10 76 22 76 22 68 L22 25"
            fill="none" stroke="url(#goldClipGrad)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>`;
}

function zineInterleavedHtml(items, labels, lang) {
  const byBefore = new Map();
  (labels || []).forEach((lbl) => {
    const key = lbl.beforeItem || "__end__";
    if (!byBefore.has(key)) byBefore.set(key, []);
    byBefore.get(key).push(lbl);
  });
  let out = "";
  items.forEach((item) => {
    const before = byBefore.get(item.id);
    if (before) {
      before.forEach((lbl) => {
        out += zineLabelHtml(lbl, lang);
      });
    }
    out += zineItemHtml(item, lang);
  });
  (byBefore.get("__end__") || []).forEach((lbl) => {
    out += zineLabelHtml(lbl, lang);
  });
  return out;
}

function renderPersonal() {
  const lang = state.lang;
  const z = PERSONAL_ZINE;
  const root = document.getElementById("zineRoot");

  root.innerHTML = `
    <!-- SPREAD 1: ABOUT ME -->
    <section class="zine-spread zine-spread--1" aria-label="About Me">
      <div class="zine-stage zine-stage--1">
        ${z.spread1.patches.map(zinePatchHtml).join("")}

        <div class="zine-s1-bgtype" aria-hidden="true">
          <span>${z.spread1.bgBannerTop}</span>
          <span>${z.spread1.bgBannerBot}</span>
        </div>

        <svg class="zine-s1-threads js-draw-svg" viewBox="0 0 1080 1240" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="#C83238" stroke-width="1.25" stroke-linecap="round" opacity="0.52">
            <path d="M482 465 C395 420, 298 310, 212 225" />
            <path d="M488 456 C432 375, 368 308, 318 278" />
            <path d="M480 480 C412 460, 345 446, 305 438" />
            <path d="M480 494 C368 525, 258 602, 182 692" />
            <path d="M482 512 C405 562, 342 632, 302 728" />
            <path d="M486 540 C420 665, 378 848, 312 998" />
            <path d="M510 462 C595 398, 665 292, 745 232" />
            <path d="M514 495 C586 520, 628 575, 682 635" />
            <path d="M508 534 C588 655, 646 832, 728 972" />
          </g>
          <g fill="#C83238" opacity="0.8">
            <circle cx="212" cy="225" r="2.5" />
            <circle cx="318" cy="278" r="2.4" />
            <circle cx="305" cy="438" r="2.4" />
            <circle cx="182" cy="692" r="2.5" />
            <circle cx="302" cy="728" r="2.5" />
            <circle cx="312" cy="998" r="2.5" />
            <circle cx="745" cy="232" r="2.5" />
            <circle cx="682" cy="635" r="2.5" />
            <circle cx="728" cy="972" r="2.5" />
          </g>
        </svg>

        <header class="zine-s1-header">
          <div class="zine-title-lockup">
            <img class="zine-title-orn zine-title-orn--left" src="${z.spread1.titleLeftOrn}" alt="" aria-hidden="true" />
            <h1 class="zine-title-graphic">
              <img src="${z.spread1.titleImg}" alt="${z.spread1.titleAlt[lang]}" />
            </h1>
            <img class="zine-title-orn zine-title-orn--right" src="${z.spread1.titleRightOrn}" alt="" aria-hidden="true" />
          </div>
          <p class="zine-s1-sub">${z.spread1.sub[lang]}</p>
        </header>

        ${z.spread1.ornaments.map(zineOrnamentHtml).join("")}
        ${z.spread1.whispers.map(zineWhisperHtml).join("")}
        ${z.spread1.clips.map(zineClipHtml).join("")}
        ${zineInterleavedHtml(z.spread1.items, z.spread1.labels, lang)}
      </div>

      <p class="zine-micro-hint">${z.hint[lang]}</p>
    </section>

    <div class="zine-divider" aria-hidden="true">
      <img src="assets/personal/elements/el-wave.webp" alt="" loading="lazy" />
    </div>

    <!-- SPREAD 2: JAPAN MOMENTS -->
    <section class="zine-spread zine-spread--2" aria-label="Japan Moments">
      <div class="zine-stage zine-stage--2">
        ${z.spread2.patches.map(zinePatchHtml).join("")}

        <svg class="zine-s2-arrows js-draw-svg" viewBox="0 0 1080 1345" preserveAspectRatio="none" aria-hidden="true">
          <path d="M432 246 C408 242, 396 225, 412 214 C424 206, 434 218, 422 226 C408 234, 386 218, 394 196"
                fill="none" stroke="#1B40B4" stroke-width="2.1" stroke-linecap="round" />
          <path d="M385 203 L395 193 L402 206" fill="none" stroke="#1B40B4" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />

          <path d="M256 292 C282 294, 294 314, 278 326 C266 334, 256 322, 268 314 C282 306, 298 326, 286 350"
                fill="none" stroke="#9E212B" stroke-width="2.0" stroke-linecap="round" />
          <path d="M276 344 L285 354 L295 344" fill="none" stroke="#9E212B" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round" />

          <path d="M212 782 C236 786, 246 806, 230 818 C218 826, 208 814, 220 806 C234 798, 246 820, 232 842"
                fill="none" stroke="#24221F" stroke-width="1.9" stroke-dasharray="4 4" stroke-linecap="round" />
          <path d="M222 836 L231 845 L241 835" fill="none" stroke="#24221F" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" />

          <path d="M742 292 C718 296, 708 315, 724 326 C735 334, 744 322, 732 315 C718 307, 708 328, 722 348"
                fill="none" stroke="#9E212B" stroke-width="2.0" stroke-linecap="round" />
          <path d="M712 344 L723 351 L728 338" fill="none" stroke="#9E212B" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round" />
        </svg>

        <header class="zine-s2-cloud">
          <h2 class="zine-s2-title-img">
            <img src="${z.spread2.titleImg}" alt="JAPAN MOMENTS" />
          </h2>
          <p class="zine-s2-title-jp">${z.spread2.titleJp[lang]}</p>
          <p class="zine-s2-sub">${z.spread2.sub[lang]}</p>
        </header>

        ${z.spread2.ornaments.map(zineOrnamentHtml).join("")}
        ${z.spread2.clips.map(zineClipHtml).join("")}
        ${zineInterleavedHtml(z.spread2.items, z.spread2.labels, lang)}
      </div>
    </section>

    <div class="zine-divider" aria-hidden="true">
      <img src="assets/personal/elements/el-sparkle.webp" alt="" loading="lazy" />
    </div>

    <!-- SPREAD 3: CHEERS / KANPAI -->
    <section class="zine-spread zine-spread--3" aria-label="Cheers in Japan">
      <div class="zine-stage zine-stage--3">
        ${z.spread3.patches.map(zinePatchHtml).join("")}

        <header class="zine-s3-cloud">
          <div class="zine-s3-head-row">
            <h2 class="zine-s3-title-img">
              <img src="${z.spread3.titleImg}" alt="${z.spread3.titleJp[lang]}" />
              <img class="zine-s3-excl" src="${z.spread3.exclImg}" alt="" aria-hidden="true" />
            </h2>
            <img class="zine-s3-picnic" src="${z.spread3.picnicImg}" alt="" aria-hidden="true" />
          </div>
          <p class="zine-s3-quote">${z.spread3.quote[lang]}</p>
        </header>

        <svg class="zine-s3-arrow js-draw-svg" viewBox="0 0 1080 1410" preserveAspectRatio="none" aria-hidden="true">
          <path d="M188 232 C158 242, 148 265, 168 276 C182 284, 192 270, 178 262 C162 254, 148 276, 166 296"
                fill="none" stroke="#1B40B4" stroke-width="2.1" stroke-linecap="round" />
          <path d="M156 291 L167 299 L172 285" fill="none" stroke="#1B40B4" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
        </svg>

        ${z.spread3.ornaments.map(zineOrnamentHtml).join("")}
        ${z.spread3.clips.map(zineClipHtml).join("")}
        ${z.spread3.items.map((item) => zineItemHtml(item, lang)).join("")}

        <p class="zine-s3-sign">${z.spread3.footerSign[lang]}</p>
      </div>
    </section>

    <div class="personal-back-wrap">
      <button type="button" class="btn-minimal" id="backToWorkBtn">${I18N[lang].personal.backToWork}</button>
    </div>
  `;

  document.getElementById("backToWorkBtn").addEventListener("click", () => {
    state.mode = "work";
    syncUrl();
    renderHeaderAndText();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Unified 48-photo full-resolution Lightbox gallery across all 3 spreads
  const allPersonalImages = [
    ...z.spread1.items,
    ...z.spread2.items,
    ...z.spread3.items
  ].map((item) => ({
    src: item.fullSrc,
    caption: item.caption ? item.caption[lang] : "OFF DUTY · TOKYO"
  }));

  root.querySelectorAll(".js-personal-photo").forEach((el) => {
    const src = el.dataset.fullSrc;
    const open = () => {
      const idx = allPersonalImages.findIndex((item) => item.src === src);
      openLightbox(allPersonalImages, idx >= 0 ? idx : 0, el);
    };
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  setupZineInteractions(root);
}

/* ==========================================================================
   WORKS (5 Full Cases + Quiet Other Work)
   ========================================================================== */
function renderWorks() {
  const lang = state.lang;
  const w = I18N[lang].work;
  const listEl = document.getElementById("worksList");

  listEl.innerHTML = CASES.map((c) => {
    const metaParts = [];
    if (c.year) {
      metaParts.push(`<span class="mono">${c.year}</span>`);
    }
    if (c.subtitle && c.subtitle[lang]) {
      metaParts.push(`<span>${c.subtitle[lang]}</span>`);
    }
    const metaHtml = metaParts.join(`<span aria-hidden="true">·</span>`);
    const coverStyle = c.coverPosition ? ` style="object-position: ${c.coverPosition};"` : "";

    return `
      <article class="work-row" data-case-id="${c.id}" tabindex="0" role="button" aria-label="${c.title[lang]}">
        <div class="work-no-col">
          <span>${c.no}</span>
          <span class="work-no-dot" aria-hidden="true"></span>
        </div>

        <div class="work-info">
          ${metaHtml ? `<div class="work-meta-top">${metaHtml}</div>` : ""}
          <h3 class="work-title">${c.title[lang]}</h3>
          <p class="work-summary">${c.summary[lang]}</p>
          <div class="work-bottom">
            <span class="work-metric">${c.headlineMetric[lang]}</span>
            <span class="work-cta">${w.viewCase} →</span>
          </div>
        </div>

        <div class="work-thumb">
          <img src="${c.cover}" alt="${c.title[lang]}" loading="lazy"${coverStyle} />
        </div>
      </article>`;
  }).join("");

  listEl.querySelectorAll(".work-row").forEach((row) => {
    const open = () => openCaseModal(row.dataset.caseId, { pushHistory: true, triggerEl: row });
    row.addEventListener("click", open);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  // Quiet Other Work subsection (1 image + 1 sentence, no modal)
  document.getElementById("otherWorkGrid").innerHTML = OTHER_WORK.map(
    (item) => `
      <figure class="other-work-card">
        <div class="other-work-thumb">
          <img src="${item.image}" alt="${item.alt[lang]}" loading="lazy"${item.fit ? ` style="object-fit: ${item.fit};"` : ""} />
        </div>
        <figcaption class="other-work-caption">${item.text[lang]}</figcaption>
      </figure>`
  ).join("");
}

/* ==========================================================================
   CAREER & EDUCATION
   ========================================================================== */
function renderCareer() {
  const lang = state.lang;
  const listEl = document.getElementById("careerList");

  listEl.innerHTML = CAREER.map((item) => {
    const isOpen = state.openCareerIds.has(item.id);
    const period = lang === "zh" ? item.periodZh : lang === "en" ? item.periodEn : item.period;
    const bullets = (item.bullets && item.bullets[lang]) || [];
    const bulletsHtml =
      bullets.length > 0
        ? `<ul class="career-bullets">${bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
        : "";

    return `
      <article class="career-item ${item.highlight ? "career-item--highlight" : ""} ${isOpen ? "is-open" : ""}" data-career-id="${item.id}">
        <button type="button" class="career-trigger" aria-expanded="${isOpen}">
          <span class="career-period">${period}</span>
          <div>
            <h3 class="career-company">${item.company[lang]}</h3>
            <p class="career-role">${item.role[lang]}</p>
          </div>
          <span class="career-toggle" aria-hidden="true">+</span>
        </button>
        <div class="career-detail">
          <p class="career-summary">${item.summary[lang]}</p>
          ${bulletsHtml}
        </div>
      </article>`;
  }).join("");

  listEl.querySelectorAll(".career-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const parent = btn.closest(".career-item");
      const id = parent.dataset.careerId;
      if (state.openCareerIds.has(id)) {
        state.openCareerIds.delete(id);
      } else {
        state.openCareerIds.add(id);
      }
      renderCareer();
    });
  });

  // Education subsection
  const eduLines = EDUCATION[lang] || [];
  document.getElementById("educationList").innerHTML = eduLines.map((line) => `<li>${line}</li>`).join("");
}

function renderProfileAndAwards() {
  const lang = state.lang;

  document.getElementById("prGrid").innerHTML = SELF_PR.map(
    (p) => `
      <article class="pr-item">
        <div class="pr-no">${p.no}</div>
        <h3 class="pr-title">${p.title[lang]}</h3>
        <p class="pr-body">${p.body[lang]}</p>
      </article>`
  ).join("");

  document.getElementById("skillsList").innerHTML = SKILLS.map(
    (s) => `
      <div class="skill-row">
        <div class="skill-label">${s.label[lang]}</div>
        <ul class="skill-items">
          ${s.items[lang].map((line) => `<li>${line}</li>`).join("")}
        </ul>
      </div>`
  ).join("");

  document.getElementById("awardsList").innerHTML = AWARDS.map(
    (a) => `
      <li class="award-row">
        <span class="award-year">${a.year}</span>
        <span class="award-name">${a[lang]}</span>
      </li>`
  ).join("");

  document.getElementById("clientsGrid").innerHTML = CLIENT_NAMES.map(
    (name) => `<div class="client-cell">${name}</div>`
  ).join("");
}

/* ==========================================================================
   NATIVE DIALOG HELPERS (Backdrop click + Focus restoration)
   ========================================================================== */
function attachBackdropClose(dialogEl, backdropTargetEl = dialogEl) {
  let pointerDownOnBackdrop = false;
  dialogEl.addEventListener("pointerdown", (e) => {
    pointerDownOnBackdrop = e.target === backdropTargetEl || e.target === dialogEl;
  });
  dialogEl.addEventListener("pointerup", (e) => {
    if (pointerDownOnBackdrop && (e.target === backdropTargetEl || e.target === dialogEl)) {
      dialogEl.close();
    }
    pointerDownOnBackdrop = false;
  });
}

function renderStarContent(value) {
  if (Array.isArray(value)) {
    return value.length > 0 ? `<ul>${value.map((item) => `<li>${item}</li>`).join("")}</ul>` : "";
  }
  return value ? `<p>${value}</p>` : "";
}

/* ==========================================================================
   CASE STUDY MODAL (?case=<id> Deep Link + History Back + Focus Management)
   ========================================================================== */
function openCaseModal(caseId, { pushHistory = false, replaceHistory = false, triggerEl = null } = {}) {
  const idx = CASES.findIndex((c) => c.id === caseId);
  if (idx === -1) return;

  const modal = document.getElementById("caseModal");
  const wasOpen = modal.open;

  if (!wasOpen) {
    state.lastModalTriggerEl = triggerEl || document.activeElement;
  }
  state.activeCaseId = caseId;
  state.lastModalCaseId = caseId;

  const lang = state.lang;
  const c = CASES[idx];
  const m = I18N[lang].work.modal;
  const body = document.getElementById("modalBody");

  document.getElementById("modalCaseNo").textContent = c.year ? `CASE ${c.no} — ${c.year}` : `CASE ${c.no}`;
  document.getElementById("modalCloseBtn").textContent = `${m.close} ×`;

  const prevCase = CASES[(idx - 1 + CASES.length) % CASES.length];
  const nextCase = CASES[(idx + 1) % CASES.length];
  document.getElementById("modalPrevBtn").textContent = `← ${prevCase.no} ${m.prev}`;
  document.getElementById("modalNextBtn").textContent = `${m.next} ${nextCase.no} →`;
  document.getElementById("modalPrevBtn").onclick = () => openCaseModal(prevCase.id, { replaceHistory: true });
  document.getElementById("modalNextBtn").onclick = () => openCaseModal(nextCase.id, { replaceHistory: true });

  const metricsHtml =
    Array.isArray(c.metrics) && c.metrics.length > 0
      ? `<div class="modal-metrics">
          ${c.metrics
            .map(
              (mt) => `
              <div>
                <div class="modal-metric-val">${mt.value}</div>
                <div class="modal-metric-lbl">${mt.label[lang]}</div>
              </div>`
            )
            .join("")}
        </div>`
      : "";

  const noteHtml = c.modalNote && c.modalNote[lang] ? `<p class="modal-note">${c.modalNote[lang]}</p>` : "";

  body.innerHTML = `
    ${c.subtitle && c.subtitle[lang] ? `<div class="modal-meta">${c.subtitle[lang]}</div>` : ""}
    <h2 class="modal-title" id="modalTitle">${c.title[lang]}</h2>
    <p class="modal-summary">${c.summary[lang]}</p>

    ${metricsHtml}

    <div class="star-sections">
      <div class="star-block">
        <h4>${m.situation}</h4>
        ${renderStarContent(c.star.s[lang])}
      </div>
      <div class="star-block">
        <h4>${m.task}</h4>
        ${renderStarContent(c.star.t[lang])}
      </div>
      <div class="star-block">
        <h4>${m.action}</h4>
        ${renderStarContent(c.star.a[lang])}
      </div>
      <div class="star-block">
        <h4>${m.result}</h4>
        ${renderStarContent(c.star.r[lang])}
      </div>
    </div>

    <h3 class="modal-gallery-title">${m.gallery} (${c.gallery.length})</h3>
    <div class="modal-gallery">
      ${c.gallery
        .map(
          (img, i) => `
          <figure class="gallery-item" data-img-index="${i}" tabindex="0" role="button" aria-label="${img.caption[lang]}">
            <div class="gallery-img-wrap">
              <img src="${img.src}" alt="${img.caption[lang]}" loading="lazy" />
            </div>
            <figcaption>${img.caption[lang]}</figcaption>
          </figure>`
        )
        .join("")}
    </div>

    ${noteHtml}
  `;

  body.scrollTop = 0;

  body.querySelectorAll(".gallery-item").forEach((fig) => {
    const open = () => {
      openLightbox(
        c.gallery.map((g) => ({ src: g.src, caption: g.caption[lang] })),
        Number(fig.dataset.imgIndex),
        fig
      );
    };
    fig.addEventListener("click", open);
    fig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  if (pushHistory && !wasOpen) {
    syncUrl({ push: true, caseId });
    state.pushedCaseHistory = true;
  } else if (replaceHistory) {
    syncUrl({ push: false, caseId });
  }

  if (!wasOpen) {
    state.closingModalFromPopstate = false;
    modal.showModal();
  }

  // Move keyboard focus explicitly into the modal
  requestAnimationFrame(() => {
    const closeBtn = document.getElementById("modalCloseBtn");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  });
}

function handleCaseModalClosed() {
  const closedCaseId = state.lastModalCaseId;
  const fromPopstate = state.closingModalFromPopstate;
  state.closingModalFromPopstate = false;
  state.activeCaseId = null;

  if (!fromPopstate) {
    if (state.pushedCaseHistory) {
      state.pushedCaseHistory = false;
      window.history.back();
    } else {
      syncUrl({ push: false, caseId: null });
    }
  } else {
    state.pushedCaseHistory = false;
  }

  // Restore keyboard focus to the originating trigger element
  const fallbackRow = closedCaseId ? document.querySelector(`.work-row[data-case-id="${closedCaseId}"]`) : null;
  const target =
    state.lastModalTriggerEl && state.lastModalTriggerEl.isConnected
      ? state.lastModalTriggerEl
      : fallbackRow;
  state.lastModalTriggerEl = null;

  if (target && typeof target.focus === "function") {
    requestAnimationFrame(() => target.focus({ preventScroll: true }));
  }
}

/* ==========================================================================
   LIGHTBOX (Native Modal Dialog)
   ========================================================================== */
function openLightbox(images, index, triggerEl = null) {
  state.lightboxImages = images;
  state.lightboxIndex = index;
  state.lastLightboxTriggerEl = triggerEl || document.activeElement;
  renderLightbox();
  const lb = document.getElementById("lightbox");
  if (!lb.open) {
    lb.showModal();
  }
  requestAnimationFrame(() => {
    document.getElementById("lightboxClose").focus({ preventScroll: true });
  });
}

function renderLightbox() {
  const item = state.lightboxImages[state.lightboxIndex];
  if (!item) return;
  document.getElementById("lightboxImg").src = item.src;
  document.getElementById("lightboxImg").alt = item.caption;
  document.getElementById("lightboxCaption").textContent = `${state.lightboxIndex + 1} / ${state.lightboxImages.length}　—　${item.caption}`;
}

function handleLightboxClosed() {
  const target = state.lastLightboxTriggerEl;
  state.lastLightboxTriggerEl = null;
  if (target && target.isConnected && typeof target.focus === "function") {
    requestAnimationFrame(() => target.focus({ preventScroll: true }));
  }
}

/* ==========================================================================
   ROUTE A MICRO-INTERACTIONS (CountUp, Magnet, SVG Draw-In, Gentle Tilt)
   ========================================================================== */
function animateMetricValue(el) {
  const raw = el.dataset.target || el.textContent;
  const match = raw.match(/^(.*?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return;

  const [, prefix, numStr, suffix] = match;
  const targetNum = parseFloat(numStr);
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
  const duration = 720;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = targetNum * eased;
    el.textContent =
      progress >= 1
        ? raw
        : `${prefix}${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function setupMetricsCountUp() {
  if (prefersReducedMotion() || state.metricsAnimated) return;
  const strip = document.getElementById("metricsStrip");
  if (!strip) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !state.metricsAnimated) {
          state.metricsAnimated = true;
          strip.querySelectorAll(".metric-value").forEach(animateMetricValue);
          observer.disconnect();
        }
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(strip);
}

function setupMagnetButtons() {
  if (prefersReducedMotion() || !hasFinePointer()) return;

  const attach = (el) => {
    if (el.dataset.magnetBound) return;
    el.dataset.magnetBound = "1";
    const maxShift = 4;

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * maxShift;
      const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * maxShift;
      el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
    });

    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  };

  document.querySelectorAll(".btn-minimal, .mode-btn").forEach(attach);
}

function setupZineInteractions(root) {
  if (prefersReducedMotion()) return;

  // 1) SVG Scroll Draw-In for Spread 1 Crimson Threads & Spread 2/3 Curly Arrows
  const svgs = root.querySelectorAll(".js-draw-svg");
  svgs.forEach((svg) => {
    svg.querySelectorAll("path").forEach((path) => {
      if (path.hasAttribute("stroke-dasharray")) return; // preserve intentional dashed arrow
      try {
        const len = path.getTotalLength();
        path.style.strokeDasharray = `${len}`;
        path.style.strokeDashoffset = `${len}`;
      } catch {
        // Ignore if SVG is hidden during measurement
      }
    });
  });

  const svgObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-drawn");
          svgObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  svgs.forEach((svg) => svgObserver.observe(svg));

  // 2) Subtle Tactile 3D Tilt on Polaroids & 35mm Film Frames (desktop fine pointer only)
  if (!hasFinePointer()) return;
  root.querySelectorAll(".zine-item--polaroid, .zine-item--film").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(px * 7).toFixed(2)}deg`);
      card.classList.add("is-tilting");
    });

    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    });
  });
}

function setupScrollReveal() {
  if (prefersReducedMotion()) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ==========================================================================
   MASTER RENDER & EVENTS
   ========================================================================== */
function renderAll() {
  renderHeaderAndText();
  renderWorks();
  renderCareer();
  renderProfileAndAwards();
  renderPersonal();
  setupMagnetButtons();

  if (state.activeCaseId) {
    openCaseModal(state.activeCaseId, { replaceHistory: true });
  }
}

function initEvents() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenuDialog = document.getElementById("mobileMenuDialog");
  const mobileMenuClose = document.getElementById("mobileMenuClose");
  const caseModal = document.getElementById("caseModal");
  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightboxStage");

  // Mode toggle
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (caseModal.open) {
        caseModal.close();
      }
      state.mode = btn.dataset.mode;
      syncUrl();
      renderHeaderAndText();
      if (state.mode === "personal") {
        // Re-measure SVG lengths now that personalView is visible
        renderPersonal();
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Language toggle
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      syncUrl();
      renderAll();
    });
  });

  // Mobile Menu Drawer (Native Dialog)
  mobileMenuBtn.addEventListener("click", () => {
    state.menuClosedViaNavLink = false;
    mobileMenuBtn.setAttribute("aria-expanded", "true");
    mobileMenuDialog.showModal();
  });

  mobileMenuClose.addEventListener("click", () => {
    mobileMenuDialog.close();
  });

  attachBackdropClose(mobileMenuDialog);

  mobileMenuDialog.querySelectorAll(".mobile-drawer-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      state.menuClosedViaNavLink = true;
      mobileMenuDialog.close();
    });
  });

  mobileMenuDialog.addEventListener("close", () => {
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    if (!state.menuClosedViaNavLink) {
      requestAnimationFrame(() => mobileMenuBtn.focus({ preventScroll: true }));
    }
    state.menuClosedViaNavLink = false;
  });

  // Copy email
  document.getElementById("copyEmailBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    showToast(`${I18N[state.lang].work.copiedEmail} (${EMAIL})`);
  });

  // Case Modal (Native Dialog)
  document.getElementById("modalCloseBtn").addEventListener("click", () => caseModal.close());
  attachBackdropClose(caseModal);
  caseModal.addEventListener("close", handleCaseModalClosed);

  // Lightbox (Native Dialog)
  document.getElementById("lightboxClose").addEventListener("click", () => lightbox.close());
  attachBackdropClose(lightbox, lightboxStage);
  lightbox.addEventListener("close", handleLightboxClosed);

  document.getElementById("lightboxPrev").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxImages.length) % state.lightboxImages.length;
    renderLightbox();
  });

  document.getElementById("lightboxNext").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxImages.length;
    renderLightbox();
  });

  // Lightbox ArrowLeft / ArrowRight shortcuts (Escape handled natively by <dialog>)
  document.addEventListener("keydown", (e) => {
    if (!lightbox.open) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      document.getElementById("lightboxPrev").click();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      document.getElementById("lightboxNext").click();
    }
  });

  // Browser Back / Forward sync for ?case=<id>
  window.addEventListener("popstate", () => {
    if (lightbox.open) {
      lightbox.close();
    }
    const p = new URLSearchParams(window.location.search);
    const nextLang = validLangs.includes(p.get("lang")) ? p.get("lang") : state.lang;
    const nextCaseId = p.get("case");
    const validNextCase = nextCaseId && findCaseById(nextCaseId) ? nextCaseId : null;

    if (nextLang !== state.lang) {
      state.lang = nextLang;
      renderHeaderAndText();
      renderWorks();
      renderCareer();
      renderProfileAndAwards();
      renderPersonal();
    }

    if (validNextCase) {
      if (state.mode !== "work") {
        state.mode = "work";
        renderHeaderAndText();
      }
      openCaseModal(validNextCase, { pushHistory: false, replaceHistory: false });
    } else if (caseModal.open) {
      state.closingModalFromPopstate = true;
      caseModal.close();
    }
  });
}

// Boot
syncUrl({ caseId: validInitialCase });
renderAll();
initEvents();
setupScrollReveal();
setupMetricsCountUp();

if (validInitialCase) {
  openCaseModal(validInitialCase, { pushHistory: false, replaceHistory: false });
}
