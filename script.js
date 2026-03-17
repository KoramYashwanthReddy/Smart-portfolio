const typedText = document.getElementById("typedText");
const phrases = [
  "Hi, I'm Alex Carter, a Full Stack Developer.",
  "I build scalable systems and polished interfaces.",
  "Shipping reliable products with backend excellence.",
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = phrases[phraseIndex];
  typedText.textContent = deleting
    ? current.substring(0, charIndex--)
    : current.substring(0, charIndex++);

  if (!deleting && charIndex === current.length + 1) {
    deleting = true;
    setTimeout(typeLoop, 1300);
    return;
  }

  if (deleting && charIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }

  setTimeout(typeLoop, deleting ? 35 : 60);
}

typeLoop();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => {
  observer.observe(el);
});

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${Math.min(i * 40, 240)}ms`;
});

const navbar = document.getElementById("navbar");
const accentToggle = document.getElementById("accentToggle");
const navClock = document.getElementById("navClock");
const accentPanel = document.getElementById("accentPanel");
const accentSwatches = Array.from(document.querySelectorAll(".accent-swatch"));
const randomAccentBtn = document.getElementById("randomAccentBtn");
const multiAccentBtn = document.getElementById("multiAccentBtn");
const shortcutBtn = document.getElementById("shortcutBtn");
const shortcutsModal = document.getElementById("shortcutsModal");
const closeShortcuts = document.getElementById("closeShortcuts");
const shortcutsOverlay = document.getElementById("shortcutsOverlay");
const paletteModal = document.getElementById("paletteModal");
const paletteOverlay = document.getElementById("paletteOverlay");
const paletteInput = document.getElementById("paletteInput");
const paletteList = document.getElementById("paletteList");
const modeToggleBtn = document.getElementById("modeToggleBtn");
const modeMenu = document.getElementById("modeMenu");
const modeDark = document.getElementById("modeDark");
const modeRecruiter = document.getElementById("modeRecruiter");
const modeFocus = document.getElementById("modeFocus");
const modeFounder = document.getElementById("modeFounder");
const modeInterview = document.getElementById("modeInterview");
const modeMinimal = document.getElementById("modeMinimal");
const modePerformance = document.getElementById("modePerformance");
const modeMentor = document.getElementById("modeMentor");
const modeMotion = document.getElementById("modeMotion");
const modeSummary = document.getElementById("modeSummary");
const welcomeGate = document.getElementById("welcomeGate");
const welcomeTitle = document.getElementById("welcomeTitle");
const welcomeLine = document.getElementById("welcomeLine");
const welcomeProgressFill = document.getElementById("welcomeProgressFill");
const visitorNameInput = document.getElementById("visitorNameInput");
const enterPortfolioBtn = document.getElementById("enterPortfolioBtn");
const skipWelcomeBtn = document.getElementById("skipWelcomeBtn");
const visitorGreeting = document.getElementById("visitorGreeting");
const welcomeIntents = document.getElementById("welcomeIntents");
const welcomeTip = document.getElementById("welcomeTip");
const welcomeSurpriseBtn = document.getElementById("welcomeSurpriseBtn");
const welcomeCountdown = document.getElementById("welcomeCountdown");
const welcomePaths = document.getElementById("welcomePaths");
const welcomeChecklist = document.getElementById("welcomeChecklist");
const welcomeSpotlight = document.getElementById("welcomeSpotlight");
const welcomeThemePreviewBtn = document.getElementById("welcomeThemePreviewBtn");
const welcomeCompactBtn = document.getElementById("welcomeCompactBtn");

function setDarkMode(enabled) {
  if (enabled) {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("portfolio-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("portfolio-theme", "light");
  }
  if (modeDark) modeDark.checked = enabled;
  updateModeSummary();
}

function setFocusMode(enabled) {
  document.body.classList.toggle("focus-mode", enabled);
  localStorage.setItem("portfolio-focus-mode", String(enabled));
  if (modeFocus) modeFocus.checked = enabled;
  updateModeSummary();
}

function setRecruiterMode(enabled) {
  document.body.classList.toggle("recruiter-mode", enabled);
  localStorage.setItem("portfolio-recruiter-mode", String(enabled));
  if (modeRecruiter) modeRecruiter.checked = enabled;
  updateModeSummary();
}

function setFounderMode(enabled) {
  document.body.classList.toggle("founder-mode", enabled);
  localStorage.setItem("portfolio-founder-mode", String(enabled));
  if (modeFounder) modeFounder.checked = enabled;
  updateModeSummary();
}

function setInterviewMode(enabled) {
  document.body.classList.toggle("interview-mode", enabled);
  localStorage.setItem("portfolio-interview-mode", String(enabled));
  if (modeInterview) modeInterview.checked = enabled;
  updateModeSummary();
}

function setMinimalMode(enabled) {
  document.body.classList.toggle("minimal-mode", enabled);
  localStorage.setItem("portfolio-minimal-mode", String(enabled));
  if (modeMinimal) modeMinimal.checked = enabled;
  updateModeSummary();
}

function setPerformanceMode(enabled) {
  document.body.classList.toggle("performance-mode", enabled);
  localStorage.setItem("portfolio-performance-mode", String(enabled));
  if (modePerformance) modePerformance.checked = enabled;
  if (enabled) setMotionMode(false);
  updateModeSummary();
}

function setMentorMode(enabled) {
  document.body.classList.toggle("mentor-mode", enabled);
  localStorage.setItem("portfolio-mentor-mode", String(enabled));
  if (modeMentor) modeMentor.checked = enabled;
  updateModeSummary();
}

function setMotionMode(enabled) {
  document.body.classList.toggle("motion-lite", !enabled);
  localStorage.setItem("portfolio-motion-mode", enabled ? "rich" : "lite");
  if (modeMotion) modeMotion.checked = enabled;
  if (enabled && modePerformance?.checked) {
    modePerformance.checked = false;
    document.body.classList.remove("performance-mode");
    localStorage.setItem("portfolio-performance-mode", "false");
  }
  updateModeSummary();
}

function updateModeSummary() {
  if (!modeSummary) return;
  const active = [
    modeDark?.checked,
    modeRecruiter?.checked,
    modeFocus?.checked,
    modeFounder?.checked,
    modeInterview?.checked,
    modeMinimal?.checked,
    modePerformance?.checked,
    modeMentor?.checked,
    modeMotion?.checked === false ? true : false,
  ].filter(Boolean).length;
  modeSummary.textContent = `${active} mode${active === 1 ? "" : "s"} active`;
}

const storedTheme = localStorage.getItem("portfolio-theme") === "dark";
const storedFocusMode = localStorage.getItem("portfolio-focus-mode") === "true";
const storedRecruiterMode = localStorage.getItem("portfolio-recruiter-mode") === "true";
const storedFounderMode = localStorage.getItem("portfolio-founder-mode") === "true";
const storedInterviewMode = localStorage.getItem("portfolio-interview-mode") === "true";
const storedMinimalMode = localStorage.getItem("portfolio-minimal-mode") === "true";
const storedPerformanceMode = localStorage.getItem("portfolio-performance-mode") === "true";
const storedMentorMode = localStorage.getItem("portfolio-mentor-mode") === "true";
const storedMotionMode = localStorage.getItem("portfolio-motion-mode") !== "lite";

setDarkMode(storedTheme);
setFocusMode(storedFocusMode);
setRecruiterMode(storedRecruiterMode);
setFounderMode(storedFounderMode);
setInterviewMode(storedInterviewMode);
setMinimalMode(storedMinimalMode);
setPerformanceMode(storedPerformanceMode);
setMentorMode(storedMentorMode);
setMotionMode(storedPerformanceMode ? false : storedMotionMode);
updateModeSummary();

if (modeToggleBtn && modeMenu) {
  modeToggleBtn.addEventListener("click", () => {
    const open = modeMenu.classList.toggle("open");
    modeMenu.setAttribute("aria-hidden", String(!open));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".mode-control")) {
      modeMenu.classList.remove("open");
      modeMenu.setAttribute("aria-hidden", "true");
    }
  });
}

modeDark?.addEventListener("change", () => {
  setDarkMode(Boolean(modeDark.checked));
  showToast(modeDark.checked ? "Dark mode enabled." : "Dark mode disabled.");
  updateModeSummary();
});
modeFocus?.addEventListener("change", () => {
  setFocusMode(Boolean(modeFocus.checked));
  showToast(modeFocus.checked ? "Focus mode enabled." : "Focus mode disabled.");
  updateModeSummary();
});
modeRecruiter?.addEventListener("change", () => {
  setRecruiterMode(Boolean(modeRecruiter.checked));
  showToast(modeRecruiter.checked ? "Recruiter mode enabled." : "Recruiter mode disabled.");
  updateModeSummary();
});
modeFounder?.addEventListener("change", () => {
  setFounderMode(Boolean(modeFounder.checked));
  showToast(modeFounder.checked ? "Founder mode enabled." : "Founder mode disabled.");
  updateModeSummary();
});
modeInterview?.addEventListener("change", () => {
  setInterviewMode(Boolean(modeInterview.checked));
  showToast(modeInterview.checked ? "Interview mode enabled." : "Interview mode disabled.");
  updateModeSummary();
});
modeMinimal?.addEventListener("change", () => {
  setMinimalMode(Boolean(modeMinimal.checked));
  showToast(modeMinimal.checked ? "Minimal mode enabled." : "Minimal mode disabled.");
  updateModeSummary();
});
modePerformance?.addEventListener("change", () => {
  setPerformanceMode(Boolean(modePerformance.checked));
  showToast(modePerformance.checked ? "Performance mode enabled." : "Performance mode disabled.");
  updateModeSummary();
});
modeMentor?.addEventListener("change", () => {
  setMentorMode(Boolean(modeMentor.checked));
  showToast(modeMentor.checked ? "Mentor mode enabled." : "Mentor mode disabled.");
  updateModeSummary();
});
modeMotion?.addEventListener("change", () => {
  setMotionMode(Boolean(modeMotion.checked));
  showToast(modeMotion.checked ? "Rich motion enabled." : "Motion-lite mode enabled.");
  updateModeSummary();
});

if (navClock) {
  const updateClock = () => {
    navClock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };
  updateClock();
  setInterval(updateClock, 1000);
}

const accentPresets = {
  blue: { primary: "#1260ff", secondary: "#00b8a9", accent: "#ff7a59" },
  teal: { primary: "#0ea5a4", secondary: "#84cc16", accent: "#22d3ee" },
  orange: { primary: "#f97316", secondary: "#ec4899", accent: "#8b5cf6" },
};

function randomHexColor() {
  const hex = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0");
  return `#${hex}`;
}

function applyCustomAccent(primary, secondary, accent) {
  document.documentElement.style.setProperty("--primary", primary);
  document.documentElement.style.setProperty("--secondary", secondary);
  document.documentElement.style.setProperty("--accent", accent);
  localStorage.setItem("portfolio-accent", "custom");
  accentSwatches.forEach((sw) => sw.classList.remove("active"));
}

function applyAccent(name) {
  const preset = accentPresets[name] || accentPresets.blue;
  document.documentElement.style.setProperty("--primary", preset.primary);
  document.documentElement.style.setProperty("--secondary", preset.secondary);
  document.documentElement.style.setProperty("--accent", preset.accent);
  localStorage.setItem("portfolio-accent", name);
  accentSwatches.forEach((sw) => sw.classList.toggle("active", sw.dataset.accent === name));
}

const visitorNameKey = "portfolio-visitor-name";
const welcomeSeenKey = "portfolio-welcome-seen";
const welcomeIntentKey = "portfolio-welcome-intent";
const welcomePathKey = "portfolio-welcome-path";
const sessionIdKey = "portfolio-session-id";

function applyVisitorName(name) {
  const clean = (name || "").trim();
  const label = clean || "Visitor";
  if (visitorGreeting) {
    visitorGreeting.textContent = `Welcome, ${label}`;
  }
  if (welcomeTitle) {
    welcomeTitle.textContent = clean ? `Welcome back, ${clean}` : "Welcome";
  }
}

const storedVisitorName = localStorage.getItem(visitorNameKey) || "";
if (visitorNameInput) visitorNameInput.value = storedVisitorName;
applyVisitorName(storedVisitorName);

if (welcomeGate && welcomeProgressFill) {
  document.body.classList.add("gate-open");
  const intentTargets = {
    recruiter: "recruiter",
    engineer: "projects",
    founder: "impact",
  };
  const pathTargets = {
    fast: "recruiter",
    deep: "projects",
    live: "services",
  };
  const intentTips = {
    recruiter: "Showing impact and hiring signals first.",
    engineer: "Highlighting architecture and code execution first.",
    founder: "Focusing on product outcomes and delivery speed first.",
  };
  const spotlightLines = [
    "Spotlight: Systems architecture with measurable product outcomes.",
    "Spotlight: API-first delivery with strong reliability and uptime.",
    "Spotlight: Product velocity with clean DX and maintainable code.",
    "Spotlight: Recruiter-first proof points and fast decision signals.",
  ];
  let spotlightIndex = 0;
  let selectedIntent = localStorage.getItem(welcomeIntentKey) || "recruiter";
  let selectedPath = localStorage.getItem(welcomePathKey) || "fast";
  let autoEnterLeft = 12;
  let themePreviewTimer = null;

  const updateChecklist = () => {
    if (!welcomeChecklist) return;
    const hasName = (visitorNameInput?.value || "").trim().length >= 2;
    const checks = {
      intent: Boolean(selectedIntent),
      path: Boolean(selectedPath),
      name: hasName,
    };
    welcomeChecklist.querySelectorAll(".check-item").forEach((item) => {
      const key = item.dataset.check || "";
      item.classList.toggle("done", Boolean(checks[key]));
    });
  };

  const setPath = (path) => {
    selectedPath = path;
    welcomePaths?.querySelectorAll(".welcome-path-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.path === selectedPath);
    });
    updateChecklist();
  };

  if (welcomeIntents) {
    welcomeIntents.querySelectorAll(".welcome-intent-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.intent === selectedIntent);
      btn.addEventListener("click", () => {
        selectedIntent = btn.dataset.intent || "recruiter";
        welcomeIntents.querySelectorAll(".welcome-intent-btn").forEach((node) =>
          node.classList.toggle("active", node === btn)
        );
        if (welcomeTip) welcomeTip.textContent = intentTips[selectedIntent];
        updateChecklist();
      });
    });
  }

  welcomePaths?.querySelectorAll(".welcome-path-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.path === selectedPath);
    btn.addEventListener("click", () => {
      setPath(btn.dataset.path || "fast");
    });
  });

  if (welcomeTip) welcomeTip.textContent = intentTips[selectedIntent];
  if (welcomeSpotlight) welcomeSpotlight.textContent = spotlightLines[0];
  updateChecklist();

  welcomeSurpriseBtn?.addEventListener("click", () => {
    const intents = ["recruiter", "engineer", "founder"];
    const paths = ["fast", "deep", "live"];
    selectedIntent = intents[Math.floor(Math.random() * intents.length)];
    setPath(paths[Math.floor(Math.random() * paths.length)]);
    welcomeIntents?.querySelectorAll(".welcome-intent-btn").forEach((node) =>
      node.classList.toggle("active", node.dataset.intent === selectedIntent)
    );
    if (welcomeTip) welcomeTip.textContent = `Surprise mode: ${intentTips[selectedIntent]}`;
    const accents = ["blue", "teal", "orange"];
    applyAccent(accents[Math.floor(Math.random() * accents.length)]);
    updateChecklist();
  });

  welcomeThemePreviewBtn?.addEventListener("click", () => {
    if (themePreviewTimer) {
      clearInterval(themePreviewTimer);
      themePreviewTimer = null;
      welcomeThemePreviewBtn.textContent = "Preview Themes";
      return;
    }
    const accents = ["blue", "teal", "orange"];
    let i = accents.indexOf(localStorage.getItem("portfolio-accent") || "blue");
    welcomeThemePreviewBtn.textContent = "Stop Preview";
    themePreviewTimer = setInterval(() => {
      i = (i + 1) % accents.length;
      applyAccent(accents[i]);
    }, 850);
  });

  const rotatingTips = [
    "Tip: use '/' to jump directly into project search.",
    "Tip: open CMD panel and run 'help' for hidden commands.",
    "Tip: switch role filters in testimonials to view social proof quickly.",
  ];
  let tipIndex = 0;
  const tipTimer = setInterval(() => {
    if (!welcomeTip) return;
    if (welcomeTip.textContent && welcomeTip.textContent.includes("Showing")) return;
    tipIndex = (tipIndex + 1) % rotatingTips.length;
    welcomeTip.textContent = rotatingTips[tipIndex];
  }, 1800);

  const spotlightTimer = setInterval(() => {
    if (!welcomeSpotlight) return;
    spotlightIndex = (spotlightIndex + 1) % spotlightLines.length;
    welcomeSpotlight.textContent = spotlightLines[spotlightIndex];
  }, 2200);

  const countdownTimer = setInterval(() => {
    autoEnterLeft = Math.max(0, autoEnterLeft - 1);
    if (welcomeCountdown) welcomeCountdown.textContent = `Auto-enter ready in ${autoEnterLeft}s`;
    if (autoEnterLeft === 0) {
      clearInterval(countdownTimer);
      if (welcomeCountdown) welcomeCountdown.textContent = "Auto-enter armed. Press Enter.";
    }
  }, 1000);

  let welcomeProgress = localStorage.getItem(welcomeSeenKey) === "true" ? 84 : 0;
  welcomeProgressFill.style.width = `${welcomeProgress}%`;
  if (welcomeLine) {
    welcomeLine.textContent =
      welcomeProgress >= 84 ? "Fast-track ready. Finalizing UI modules..." : "Booting product interface...";
  }
  const bootTimer = setInterval(() => {
    welcomeProgress = Math.min(100, welcomeProgress + (welcomeProgress < 70 ? 5 : 2));
    welcomeProgressFill.style.width = `${welcomeProgress}%`;
    if (welcomeLine) {
      if (welcomeProgress < 40) welcomeLine.textContent = "Loading design tokens and interactions...";
      else if (welcomeProgress < 80) welcomeLine.textContent = "Compiling portfolio modules and analytics...";
      else welcomeLine.textContent = "Experience ready. Enter when you are ready.";
    }
    if (welcomeProgress >= 100) clearInterval(bootTimer);
  }, 70);

  const closeWelcome = (skipScroll = false) => {
    clearInterval(tipTimer);
    clearInterval(spotlightTimer);
    clearInterval(countdownTimer);
    if (themePreviewTimer) {
      clearInterval(themePreviewTimer);
      themePreviewTimer = null;
      if (welcomeThemePreviewBtn) welcomeThemePreviewBtn.textContent = "Preview Themes";
    }
    const name = (visitorNameInput?.value || "").trim();
    if (name) localStorage.setItem(visitorNameKey, name);
    applyVisitorName(name || storedVisitorName);
    localStorage.setItem(welcomeSeenKey, "true");
    localStorage.setItem(welcomeIntentKey, selectedIntent);
    localStorage.setItem(welcomePathKey, selectedPath);
    welcomeGate.classList.add("hide");
    welcomeGate.setAttribute("aria-hidden", "true");
    document.body.classList.remove("gate-open");
    setTimeout(() => welcomeGate.remove(), 450);
    if (!skipScroll) {
      const targetId = pathTargets[selectedPath] || intentTargets[selectedIntent] || "recruiter";
      const section = document.getElementById(targetId);
      if (section) {
        const navOffset = navbar ? navbar.offsetHeight + 10 : 0;
        const y = section.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
    if (roleSelect && selectedIntent === "engineer") roleSelect.value = "backend";
    if (roleSelect && selectedIntent === "founder") roleSelect.value = "platform";
  };

  visitorNameInput?.addEventListener("input", updateChecklist);
  welcomeCompactBtn?.addEventListener("click", () => {
    const enabled = !document.body.classList.contains("welcome-compact");
    document.body.classList.toggle("welcome-compact", enabled);
    welcomeCompactBtn.textContent = enabled ? "Normal Overlay" : "Compact Overlay";
  });
  enterPortfolioBtn?.addEventListener("click", () => closeWelcome(false));
  skipWelcomeBtn?.addEventListener("click", () => closeWelcome(true));
  window.addEventListener("keydown", (e) => {
    if (!document.body.classList.contains("gate-open")) return;
    if (e.key === "Enter") closeWelcome(false);
    if (e.key === "Escape") closeWelcome(true);
  });
}

const storedAccent = localStorage.getItem("portfolio-accent") || "blue";
applyAccent(storedAccent);
let accentCycleTimer = null;
const accentNames = ["blue", "teal", "orange"];

function stopAccentCycle() {
  if (accentCycleTimer) {
    clearInterval(accentCycleTimer);
    accentCycleTimer = null;
  }
  multiAccentBtn?.classList.remove("active");
  if (multiAccentBtn) multiAccentBtn.textContent = "Multi-color";
}

if (accentToggle && accentPanel) {
  accentToggle.addEventListener("click", () => accentPanel.classList.toggle("open"));
}

accentSwatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    stopAccentCycle();
    applyAccent(swatch.dataset.accent || "blue");
  });
});

randomAccentBtn?.addEventListener("click", () => {
  stopAccentCycle();
  applyCustomAccent(randomHexColor(), randomHexColor(), randomHexColor());
  showToast("Random color palette applied.");
});

multiAccentBtn?.addEventListener("click", () => {
  if (accentCycleTimer) {
    stopAccentCycle();
    return;
  }
  let idx = accentNames.indexOf(localStorage.getItem("portfolio-accent") || "blue");
  multiAccentBtn.classList.add("active");
  multiAccentBtn.textContent = "Stop";
  accentCycleTimer = setInterval(() => {
    idx = (idx + 1) % accentNames.length;
    if (idx === 0) applyCustomAccent(randomHexColor(), randomHexColor(), randomHexColor());
    else applyAccent(accentNames[idx]);
  }, 1300);
  showToast("Multi-color accent mode started.");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Smooth-scroll with sticky-nav offset for all internal anchors.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navOffset = navbar ? navbar.offsetHeight + 10 : 0;
    const y = target.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const dockDots = Array.from(document.querySelectorAll(".dock-dot"));
window.addEventListener("scroll", () => {
  if (!scrollProgress) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  if (backToTop) {
    backToTop.classList.toggle("show", window.scrollY > 500);
  }

  if (dockDots.length) {
    const sections = dockDots
      .map((dot) => document.getElementById(dot.dataset.target || ""))
      .filter(Boolean);
    let activeId = "hero";
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      if (window.scrollY >= top) activeId = section.id;
    });
    dockDots.forEach((dot) => dot.classList.toggle("active", dot.dataset.target === activeId));
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const sectionFocusState = { active: null };
const sectionBookmarksKey = "portfolio-section-bookmarks";
const sectionVisitsKey = "portfolio-section-visits";

function loadJsonState(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function saveJsonState(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function estimateReadTime(section) {
  const text = (section.textContent || "").trim();
  const words = text ? text.split(/\s+/).length : 0;
  return Math.max(1, Math.round(words / 180));
}

function ensureSectionEnhancements() {
  const sections = Array.from(document.querySelectorAll("main .section[id]"));
  if (!sections.length) return;
  const bookmarks = loadJsonState(sectionBookmarksKey, []);
  const visits = loadJsonState(sectionVisitsKey, {});
  const tipMap = {
    recruiter: "Fast hiring tip: open Recruiter Snapshot and Session Recap before interview scheduling.",
    "viewer-lounge": "Use the lounge cards to unlock gifts and community badges.",
    about: "Lead with outcomes first, then stack and education context.",
    skills: "Match each skill to one project when discussing your profile.",
    projects: "Open project details and explain architecture tradeoffs briefly.",
    terminal: "Try commands: help, projects, recruiter, contact.",
    timeline: "Timeline gives narrative context and growth milestones.",
    testimonials: "Pin strongest testimonials to emphasize social proof.",
    services: "Position services as business outcomes, not only tools.",
    impact: "Use measurable metrics in first 20 seconds of screening call.",
    workflow: "Highlight discover-build-optimize loop during discussions.",
    faq: "FAQ resolves common hiring doubts instantly.",
    contact: "Keep CTA short and explicit for faster recruiter response.",
  };

  sections.forEach((section) => {
    const head = section.querySelector(".section-head");
    const id = section.id;
    if (id === "hero") {
      const heroTarget = section.querySelector(".hero-tools");
      if (heroTarget && !section.querySelector(".hero-plus-tools")) {
        const heroTools = document.createElement("div");
        heroTools.className = "hero-plus-tools";
        heroTools.innerHTML = `
          <button class="section-tool-btn" type="button" data-hero="signal">Copy Hiring Signal</button>
          <button class="section-tool-btn" type="button" data-hero="intro">Replay Intro</button>
          <button class="section-tool-btn" type="button" data-hero="accent">Rotate Accent</button>
          <button class="section-tool-btn" type="button" data-hero="contact">Jump To Contact</button>
          <button class="section-tool-btn" type="button" data-hero="cmd">Open CMD</button>
          <button class="section-tool-btn" type="button" data-hero="timeline">Jump Timeline</button>
        `;
        heroTarget.after(heroTools);
        heroTools.addEventListener("click", async (e) => {
          const btn = e.target.closest(".section-tool-btn");
          if (!btn) return;
          const action = btn.dataset.hero;
          if (action === "signal") {
            const text = "Full Stack Engineer: 42% API latency reduction, 99.95% uptime delivery, product-minded execution.";
            try {
              await navigator.clipboard.writeText(text);
              showToast("Hiring signal copied.");
            } catch {
              showToast(text);
            }
          } else if (action === "intro") {
            voiceIntroBtn?.click();
          } else if (action === "accent") {
            const accents = ["blue", "teal", "orange"];
            const current = localStorage.getItem("portfolio-accent") || "blue";
            const i = accents.indexOf(current);
            applyAccent(accents[(i + 1) % accents.length]);
            showToast("Accent rotated.");
          } else if (action === "contact") {
            document.querySelector('a[href="#contact"]')?.click();
          } else if (action === "cmd") {
            const cmdSection = document.getElementById("terminal");
            if (cmdSection) {
              const navOffset = navbar ? navbar.offsetHeight + 10 : 0;
              const y = cmdSection.getBoundingClientRect().top + window.scrollY - navOffset;
              window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
              cmdInput?.focus();
            }
          } else if (action === "timeline") {
            document.querySelector('a[href="#timeline"]')?.click();
          }
        });
      }
      return;
    }
    if (!head || head.querySelector(".section-tools")) return;
    visits[id] = Number(visits[id] || 0) + 1;
    const readMins = estimateReadTime(section);
    const bookmarked = bookmarks.includes(id);
    const toolWrap = document.createElement("div");
    toolWrap.className = "section-tools reveal";
    toolWrap.innerHTML = `
      <span class="section-pill">~${readMins} min read</span>
      <span class="section-pill section-pill-muted">Visits ${visits[id]}</span>
      <button class="section-tool-btn" type="button" data-action="copy">Copy Link</button>
      <button class="section-tool-btn ${bookmarked ? "active" : ""}" type="button" data-action="bookmark">${bookmarked ? "Bookmarked" : "Bookmark"}</button>
      <button class="section-tool-btn" type="button" data-action="focus">Spotlight</button>
      <button class="section-tool-btn" type="button" data-action="brief">Quick Brief</button>
      <button class="section-tool-btn" type="button" data-action="next">Next Section</button>
      <button class="section-tool-btn" type="button" data-action="snapshot">Snapshot</button>
      <small class="section-mentor-note">${tipMap[id] || "Use this section to highlight a specific strength."}</small>
    `;
    head.appendChild(toolWrap);
    toolWrap.addEventListener("click", async (e) => {
      const btn = e.target.closest(".section-tool-btn");
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === "copy") {
        const url = `${window.location.origin}${window.location.pathname}#${id}`;
        try {
          await navigator.clipboard.writeText(url);
          showToast(`${section.id} link copied.`);
        } catch {
          showToast(`Copy failed. Link: #${id}`);
        }
      } else if (action === "bookmark") {
        const set = new Set(loadJsonState(sectionBookmarksKey, []));
        if (set.has(id)) set.delete(id);
        else set.add(id);
        saveJsonState(sectionBookmarksKey, [...set]);
        const nowOn = set.has(id);
        btn.classList.toggle("active", nowOn);
        btn.textContent = nowOn ? "Bookmarked" : "Bookmark";
        showToast(nowOn ? `${id} bookmarked.` : `${id} unbookmarked.`);
      } else if (action === "focus") {
        const all = Array.from(document.querySelectorAll("main .section[id]"));
        const already = sectionFocusState.active === id;
        all.forEach((node) => node.classList.remove("section-spotlight", "section-dim"));
        if (!already) {
          all.forEach((node) => {
            if (node.id === id) node.classList.add("section-spotlight");
            else node.classList.add("section-dim");
          });
          sectionFocusState.active = id;
          showToast(`Spotlight on ${id}.`);
        } else {
          sectionFocusState.active = null;
          showToast("Spotlight cleared.");
        }
      } else if (action === "brief") {
        showToast(tipMap[id] || "This section highlights practical engineering outcomes.");
      } else if (action === "next") {
        const all = Array.from(document.querySelectorAll("main .section[id]"));
        const idx = all.findIndex((node) => node.id === id);
        const next = all[idx + 1] || all[0];
        if (!next) return;
        const navOffset = navbar ? navbar.offsetHeight + 10 : 0;
        const y = next.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      } else if (action === "snapshot") {
        const title = head.querySelector("h2")?.textContent?.trim() || id;
        const copy = head.querySelector("p")?.textContent?.trim() || tipMap[id] || "";
        const text = `${title}\n${copy}`;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`${title} snapshot copied.`);
        } catch {
          showToast(text);
        }
      }
    });
  });
  saveJsonState(sectionVisitsKey, visits);
}

ensureSectionEnhancements();

const counterObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target);
      let n = 0;
      const step = Math.max(1, Math.ceil(target / 50));
      const timer = setInterval(() => {
        n += step;
        if (n >= target) {
          n = target;
          clearInterval(timer);
        }
        el.textContent = `${n}+`;
      }, 35);
      obs.unobserve(el);
    });
  },
  { threshold: 0.55 }
);

document.querySelectorAll(".counter").forEach((counter) => counterObserver.observe(counter));

const skillObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const level = Number(card.dataset.level || 0);
      card.querySelector(".progress span").style.width = `${level}%`;
      obs.unobserve(card);
    });
  },
  { threshold: 0.35 }
);
document.querySelectorAll(".skill-card").forEach((card) => skillObserver.observe(card));

const cmdForm = document.getElementById("cmdForm");
const cmdInput = document.getElementById("cmdInput");
const cmdOutput = document.getElementById("cmdOutput");
const projectSearch = document.getElementById("projectSearch");
const projectTabs = document.getElementById("projectTabs");
const projectSort = document.getElementById("projectSort");
const randomProjectBtn = document.getElementById("randomProjectBtn");
const projectDensityBtn = document.getElementById("projectDensityBtn");
const projectAutoRotateBtn = document.getElementById("projectAutoRotateBtn");
const projectExpandAllBtn = document.getElementById("projectExpandAllBtn");
const projectCollapseAllBtn = document.getElementById("projectCollapseAllBtn");
const projectCopyVisibleBtn = document.getElementById("projectCopyVisibleBtn");
const compareFavoritesBtn = document.getElementById("compareFavoritesBtn");
const projectSaveViewBtn = document.getElementById("projectSaveViewBtn");
const projectRestoreViewBtn = document.getElementById("projectRestoreViewBtn");
const projectResultMeta = document.getElementById("projectResultMeta");
const projectsGrid = document.querySelector(".projects-grid");
const projectCards = Array.from(document.querySelectorAll(".project-card"));
let activeProjectFilter = "all";
const statusText = document.getElementById("statusText");
const noteToggle = document.getElementById("noteToggle");
const notePanel = document.getElementById("notePanel");
const recruiterNote = document.getElementById("recruiterNote");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const clearNoteBtn = document.getElementById("clearNoteBtn");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const draftStatus = document.getElementById("draftStatus");
const formMeterFill = document.getElementById("formMeterFill");
const formMeterText = document.getElementById("formMeterText");
const streakPill = document.getElementById("streakPill");
const compareDrawer = document.getElementById("compareDrawer");
const compareGrid = document.getElementById("compareGrid");
const clearCompareBtn = document.getElementById("clearCompareBtn");
const compareToggles = Array.from(document.querySelectorAll(".compare-toggle"));
const favoriteButtons = Array.from(document.querySelectorAll(".fav-btn"));
const nextQuoteBtn = document.getElementById("nextQuoteBtn");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const pollButtons = Array.from(document.querySelectorAll(".poll-btn"));
const pollResults = document.getElementById("pollResults");
const giftProgressText = document.getElementById("giftProgressText");
const giftProgressFill = document.getElementById("giftProgressFill");
const giftModal = document.getElementById("giftModal");
const giftOverlay = document.getElementById("giftOverlay");
const giftClose = document.getElementById("giftClose");
const claimGiftButtons = Array.from(document.querySelectorAll(".claim-gift"));
const startTourBtn = document.getElementById("startTourBtn");
const statScore = document.getElementById("statScore");
const netStatus = document.getElementById("netStatus");
const nextSectionBtn = document.getElementById("nextSectionBtn");
const recapModal = document.getElementById("recapModal");
const recapOverlay = document.getElementById("recapOverlay");
const closeRecap = document.getElementById("closeRecap");
const openRecapBtn = document.getElementById("openRecapBtn");
const recapList = document.getElementById("recapList");
const copyRecapBtn = document.getElementById("copyRecapBtn");
const statCompletion = document.getElementById("statCompletion");
const completionFill = document.getElementById("completionFill");
const statRank = document.getElementById("statRank");
const challengeText = document.getElementById("challengeText");
const challengeMeta = document.getElementById("challengeMeta");
const newChallengeBtn = document.getElementById("newChallengeBtn");
const copyChallengeBtn = document.getElementById("copyChallengeBtn");
const celebrationBurst = document.getElementById("celebrationBurst");
const dailyDropText = document.getElementById("dailyDropText");
const dailyDropMeta = document.getElementById("dailyDropMeta");
const openDropBtn = document.getElementById("openDropBtn");
const dropStreakChip = document.getElementById("dropStreakChip");
const achievementGrid = document.getElementById("achievementGrid");
const roleSelect = document.getElementById("roleSelect");
const recommendProjectBtn = document.getElementById("recommendProjectBtn");
const recommendationHint = document.getElementById("recommendationHint");
const testimonialForm = document.getElementById("testimonialForm");
const testimonialName = document.getElementById("testimonialName");
const testimonialRole = document.getElementById("testimonialRole");
const testimonialMessage = document.getElementById("testimonialMessage");
const testimonialCount = document.getElementById("testimonialCount");
const ratingInput = document.getElementById("ratingInput");
const testimonialFilters = document.getElementById("testimonialFilters");
const testimonialSort = document.getElementById("testimonialSort");
const toggleTestimonialAutoplay = document.getElementById("toggleTestimonialAutoplay");
const testimonialSearch = document.getElementById("testimonialSearch");
const testimonialRoleFilter = document.getElementById("testimonialRoleFilter");
const testimonialMinRating = document.getElementById("testimonialMinRating");
const shuffleTestimonialsBtn = document.getElementById("shuffleTestimonialsBtn");
const exportTestimonialsBtn = document.getElementById("exportTestimonialsBtn");
const resetTestimonialsBtn = document.getElementById("resetTestimonialsBtn");
const testimonialTotalCount = document.getElementById("testimonialTotalCount");
const testimonialCommunityCount = document.getElementById("testimonialCommunityCount");
const testimonialAvgRating = document.getElementById("testimonialAvgRating");
const openFeedbackBtn = document.getElementById("openFeedbackBtn");
const feedbackExitModal = document.getElementById("feedbackExitModal");
const feedbackExitOverlay = document.getElementById("feedbackExitOverlay");
const closeFeedbackBtn = document.getElementById("closeFeedbackBtn");
const skipFeedbackBtn = document.getElementById("skipFeedbackBtn");
const laterFeedbackBtn = document.getElementById("laterFeedbackBtn");
const feedbackThanksPage = document.getElementById("feedbackThanksPage");
const closeThanksPageBtn = document.getElementById("closeThanksPageBtn");
const feedbackMood = document.getElementById("feedbackMood");
const feedbackTags = document.getElementById("feedbackTags");
const feedbackTimerText = document.getElementById("feedbackTimerText");
const feedbackTimerFill = document.getElementById("feedbackTimerFill");
const extendFeedbackBtn = document.getElementById("extendFeedbackBtn");
const feedbackTemplates = document.getElementById("feedbackTemplates");
const feedbackReadinessFill = document.getElementById("feedbackReadinessFill");
const feedbackReadinessText = document.getElementById("feedbackReadinessText");
const feedbackQuality = document.getElementById("feedbackQuality");
const thanksCountdown = document.getElementById("thanksCountdown");
const copyPortfolioLinkBtn = document.getElementById("copyPortfolioLinkBtn");
const jumpTestimonialsBtn = document.getElementById("jumpTestimonialsBtn");
const liveVisitorPill = document.getElementById("liveVisitorPill");
const thanksMeta = document.getElementById("thanksMeta");
const thanksLevelText = document.getElementById("thanksLevelText");
const thanksLevelFill = document.getElementById("thanksLevelFill");
const thanksSpotlight = document.getElementById("thanksSpotlight");
const thanksRewards = document.getElementById("thanksRewards");
const openGiftFromThanksBtn = document.getElementById("openGiftFromThanksBtn");
const copySessionIdBtn = document.getElementById("copySessionIdBtn");
const copyThanksSummaryBtn = document.getElementById("copyThanksSummaryBtn");

if (cmdForm && cmdInput && cmdOutput) {
  const cmdHistory = [];
  let historyIndex = -1;

  const gotoSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return `Section '${id}' not found.`;
    const navOffset = navbar ? navbar.offsetHeight + 10 : 0;
    const y = section.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    return `Navigating to #${id}...`;
  };

  const commandMap = {
    help:
      "Commands: help, about, whoami, skills, projects, services, timeline, faq, contact, social, resume, education, achievements, certifications, experience, recruiter, hire, date, time, theme, goto <section>, clear",
    about: "Alex Carter - Full Stack Engineer focused on scalable backend systems and modern frontend UX.",
    whoami: "Alex Carter | Full Stack Engineer | Backend-first with product-grade frontend craft.",
    skills: "Java, Spring Boot, MySQL, Python, FastAPI, JavaScript, AI Integration, System Design.",
    projects: "Commerce Orchestrator, OpsPulse Dashboard, SmartFeed Engine.",
    services: "Backend systems, Product frontend, and System design with measurable impact.",
    timeline: "Major milestones: B.Tech 2020, Internship 2021, Product launch 2023, Excellence award 2025.",
    faq: "I target full stack/backend roles and can contribute production value within 2-3 weeks.",
    contact: "Email: hello@example.com | LinkedIn: linkedin.com/in/alexcarter | GitHub: github.com/alexcarter",
    social: "GitHub, LinkedIn, X, and Email links are available in the footer.",
    resume: "Resume download is available from the hero CTA: 'Download Resume'.",
    education: "B.Tech in Computer Science with focus on distributed systems and cloud computing.",
    achievements: "Reduced latency by 42%, improved reliability, and accelerated delivery speed.",
    certifications: "AWS Cloud Practitioner, Oracle Java Foundations, and API security coursework.",
    experience: "5+ years coding, 28+ shipped projects, and production systems at scale.",
    recruiter: "Recruiter Snapshot section includes impact, speed, and leadership highlights with one-click actions.",
    hire: "Strong fit for Full Stack/Backend roles: product execution + scalable architecture + measurable outcomes.",
    date: () => new Date().toString(),
    time: () => new Date().toLocaleTimeString(),
    theme: () => {
      const nowDark = document.documentElement.getAttribute("data-theme") === "dark";
      setDarkMode(!nowDark);
      return `Theme changed to ${!nowDark ? "dark" : "light"} mode.`;
    },
  };
  const commandNames = Object.keys(commandMap).concat(["goto", "clear", "cls"]);

  function appendCmdLine(text, className = "") {
    const line = document.createElement("p");
    if (className) line.className = className;
    line.textContent = text;
    cmdOutput.appendChild(line);
    cmdOutput.scrollTop = cmdOutput.scrollHeight;
  }

  cmdForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = cmdInput.value.trim().toLowerCase();
    if (!input) return;
    cmdHistory.push(input);
    historyIndex = cmdHistory.length;

    appendCmdLine(`C:\\Portfolio> ${input}`);
    if (input === "clear" || input === "cls") {
      cmdOutput.innerHTML = "";
    } else if (input.startsWith("goto ")) {
      const sectionId = input.replace("goto ", "").trim();
      appendCmdLine(gotoSection(sectionId));
    } else if (commandMap[input]) {
      const result = typeof commandMap[input] === "function" ? commandMap[input]() : commandMap[input];
      appendCmdLine(result);
    } else {
      appendCmdLine(`'${input}' is not recognized. Type 'help' for commands.`);
    }
    cmdInput.value = "";
  });

  cmdInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!cmdHistory.length) return;
      historyIndex = Math.max(0, historyIndex - 1);
      cmdInput.value = cmdHistory[historyIndex] || "";
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!cmdHistory.length) return;
      historyIndex = Math.min(cmdHistory.length, historyIndex + 1);
      cmdInput.value = cmdHistory[historyIndex] || "";
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const value = cmdInput.value.trim().toLowerCase();
      if (!value) return;
      const match = commandNames.find((cmd) => cmd.startsWith(value));
      if (match) {
        cmdInput.value = match === "goto" ? "goto " : match;
      }
    }
  });
}

const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const closeModalOverlay = document.getElementById("closeModalOverlay");

function openProjectModal(card) {
  document.getElementById("modalTitle").textContent = card.querySelector("h3").textContent;
  document.getElementById("modalArchitecture").textContent = card.dataset.architecture;
  document.getElementById("modalExplanation").textContent = card.dataset.explanation;
  document.getElementById("modalTech").textContent = card.dataset.technologies;
  document.getElementById("modalChallenges").textContent = card.dataset.challenges;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function ensureProjectInlineDetails() {
  projectCards.forEach((card) => {
    const body = card.querySelector(".project-body");
    if (!body || body.querySelector(".project-inline-toggle")) return;
    const links = body.querySelector(".project-links");
    if (links && !links.querySelector(".project-preview-btn")) {
      const previewBtn = document.createElement("button");
      previewBtn.type = "button";
      previewBtn.className = "btn btn-small ripple project-preview-btn";
      previewBtn.textContent = "Preview";
      links.appendChild(previewBtn);
    }
    const panel = document.createElement("div");
    panel.className = "project-inline-panel";
    panel.innerHTML = `
      <p><strong>Architecture:</strong> ${card.dataset.architecture || "N/A"}</p>
      <p><strong>Explanation:</strong> ${card.dataset.explanation || "N/A"}</p>
      <p><strong>Challenges:</strong> ${card.dataset.challenges || "N/A"}</p>
      <p class="project-inline-note">Deep-dive tip: open Preview for full architecture context.</p>
      <div class="project-inline-actions">
        <button class="project-inline-copy" type="button">Copy Brief</button>
        <button class="project-inline-copy project-inline-stack" type="button">Copy Stack</button>
      </div>
    `;
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "project-inline-toggle";
    toggle.textContent = "Preview Details";
    body.appendChild(toggle);
    body.appendChild(panel);
  });
}

ensureProjectInlineDetails();

function applyProjectFilters() {
  if (!projectCards.length) return;
  const q = (projectSearch?.value || "").trim().toLowerCase();
  projectCards.forEach((card) => {
    const text = [
      card.querySelector("h3")?.textContent || "",
      card.querySelector("p")?.textContent || "",
      card.dataset.technologies || "",
    ]
      .join(" ")
      .toLowerCase();
    const categories = (card.dataset.category || "").toLowerCase();
    const matchSearch = !q || text.includes(q);
    const matchCategory = activeProjectFilter === "all" || categories.includes(activeProjectFilter);
    const visible = matchSearch && matchCategory;
    card.style.display = visible ? "" : "none";
  });
  updateProjectMeta();
}

function sortProjects(mode) {
  if (!projectsGrid) return;
  const cards = Array.from(projectCards);
  if (!cards.length) return;
  if (!cards[0].dataset.featuredOrder) {
    cards.forEach((card, idx) => {
      card.dataset.featuredOrder = String(idx);
    });
  }
  const getFavSet = () => new Set(loadJsonState("portfolio-project-favorites", []));
  const favSet = getFavSet();
  const sorted = [...cards].sort((a, b) => {
    const nameA = (a.querySelector("h3")?.textContent || "").toLowerCase();
    const nameB = (b.querySelector("h3")?.textContent || "").toLowerCase();
    if (mode === "az") return nameA.localeCompare(nameB);
    if (mode === "favorites") {
      const fa = favSet.has(a.querySelector(".fav-btn")?.dataset.fav || "");
      const fb = favSet.has(b.querySelector(".fav-btn")?.dataset.fav || "");
      if (fa !== fb) return fa ? -1 : 1;
      return nameA.localeCompare(nameB);
    }
    return Number(a.dataset.featuredOrder || "0") - Number(b.dataset.featuredOrder || "0");
  });
  sorted.forEach((card) => projectsGrid.appendChild(card));
  updateProjectMeta();
}

function updateProjectMeta() {
  if (!projectResultMeta) return;
  const visibleCount = projectCards.filter((card) => card.style.display !== "none").length;
  const favCount = getFavoriteSet().size;
  projectResultMeta.textContent = `${visibleCount} project${visibleCount === 1 ? "" : "s"} visible • ${favCount} favorite${favCount === 1 ? "" : "s"}`;
}

if (projectSearch && projectCards.length) {
  projectSearch.addEventListener("input", () => {
    applyProjectFilters();
    syncCompareUI();
  });
}

if (projectTabs) {
  projectTabs.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      projectTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeProjectFilter = btn.dataset.filter || "all";
      applyProjectFilters();
      syncCompareUI();
    });
  });
}

function setActiveProjectTab(filter) {
  if (!projectTabs) return;
  projectTabs.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  const activeBtn = projectTabs.querySelector(`.tab-btn[data-filter="${filter}"]`);
  if (activeBtn) {
    activeBtn.classList.add("active");
    activeProjectFilter = filter;
    return;
  }
  const fallback = projectTabs.querySelector('.tab-btn[data-filter="all"]');
  if (fallback) fallback.classList.add("active");
  activeProjectFilter = "all";
}

projectSort?.addEventListener("change", () => {
  sortProjects(projectSort.value);
  applyProjectFilters();
  syncFavoriteButtonsUI();
  syncCompareUI();
});

if (randomProjectBtn && projectCards.length) {
  randomProjectBtn.addEventListener("click", () => {
    const visible = projectCards.filter((card) => card.style.display !== "none");
    if (!visible.length) {
      showToast("No visible project to highlight.");
      return;
    }
    const selected = visible[Math.floor(Math.random() * visible.length)];
    selected.classList.add("spotlight");
    setTimeout(() => selected.classList.remove("spotlight"), 1400);
    const navOffset = navbar ? navbar.offsetHeight + 14 : 0;
    const y = selected.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    showToast(`Spotlight: ${selected.querySelector("h3")?.textContent || "Project"}`);
  });
}

const projectDensityKey = "portfolio-project-density";
if (projectsGrid) {
  const compact = localStorage.getItem(projectDensityKey) === "compact";
  projectsGrid.classList.toggle("compact", compact);
  if (projectDensityBtn) projectDensityBtn.textContent = compact ? "Comfortable Cards" : "Compact Cards";
}

projectDensityBtn?.addEventListener("click", () => {
  if (!projectsGrid) return;
  const compact = !projectsGrid.classList.contains("compact");
  projectsGrid.classList.toggle("compact", compact);
  localStorage.setItem(projectDensityKey, compact ? "compact" : "comfortable");
  projectDensityBtn.textContent = compact ? "Comfortable Cards" : "Compact Cards";
});

let autoProjectTimer = null;
projectAutoRotateBtn?.addEventListener("click", () => {
  if (autoProjectTimer) {
    clearInterval(autoProjectTimer);
    autoProjectTimer = null;
    projectAutoRotateBtn.textContent = "Auto Spotlight";
    return;
  }
  projectAutoRotateBtn.textContent = "Stop Spotlight";
  autoProjectTimer = setInterval(() => {
    const visible = projectCards.filter((card) => card.style.display !== "none");
    if (!visible.length) return;
    const selected = visible[Math.floor(Math.random() * visible.length)];
    selected.classList.add("spotlight");
    setTimeout(() => selected.classList.remove("spotlight"), 1200);
  }, 2400);
});

projectExpandAllBtn?.addEventListener("click", () => {
  projectCards.forEach((card) => {
    const panel = card.querySelector(".project-inline-panel");
    const toggle = card.querySelector(".project-inline-toggle");
    if (panel && toggle) {
      panel.classList.add("open");
      toggle.textContent = "Hide Details";
    }
  });
});

projectCollapseAllBtn?.addEventListener("click", () => {
  projectCards.forEach((card) => {
    const panel = card.querySelector(".project-inline-panel");
    const toggle = card.querySelector(".project-inline-toggle");
    if (panel && toggle) {
      panel.classList.remove("open");
      toggle.textContent = "Preview Details";
    }
  });
});

projectCopyVisibleBtn?.addEventListener("click", async () => {
  const visible = projectCards.filter((card) => card.style.display !== "none");
  const text = visible
    .map((card) => {
      const title = card.querySelector("h3")?.textContent || "Project";
      const desc = card.querySelector(".project-body p")?.textContent || "";
      const stack = card.dataset.technologies || "";
      return `- ${title}: ${desc} [${stack}]`;
    })
    .join("\n");
  if (!text) {
    showToast("No visible projects to copy.");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast("Visible projects copied.");
  } catch {
    showToast(text);
  }
});

compareFavoritesBtn?.addEventListener("click", () => {
  const favs = getFavoriteSet();
  const picks = projectCards.filter((card) => favs.has(card.dataset.project || "")).slice(0, 2);
  if (!picks.length) {
    showToast("No favorites selected yet.");
    return;
  }
  const selected = new Set(picks.map((card) => card.dataset.project || ""));
  saveCompareSet(selected);
  syncCompareUI();
  showToast(`Comparing ${selected.size} favorite project${selected.size > 1 ? "s" : ""}.`);
});

const projectViewKey = "portfolio-project-view";
projectSaveViewBtn?.addEventListener("click", () => {
  const payload = {
    filter: activeProjectFilter,
    search: projectSearch?.value || "",
    sort: projectSort?.value || "featured",
  };
  localStorage.setItem(projectViewKey, JSON.stringify(payload));
  showToast("Project view saved.");
});

projectRestoreViewBtn?.addEventListener("click", () => {
  const saved = loadJsonState(projectViewKey, null);
  if (!saved) {
    showToast("No saved view found yet.");
    return;
  }
  const filter = typeof saved.filter === "string" ? saved.filter : "all";
  const search = typeof saved.search === "string" ? saved.search : "";
  const sort = typeof saved.sort === "string" ? saved.sort : "featured";
  setActiveProjectTab(filter);
  if (projectSearch) projectSearch.value = search;
  if (projectSort) projectSort.value = sort;
  sortProjects(sort);
  applyProjectFilters();
  syncFavoriteButtonsUI();
  syncCompareUI();
  showToast("Saved project view restored.");
});

window.addEventListener("keydown", (e) => {
  if (!(e.shiftKey && e.key.toLowerCase() === "p")) return;
  const target = e.target;
  const typingInField =
    target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target.isContentEditable;
  if (typingInField) return;
  e.preventDefault();
  const visible = projectCards.filter((card) => card.style.display !== "none");
  if (!visible.length) return;
  openProjectModal(visible[0]);
});

const favoritesKey = "portfolio-project-favorites";
const compareKey = "portfolio-project-compare";

function getFavoriteSet() {
  return new Set(loadJsonState(favoritesKey, []));
}

function saveFavoriteSet(set) {
  localStorage.setItem(favoritesKey, JSON.stringify([...set]));
}

function getCompareSet() {
  return new Set(loadJsonState(compareKey, []));
}

function saveCompareSet(set) {
  localStorage.setItem(compareKey, JSON.stringify([...set]));
}

function syncFavoriteButtonsUI() {
  const favs = getFavoriteSet();
  document.querySelectorAll(".fav-btn").forEach((btn) => {
    const id = btn.dataset.fav || "";
    const active = id ? favs.has(id) : false;
    btn.classList.toggle("active", active);
    btn.textContent = active ? "★" : "☆";
    btn.setAttribute("aria-pressed", String(active));
    btn.setAttribute("title", active ? "Remove from favorites" : "Add to favorites");
  });
  updateProjectMeta();
}

function syncCompareUI() {
  if (!compareGrid || !compareDrawer) return;
  const selectedIds = getCompareSet();
  const toggles = Array.from(document.querySelectorAll(".compare-toggle"));
  toggles.forEach((toggle) => {
    const card = toggle.closest(".project-card");
    const id = card?.dataset.project || "";
    toggle.checked = Boolean(id && selectedIds.has(id));
  });
  const selectedCards = toggles
    .filter((input) => input.checked)
    .map((input) => input.closest(".project-card"))
    .filter(Boolean);
  compareDrawer.classList.toggle("show", selectedCards.length > 0);
  if (!selectedCards.length) {
    compareGrid.innerHTML = "<p>Select up to 2 projects to compare.</p>";
    return;
  }
  compareGrid.innerHTML = selectedCards
    .map((card) => {
      const title = card.querySelector("h3")?.textContent || "Project";
      const tech = card.dataset.technologies || "N/A";
      const summary = card.querySelector(".project-body p")?.textContent || "";
      return `<article class="compare-item"><h4>${title}</h4><p>${summary}</p><p><strong>Stack:</strong> ${tech}</p></article>`;
    })
    .join("");
}

if (projectsGrid) {
  projectsGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;

    if (e.target.closest(".project-image")) {
      e.preventDefault();
      openProjectModal(card);
      return;
    }

    const previewBtn = e.target.closest(".project-preview-btn");
    if (previewBtn) {
      e.preventDefault();
      e.stopPropagation();
      if (card) openProjectModal(card);
      return;
    }
    const detailToggle = e.target.closest(".project-inline-toggle");
    if (detailToggle) {
      e.preventDefault();
      e.stopPropagation();
      const panel = detailToggle.parentElement?.querySelector(".project-inline-panel");
      if (!panel) return;
      const open = panel.classList.toggle("open");
      detailToggle.textContent = open ? "Hide Details" : "Preview Details";
      return;
    }
    const stackCopy = e.target.closest(".project-inline-stack");
    if (stackCopy) {
      e.preventDefault();
      e.stopPropagation();
      const stack = card.dataset.technologies || "N/A";
      navigator.clipboard
        .writeText(stack)
        .then(() => showToast("Tech stack copied."))
        .catch(() => showToast(stack));
      return;
    }
    const detailCopy = e.target.closest(".project-inline-copy");
    if (detailCopy) {
      e.preventDefault();
      e.stopPropagation();
      if (!card) return;
      const text = [
        card.querySelector("h3")?.textContent || "Project",
        `Architecture: ${card.dataset.architecture || "N/A"}`,
        `Explanation: ${card.dataset.explanation || "N/A"}`,
        `Challenges: ${card.dataset.challenges || "N/A"}`,
      ].join("\n");
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("Project brief copied."))
        .catch(() => showToast(text));
      return;
    }
    const fav = e.target.closest(".fav-btn");
    if (fav) {
      e.preventDefault();
      e.stopPropagation();
      const id = fav.dataset.fav || "";
      if (!id) return;
      const favs = getFavoriteSet();
      if (favs.has(id)) favs.delete(id);
      else favs.add(id);
      saveFavoriteSet(favs);
      syncFavoriteButtonsUI();
      showToast(favs.has(id) ? "Added to favorites" : "Removed from favorites");
      if (projectSort?.value === "favorites") {
        sortProjects("favorites");
        applyProjectFilters();
        syncFavoriteButtonsUI();
      }
      updateProjectMeta();
      return;
    }
    const githubLink = e.target.closest(".project-links .text-link");
    if (githubLink) {
      e.preventDefault();
      showToast("GitHub link placeholder. Add your real repo URL.");
      return;
    }
    const liveBtn = e.target.closest(".project-links .btn");
    if (liveBtn) {
      e.preventDefault();
      showToast("Live demo placeholder. Add your real demo URL.");
      return;
    }
    if (
      e.target.closest(".compare-check") ||
      e.target.closest(".compare-toggle") ||
      e.target.closest(".project-inline-panel")
    ) {
      e.stopPropagation();
      return;
    }
  });

  projectsGrid.addEventListener("change", (e) => {
    const toggle = e.target.closest(".compare-toggle");
    if (!toggle) return;
    const card = toggle.closest(".project-card");
    const id = card?.dataset.project || "";
    if (!id) return;
    const selected = getCompareSet();
    if (toggle.checked) selected.add(id);
    else selected.delete(id);
    if (selected.size > 2) {
      toggle.checked = false;
      selected.delete(id);
      showToast("You can compare up to 2 projects.");
    }
    saveCompareSet(selected);
    syncCompareUI();
  });
}

clearCompareBtn?.addEventListener("click", () => {
  saveCompareSet(new Set());
  syncCompareUI();
});

syncFavoriteButtonsUI();
syncCompareUI();
updateProjectMeta();

if (statusText) {
  const updateLiveStatus = () => {
    const now = new Date();
    const hour = now.getHours();
    const text =
      hour >= 10 && hour < 19
        ? `Available now • ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
        : `Offline now • Replies next working day (${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })})`;
    statusText.textContent = text;
  };
  updateLiveStatus();
  setInterval(updateLiveStatus, 30000);
}

if (noteToggle && notePanel) {
  noteToggle.addEventListener("click", () => notePanel.classList.toggle("open"));
}

if (recruiterNote) {
  recruiterNote.value = localStorage.getItem("recruiter-note") || "";
}

if (saveNoteBtn && recruiterNote) {
  saveNoteBtn.addEventListener("click", () => {
    localStorage.setItem("recruiter-note", recruiterNote.value);
    saveNoteBtn.textContent = "Saved";
    setTimeout(() => {
      saveNoteBtn.textContent = "Save";
    }, 1200);
  });
}

if (clearNoteBtn && recruiterNote) {
  clearNoteBtn.addEventListener("click", () => {
    recruiterNote.value = "";
    localStorage.removeItem("recruiter-note");
  });
}

window.addEventListener("keydown", (e) => {
  const target = e.target;
  const typingInField =
    target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target.isContentEditable;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
    e.preventDefault();
    openPalette();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdInput) {
      cmdInput.focus();
      cmdInput.select();
    }
  } else if (e.key === "/" && !typingInField) {
    e.preventDefault();
    if (projectSearch) {
      projectSearch.focus();
      projectSearch.select();
    }
  } else if (e.key === "?" && !typingInField) {
    e.preventDefault();
    shortcutsModal?.classList.add("open");
    shortcutsModal?.setAttribute("aria-hidden", "false");
  }
});

if (shortcutBtn && shortcutsModal) {
  shortcutBtn.addEventListener("click", () => {
    shortcutsModal.classList.add("open");
    shortcutsModal.setAttribute("aria-hidden", "false");
  });
}

function closeShortcutsModal() {
  if (!shortcutsModal) return;
  shortcutsModal.classList.remove("open");
  shortcutsModal.setAttribute("aria-hidden", "true");
}

closeShortcuts?.addEventListener("click", closeShortcutsModal);
shortcutsOverlay?.addEventListener("click", closeShortcutsModal);

const paletteActions = [
  { label: "Go to Projects", run: () => document.querySelector('a[href="#projects"]')?.click() },
  { label: "Go to Recruiter Snapshot", run: () => document.querySelector('a[href="#recruiter"]')?.click() },
  { label: "Go to Contact", run: () => document.querySelector('a[href="#contact"]')?.click() },
  {
    label: "Toggle Theme",
    run: () => setDarkMode(document.documentElement.getAttribute("data-theme") !== "dark"),
  },
  {
    label: "Toggle Focus Mode",
    run: () => setFocusMode(!document.body.classList.contains("focus-mode")),
  },
  {
    label: "Toggle Founder Mode",
    run: () => setFounderMode(!document.body.classList.contains("founder-mode")),
  },
  {
    label: "Toggle Recruiter Mode",
    run: () => setRecruiterMode(!document.body.classList.contains("recruiter-mode")),
  },
  {
    label: "Toggle Interview Mode",
    run: () => setInterviewMode(!document.body.classList.contains("interview-mode")),
  },
  {
    label: "Toggle Minimal Mode",
    run: () => setMinimalMode(!document.body.classList.contains("minimal-mode")),
  },
  {
    label: "Toggle Performance Mode",
    run: () => setPerformanceMode(!document.body.classList.contains("performance-mode")),
  },
  {
    label: "Toggle Mentor Mode",
    run: () => setMentorMode(!document.body.classList.contains("mentor-mode")),
  },
  { label: "Open Shortcuts", run: () => shortcutBtn?.click() },
  { label: "Download Resume", run: () => window.open("assets/resume.pdf", "_blank") },
];
let paletteIndex = 0;

function renderPalette(filter = "") {
  if (!paletteList) return;
  const q = filter.trim().toLowerCase();
  const visible = paletteActions.filter((a) => !q || a.label.toLowerCase().includes(q));
  paletteList.innerHTML = visible
    .map((item, i) => `<button class="palette-item ${i === paletteIndex ? "active" : ""}" data-index="${i}">${item.label}</button>`)
    .join("");
  paletteList.querySelectorAll(".palette-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index || "0");
      visible[idx]?.run();
      closePalette();
    });
  });
}

function openPalette() {
  if (!paletteModal || !paletteInput) return;
  paletteIndex = 0;
  paletteModal.classList.add("open");
  paletteModal.setAttribute("aria-hidden", "false");
  paletteInput.value = "";
  renderPalette("");
  paletteInput.focus();
}

function closePalette() {
  if (!paletteModal) return;
  paletteModal.classList.remove("open");
  paletteModal.setAttribute("aria-hidden", "true");
}

paletteInput?.addEventListener("input", () => {
  paletteIndex = 0;
  renderPalette(paletteInput.value);
});

paletteInput?.addEventListener("keydown", (e) => {
  const items = Array.from(document.querySelectorAll(".palette-item"));
  if (!items.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    paletteIndex = (paletteIndex + 1) % items.length;
    renderPalette(paletteInput.value);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    paletteIndex = (paletteIndex - 1 + items.length) % items.length;
    renderPalette(paletteInput.value);
  } else if (e.key === "Enter") {
    e.preventDefault();
    items[paletteIndex]?.click();
  }
});

paletteOverlay?.addEventListener("click", closePalette);

closeModalBtn.addEventListener("click", closeModal);
closeModalOverlay.addEventListener("click", closeModal);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeShortcutsModal();
    closePalette();
    closeRecapModal();
    closeGiftModal();
    closeFeedbackModal(false);
    closeThanksPage();
    modeMenu?.classList.remove("open");
    modeMenu?.setAttribute("aria-hidden", "true");
  }
});

const track = document.getElementById("testimonialTrack");
const prevBtn = document.getElementById("prevTestimonial");
const nextBtn = document.getElementById("nextTestimonial");
const dotsWrap = document.getElementById("testimonialDots");
let slideIndex = 0;
let testimonialView = "all";
let testimonialAutoplay = true;
let activeRating = 5;
let testimonialTimer = null;
let testimonialShuffleMode = false;
let touchStartX = 0;
let touchDeltaX = 0;

const testimonialStorageKey = "portfolio-community-testimonials";
const helpfulStorageKey = "portfolio-testimonial-helpful";
const pinnedStorageKey = "portfolio-testimonial-pinned";
const hiddenStorageKey = "portfolio-testimonial-hidden";
const featuredCards = track ? Array.from(track.querySelectorAll(".testimonial-card")) : [];
const feedbackPromptDismissKey = "portfolio-feedback-dismissed";
const feedbackDraftKey = "portfolio-feedback-draft";
const feedbackSubmitCountKey = "portfolio-feedback-submit-count";
let selectedMood = "Loved it";
const selectedTags = new Set();

function canShowFeedbackPrompt() {
  const raw = localStorage.getItem(feedbackPromptDismissKey);
  if (!raw) return true;
  const until = Number(raw);
  if (!Number.isFinite(until)) return true;
  return Date.now() > until;
}

let feedbackModalShown = false;
let feedbackSecondsLeft = 90;
let feedbackTimerId = null;
let thanksTimerId = null;

function updateFeedbackTimerUI() {
  if (!feedbackTimerText || !feedbackTimerFill) return;
  feedbackTimerText.textContent = `Time left: ${feedbackSecondsLeft}s`;
  const pct = Math.max(0, Math.min(100, (feedbackSecondsLeft / 90) * 100));
  feedbackTimerFill.style.width = `${pct}%`;
}

function startFeedbackTimer() {
  if (feedbackTimerId) clearInterval(feedbackTimerId);
  feedbackSecondsLeft = 90;
  updateFeedbackTimerUI();
  feedbackTimerId = setInterval(() => {
    feedbackSecondsLeft -= 1;
    updateFeedbackTimerUI();
    if (feedbackSecondsLeft <= 0) {
      clearInterval(feedbackTimerId);
      feedbackTimerId = null;
      closeFeedbackModal(true);
      showToast("Feedback window expired. Thanks for visiting.");
    }
  }, 1000);
}

function stopFeedbackTimer() {
  if (feedbackTimerId) clearInterval(feedbackTimerId);
  feedbackTimerId = null;
}

function updateFeedbackReadiness() {
  if (!feedbackReadinessFill || !feedbackReadinessText) return;
  const checks = [
    (testimonialName?.value || "").trim().length >= 2,
    (testimonialRole?.value || "").trim().length >= 2,
    (testimonialMessage?.value || "").trim().length >= 10,
    activeRating >= 3,
  ];
  const percent = Math.round((checks.filter(Boolean).length / checks.length) * 100);
  feedbackReadinessFill.style.width = `${percent}%`;
  feedbackReadinessText.textContent = `${percent}%`;
  if (feedbackQuality) {
    const msgLen = (testimonialMessage?.value || "").trim().length;
    const tags = selectedTags.size;
    const score = percent + Math.min(20, msgLen / 6) + Math.min(15, tags * 5);
    let label = "Starter";
    if (score >= 140) label = "Legendary";
    else if (score >= 115) label = "Excellent";
    else if (score >= 95) label = "Strong";
    else if (score >= 75) label = "Good";
    feedbackQuality.textContent = `Quality: ${label}`;
  }
}

function openFeedbackModal() {
  if (!feedbackExitModal) return;
  feedbackExitModal.classList.add("open");
  feedbackExitModal.setAttribute("aria-hidden", "false");
  feedbackModalShown = true;
  startFeedbackTimer();
  try {
    const d = JSON.parse(localStorage.getItem(feedbackDraftKey) || "{}");
    if (testimonialName && d.name) testimonialName.value = d.name;
    if (testimonialRole && d.role) testimonialRole.value = d.role;
    if (testimonialMessage && d.message) testimonialMessage.value = d.message;
  } catch {
    // ignore malformed draft
  }
  testimonialMessage?.dispatchEvent(new Event("input"));
  updateFeedbackReadiness();
}

function closeFeedbackModal(markDismissed = false) {
  feedbackExitModal?.classList.remove("open");
  feedbackExitModal?.setAttribute("aria-hidden", "true");
  stopFeedbackTimer();
  if (markDismissed) {
    localStorage.setItem(feedbackPromptDismissKey, String(Date.now() + 24 * 60 * 60 * 1000));
  }
}

function openThanksPage() {
  if (!feedbackThanksPage) return;
  feedbackThanksPage.classList.add("open");
  feedbackThanksPage.setAttribute("aria-hidden", "false");
  let left = 8;
  if (thanksCountdown) thanksCountdown.textContent = `Returning in ${left}s...`;
  const count = Number(localStorage.getItem(feedbackSubmitCountKey) || "0");
  if (thanksMeta) thanksMeta.textContent = `You have submitted ${count} feedback entr${count === 1 ? "y" : "ies"}.`;
  const level = Math.min(9, Math.floor(count / 2) + 1);
  const levelPct = Math.min(100, ((count % 2) / 2) * 100 || (count > 0 ? 100 : 0));
  if (thanksLevelText) thanksLevelText.textContent = `Community Level: L${level}`;
  if (thanksLevelFill) thanksLevelFill.style.width = `${levelPct}%`;
  const spotlight = [
    "You just made this portfolio better for the next recruiter.",
    "Your feedback directly improves message clarity and UX polish.",
    "Thanks for contributing to a real product-style portfolio system.",
    "Community insight logged. Experience quality improved.",
  ];
  if (thanksSpotlight) thanksSpotlight.textContent = spotlight[Math.floor(Math.random() * spotlight.length)];
  thanksRewards?.querySelectorAll(".thanks-reward").forEach((card, idx) => {
    const unlocked = count >= idx + 2;
    card.classList.toggle("unlocked", unlocked);
    const p = card.querySelector("p");
    if (p) p.textContent = unlocked ? "Unlocked for you in this session." : `Unlocked after ${idx + 2} feedback submissions.`;
  });
  if (thanksTimerId) clearInterval(thanksTimerId);
  thanksTimerId = setInterval(() => {
    left -= 1;
    if (thanksCountdown) thanksCountdown.textContent = `Returning in ${left}s...`;
    if (left <= 0) {
      clearInterval(thanksTimerId);
      thanksTimerId = null;
      closeThanksPage();
    }
  }, 1000);
}

function closeThanksPage() {
  feedbackThanksPage?.classList.remove("open");
  feedbackThanksPage?.setAttribute("aria-hidden", "true");
  if (thanksTimerId) clearInterval(thanksTimerId);
  thanksTimerId = null;
}

function getSessionId() {
  const existing = localStorage.getItem(sessionIdKey);
  if (existing) return existing;
  const day = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const id = `AC-${day}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  localStorage.setItem(sessionIdKey, id);
  return id;
}

function cardStars(n) {
  return "★★★★★".slice(0, n).padEnd(5, "☆");
}

function moodEmoji(label) {
  if (label === "Loved it") return "😍";
  if (label === "Nice") return "🙂";
  if (label === "Good") return "😌";
  if (label === "Needs tweaks") return "🤔";
  return "✨";
}

function loadCommunityTestimonials() {
  try {
    return JSON.parse(localStorage.getItem(testimonialStorageKey) || "[]");
  } catch {
    return [];
  }
}

function saveCommunityTestimonials(items) {
  localStorage.setItem(testimonialStorageKey, JSON.stringify(items.slice(0, 18)));
}

function loadHelpfulMap() {
  try {
    return JSON.parse(localStorage.getItem(helpfulStorageKey) || "{}");
  } catch {
    return {};
  }
}

function saveHelpfulMap(map) {
  localStorage.setItem(helpfulStorageKey, JSON.stringify(map));
}

function loadPinnedSet() {
  return new Set(JSON.parse(localStorage.getItem(pinnedStorageKey) || "[]"));
}

function savePinnedSet(set) {
  localStorage.setItem(pinnedStorageKey, JSON.stringify([...set]));
}

function loadHiddenSet() {
  return new Set(JSON.parse(localStorage.getItem(hiddenStorageKey) || "[]"));
}

function saveHiddenSet(set) {
  localStorage.setItem(hiddenStorageKey, JSON.stringify([...set]));
}

function getAllTestimonialData() {
  const helpful = loadHelpfulMap();
  const pinned = loadPinnedSet();
  const featured = featuredCards.map((card) => ({
    id: card.dataset.id || `featured-${Math.random().toString(36).slice(2, 8)}`,
    avatar: card.querySelector(".avatar")?.textContent || "NA",
    role: card.querySelector(".t-role")?.textContent || "Reviewer",
    text: card.querySelector(".t-msg")?.textContent || "",
    rating: Number(card.dataset.rating || 5),
    ts: card.dataset.ts || new Date().toISOString(),
    source: "featured",
    helpful: helpful[card.dataset.id || ""] || 0,
    pinned: pinned.has(card.dataset.id || ""),
  }));
  const community = loadCommunityTestimonials().map((item) => ({
    ...item,
    helpful: helpful[item.id] || 0,
    pinned: pinned.has(item.id),
  }));
  return [...featured, ...community];
}

function sortTestimonials(list) {
  const sorted = [...list].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    if (testimonialSort?.value === "newest") {
      return new Date(b.ts).getTime() - new Date(a.ts).getTime();
    }
    if (testimonialSort?.value === "rating") {
      return b.rating - a.rating || new Date(b.ts).getTime() - new Date(a.ts).getTime();
    }
    if (testimonialSort?.value === "helpful") {
      return b.helpful - a.helpful || new Date(b.ts).getTime() - new Date(a.ts).getTime();
    }
    return 0;
  });
  if (testimonialShuffleMode) {
    for (let i = sorted.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
    }
  }
  return sorted;
}

function filterTestimonials(list) {
  const hidden = loadHiddenSet();
  const q = (testimonialSearch?.value || "").trim().toLowerCase();
  const roleValue = testimonialRoleFilter?.value || "all";
  const minRating = Number(testimonialMinRating?.value || "1");
  return list.filter((item) => {
    if (hidden.has(item.id)) return false;
    if (testimonialView === "five" && item.rating !== 5) return false;
    if (testimonialView === "community" && item.source !== "community") return false;
    if (roleValue !== "all" && item.role !== roleValue) return false;
    if (item.rating < minRating) return false;
    if (q) {
      const text = `${item.role} ${item.text}`.toLowerCase();
      if (!text.includes(q)) return false;
    }
    return true;
  });
}

function renderTestimonialStats(fullList) {
  if (!testimonialTotalCount || !testimonialCommunityCount || !testimonialAvgRating) return;
  const total = fullList.length;
  const community = fullList.filter((item) => item.source === "community").length;
  const avg = total ? fullList.reduce((sum, item) => sum + item.rating, 0) / total : 0;
  testimonialTotalCount.textContent = String(total);
  testimonialCommunityCount.textContent = String(community);
  testimonialAvgRating.textContent = avg.toFixed(1);
}

function renderTestimonialDots(count) {
  if (!dotsWrap) return;
  dotsWrap.innerHTML = "";
  for (let i = 0; i < count; i += 1) {
    const btn = document.createElement("button");
    btn.className = `dot-btn${i === slideIndex ? " active" : ""}`;
    btn.setAttribute("aria-label", `Go to testimonial ${i + 1}`);
    btn.addEventListener("click", () => {
      slideIndex = i;
      updateCarousel();
    });
    dotsWrap.appendChild(btn);
  }
}

function renderTestimonialCards() {
  if (!track) return;
  const all = getAllTestimonialData();
  renderTestimonialStats(all);
  const list = sortTestimonials(filterTestimonials(all));
  if (!list.length) {
    track.innerHTML = `<article class="testimonial-card"><div class="avatar">NA</div><p class="t-role">No feedback</p><p>No testimonials for this filter yet.</p><div class="stars">☆☆☆☆☆</div></article>`;
    slideIndex = 0;
    renderTestimonialDots(1);
    updateCarousel();
    return;
  }
  track.innerHTML = list
    .map((item) => {
      return `<article class="testimonial-card" data-id="${item.id}" data-rating="${item.rating}" data-source="${item.source}" data-ts="${item.ts}">
        <div class="avatar">${item.avatar}</div>
        <p class="t-role">${item.role} <span class="t-mood">${moodEmoji(item.mood || "")}</span></p>
        <p class="t-msg">${item.text}</p>
        <div class="stars">${cardStars(item.rating)}</div>
        <div class="testimonial-card-actions">
          <button class="helpful-btn" type="button" data-helpful="${item.id}">Helpful <span>${item.helpful}</span></button>
          <button class="t-pin-btn${item.pinned ? " active" : ""}" type="button" data-pin="${item.id}">${item.pinned ? "Pinned" : "Pin"}</button>
          <button class="t-hide-btn" type="button" data-hide="${item.id}">Hide</button>
        </div>
      </article>`;
    })
    .join("");
  slideIndex = Math.min(slideIndex, list.length - 1);
  renderTestimonialDots(list.length);
  updateCarousel();
}

function updateCarousel() {
  if (!track) return;
  const cards = Array.from(track.children);
  const size = cards.length || 1;
  if (slideIndex >= size) slideIndex = 0;
  if (slideIndex < 0) slideIndex = size - 1;
  track.style.transform = `translateX(-${slideIndex * 100}%)`;
  track.style.transition = "transform 0.45s ease";
  dotsWrap?.querySelectorAll(".dot-btn").forEach((dot, i) => dot.classList.toggle("active", i === slideIndex));
}

function restartTestimonialAutoplay() {
  if (testimonialTimer) clearInterval(testimonialTimer);
  if (!testimonialAutoplay) return;
  testimonialTimer = setInterval(() => {
    slideIndex += 1;
    updateCarousel();
  }, 5000);
}

renderTestimonialCards();
restartTestimonialAutoplay();

openFeedbackBtn?.addEventListener("click", () => openFeedbackModal());
feedbackExitOverlay?.addEventListener("click", () => closeFeedbackModal(true));
closeFeedbackBtn?.addEventListener("click", () => closeFeedbackModal(true));
skipFeedbackBtn?.addEventListener("click", () => closeFeedbackModal(true));
laterFeedbackBtn?.addEventListener("click", () => {
  localStorage.setItem(feedbackPromptDismissKey, String(Date.now() + 30 * 60 * 1000));
  closeFeedbackModal(false);
  showToast("We will ask again later.");
});
extendFeedbackBtn?.addEventListener("click", () => {
  feedbackSecondsLeft = Math.min(180, feedbackSecondsLeft + 30);
  updateFeedbackTimerUI();
  showToast("Added +30 seconds.");
});
closeThanksPageBtn?.addEventListener("click", closeThanksPage);
copyPortfolioLinkBtn?.addEventListener("click", async () => {
  const url = `${window.location.origin}${window.location.pathname}`;
  try {
    await navigator.clipboard.writeText(url);
    showToast("Portfolio link copied.");
  } catch {
    showToast("Copy failed.");
  }
});
jumpTestimonialsBtn?.addEventListener("click", () => {
  closeThanksPage();
});
openGiftFromThanksBtn?.addEventListener("click", () => {
  closeThanksPage();
  giftModal?.classList.add("open");
  giftModal?.setAttribute("aria-hidden", "false");
});
copySessionIdBtn?.addEventListener("click", async () => {
  const id = getSessionId();
  try {
    await navigator.clipboard.writeText(id);
    showToast(`Session ID copied: ${id}`);
  } catch {
    showToast(`Session ID: ${id}`);
  }
});
copyThanksSummaryBtn?.addEventListener("click", async () => {
  const text = [
    "Thanks for reviewing this portfolio.",
    thanksMeta?.textContent || "",
    thanksSpotlight?.textContent || "",
    `Session: ${getSessionId()}`,
  ]
    .filter(Boolean)
    .join("\n");
  try {
    await navigator.clipboard.writeText(text);
    showToast("Thanks summary copied.");
  } catch {
    showToast(text);
  }
});

document.addEventListener("mouseleave", (e) => {
  if (feedbackModalShown) return;
  if (!canShowFeedbackPrompt()) return;
  if (e.clientY <= 0) {
    openFeedbackModal();
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "hidden") return;
  if (feedbackModalShown) return;
  if (!canShowFeedbackPrompt()) return;
  setTimeout(() => {
    if (!document.hidden) {
      openFeedbackModal();
    }
  }, 120);
});

window.addEventListener("beforeunload", (e) => {
  if (feedbackModalShown) return;
  if (!canShowFeedbackPrompt()) return;
  e.preventDefault();
  e.returnValue = "";
});

nextBtn?.addEventListener("click", () => {
  slideIndex += 1;
  updateCarousel();
});

prevBtn?.addEventListener("click", () => {
  slideIndex -= 1;
  updateCarousel();
});

track?.addEventListener("click", (e) => {
  const btn = e.target.closest(".helpful-btn");
  const pinBtn = e.target.closest(".t-pin-btn");
  const hideBtn = e.target.closest(".t-hide-btn");

  if (btn) {
    const id = btn.dataset.helpful;
    if (!id) return;
    const map = loadHelpfulMap();
    map[id] = (map[id] || 0) + 1;
    saveHelpfulMap(map);
    const value = btn.querySelector("span");
    if (value) value.textContent = String(map[id]);
    showToast("Thanks for marking this helpful.");
    renderTestimonialCards();
    return;
  }

  if (pinBtn) {
    const id = pinBtn.dataset.pin;
    if (!id) return;
    const set = loadPinnedSet();
    if (set.has(id)) set.delete(id);
    else set.add(id);
    savePinnedSet(set);
    renderTestimonialCards();
    showToast(set.has(id) ? "Testimonial pinned." : "Pin removed.");
    return;
  }

  if (hideBtn) {
    const id = hideBtn.dataset.hide;
    if (!id) return;
    const set = loadHiddenSet();
    set.add(id);
    saveHiddenSet(set);
    renderTestimonialCards();
    showToast("Testimonial hidden.");
  }
});

track?.addEventListener("mouseenter", () => {
  if (testimonialTimer) clearInterval(testimonialTimer);
});
track?.addEventListener("mouseleave", () => {
  restartTestimonialAutoplay();
});

toggleTestimonialAutoplay?.addEventListener("click", () => {
  testimonialAutoplay = !testimonialAutoplay;
  toggleTestimonialAutoplay.textContent = testimonialAutoplay ? "Pause Auto" : "Play Auto";
  restartTestimonialAutoplay();
});

testimonialFilters?.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    testimonialFilters.querySelectorAll("button").forEach((node) => node.classList.remove("active"));
    btn.classList.add("active");
    testimonialView = btn.dataset.view || "all";
    slideIndex = 0;
    renderTestimonialCards();
  });
});

testimonialSort?.addEventListener("change", () => {
  testimonialShuffleMode = false;
  slideIndex = 0;
  renderTestimonialCards();
});

testimonialSearch?.addEventListener("input", () => {
  slideIndex = 0;
  renderTestimonialCards();
});

testimonialRoleFilter?.addEventListener("change", () => {
  slideIndex = 0;
  renderTestimonialCards();
});

testimonialMinRating?.addEventListener("change", () => {
  slideIndex = 0;
  renderTestimonialCards();
});

shuffleTestimonialsBtn?.addEventListener("click", () => {
  testimonialShuffleMode = true;
  slideIndex = 0;
  renderTestimonialCards();
  showToast("Testimonials shuffled.");
});

exportTestimonialsBtn?.addEventListener("click", () => {
  const visible = sortTestimonials(filterTestimonials(getAllTestimonialData()));
  const lines = visible.map((item, idx) => `${idx + 1}. [${item.role}] (${cardStars(item.rating)}) ${item.text}`);
  const content = `Testimonials Snapshot\n\n${lines.join("\n") || "No items"}`;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "testimonials-snapshot.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

resetTestimonialsBtn?.addEventListener("click", () => {
  localStorage.removeItem(testimonialStorageKey);
  localStorage.removeItem(helpfulStorageKey);
  localStorage.removeItem(pinnedStorageKey);
  localStorage.removeItem(hiddenStorageKey);
  testimonialView = "all";
  testimonialShuffleMode = false;
  testimonialFilters?.querySelectorAll("button").forEach((node) => node.classList.toggle("active", node.dataset.view === "all"));
  if (testimonialSort) testimonialSort.value = "featured";
  if (testimonialRoleFilter) testimonialRoleFilter.value = "all";
  if (testimonialMinRating) testimonialMinRating.value = "1";
  if (testimonialSearch) testimonialSearch.value = "";
  slideIndex = 0;
  renderTestimonialCards();
  showToast("Testimonial data reset.");
});

if (ratingInput) {
  ratingInput.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRating = Number(btn.dataset.rate || 5);
      ratingInput.querySelectorAll("button").forEach((node) => {
        const rate = Number(node.dataset.rate || 0);
        node.classList.toggle("active", rate <= activeRating);
      });
      updateFeedbackReadiness();
    });
  });
}

testimonialMessage?.addEventListener("input", () => {
  if (!testimonialCount) return;
  const left = 240 - (testimonialMessage.value || "").length;
  testimonialCount.textContent = `${Math.max(0, left)} chars left`;
  updateFeedbackReadiness();
});
testimonialName?.addEventListener("input", updateFeedbackReadiness);
testimonialRole?.addEventListener("change", updateFeedbackReadiness);

feedbackMood?.querySelectorAll(".mood-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedMood = btn.dataset.mood || "Nice";
    feedbackMood.querySelectorAll(".mood-btn").forEach((node) => node.classList.toggle("active", node === btn));
    const tone = selectedMood === "Loved it" ? "var(--secondary)" : selectedMood === "Needs tweaks" ? "#f97316" : "var(--primary)";
    feedbackExitModal?.style.setProperty("--feedback-tone", tone);
  });
});

feedbackTags?.querySelectorAll(".feedback-tag").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tag = btn.dataset.tag;
    if (!tag) return;
    if (selectedTags.has(tag)) selectedTags.delete(tag);
    else selectedTags.add(tag);
    btn.classList.toggle("active", selectedTags.has(tag));
    updateFeedbackReadiness();
  });
});

feedbackTemplates?.querySelectorAll(".feedback-template").forEach((btn) => {
  btn.addEventListener("click", () => {
    const txt = btn.textContent?.trim() || "";
    if (!testimonialMessage) return;
    testimonialMessage.value = txt;
    testimonialMessage.dispatchEvent(new Event("input"));
  });
});

[testimonialName, testimonialRole, testimonialMessage].forEach((el) => {
  el?.addEventListener("input", () => {
    const draft = {
      name: testimonialName?.value || "",
      role: testimonialRole?.value || "",
      message: testimonialMessage?.value || "",
    };
    localStorage.setItem(feedbackDraftKey, JSON.stringify(draft));
  });
});

testimonialForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = (testimonialName?.value || "").trim();
  const role = (testimonialRole?.value || "").trim();
  const message = (testimonialMessage?.value || "").trim();
  if (name.length < 2 || role.length < 2 || message.length < 6) {
    showToast("Please add complete feedback.");
    return;
  }
  const item = {
    id: `community-${Date.now()}`,
    avatar: name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("")
      .slice(0, 2) || "NA",
    role,
    text: `${message}${selectedTags.size ? ` [${[...selectedTags].join(", ")}]` : ""}`,
    rating: activeRating,
    ts: new Date().toISOString(),
    source: "community",
    mood: selectedMood,
  };
  const list = loadCommunityTestimonials();
  list.unshift(item);
  saveCommunityTestimonials(list);
  localStorage.removeItem(feedbackDraftKey);
  const submitCount = Number(localStorage.getItem(feedbackSubmitCountKey) || "0") + 1;
  localStorage.setItem(feedbackSubmitCountKey, String(submitCount));
  testimonialForm.reset();
  activeRating = 5;
  selectedMood = "Loved it";
  selectedTags.clear();
  testimonialCount.textContent = "240 chars left";
  ratingInput?.querySelectorAll("button").forEach((node) => {
    const rate = Number(node.dataset.rate || 0);
    node.classList.toggle("active", rate <= 5);
  });
  feedbackMood?.querySelectorAll(".mood-btn").forEach((node) => {
    node.classList.toggle("active", node.dataset.mood === "Loved it");
  });
  feedbackTags?.querySelectorAll(".feedback-tag").forEach((node) => node.classList.remove("active"));
  updateFeedbackReadiness();
  testimonialView = "community";
  testimonialFilters?.querySelectorAll("button").forEach((node) => {
    node.classList.toggle("active", node.dataset.view === "community");
  });
  testimonialSort && (testimonialSort.value = "newest");
  slideIndex = 0;
  renderTestimonialCards();
  showToast("Feedback posted to testimonials.");
  closeFeedbackModal(true);
  openThanksPage();
});

window.addEventListener("keydown", (e) => {
  if (e.shiftKey && e.key.toLowerCase() === "f") {
    e.preventDefault();
    openFeedbackModal();
  }
});

if (liveVisitorPill) {
  let viewers = 110 + Math.floor(Math.random() * 40);
  const tick = () => {
    const delta = Math.floor(Math.random() * 5) - 2;
    viewers = Math.max(72, Math.min(220, viewers + delta));
    const trend = delta >= 0 ? "↑" : "↓";
    liveVisitorPill.textContent = `Live viewers now: ${viewers} ${trend}`;
  };
  tick();
  setInterval(tick, 2800);
}

if (visitorGreeting) {
  const hr = new Date().getHours();
  const prefix = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
  visitorGreeting.textContent = visitorGreeting.textContent.replace("Welcome", prefix);
}

window.addEventListener("keydown", (e) => {
  if (!track) return;
  const rect = track.getBoundingClientRect();
  const inView = rect.bottom > 140 && rect.top < window.innerHeight - 140;
  if (!inView) return;
  if (e.key === "ArrowRight") {
    slideIndex += 1;
    updateCarousel();
  } else if (e.key === "ArrowLeft") {
    slideIndex -= 1;
    updateCarousel();
  }
});

track?.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0]?.clientX || 0;
  touchDeltaX = 0;
});
track?.addEventListener("touchmove", (e) => {
  const x = e.changedTouches[0]?.clientX || 0;
  touchDeltaX = x - touchStartX;
});
track?.addEventListener("touchend", () => {
  if (Math.abs(touchDeltaX) < 40) return;
  if (touchDeltaX < 0) slideIndex += 1;
  else slideIndex -= 1;
  updateCarousel();
});

const heroArea = document.querySelector(".hero-grid");
const heroMotionCards = document.querySelectorAll(".profile-card");
const skillCards = document.querySelectorAll(".skill-card");

if (heroArea && heroMotionCards.length) {
  heroArea.addEventListener("mousemove", (e) => {
    const rect = heroArea.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    heroMotionCards.forEach((card, i) => {
      const depth = i % 2 === 0 ? 8 : 5;
      card.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

  heroArea.addEventListener("mouseleave", () => {
    heroMotionCards.forEach((card) => {
      card.style.transform = "";
    });
  });
}

const heroParticles = document.getElementById("heroParticles");
if (heroParticles && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const ctx = heroParticles.getContext("2d");
  const particles = [];
  const count = 34;
  let w = 0;
  let h = 0;

  const resize = () => {
    const rect = heroParticles.getBoundingClientRect();
    w = heroParticles.width = Math.max(320, Math.floor(rect.width));
    h = heroParticles.height = Math.max(220, Math.floor(rect.height));
  };
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 2.4,
      vx: -0.4 + Math.random() * 0.8,
      vy: -0.4 + Math.random() * 0.8,
      a: 0.15 + Math.random() * 0.35,
    });
  }

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(18,96,255,${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(tick);
  };
  tick();
}

skillCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.transform = `translateY(-5px) rotateX(${y}deg) rotateY(${x}deg)`;
    card.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    card.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

document.querySelectorAll(".ripple").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";
    const rect = btn.getBoundingClientRect();
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
  });
});

function updateFormMeter() {
  if (!formMeterFill || !formMeterText) return;
  const checks = [
    (nameInput?.value || "").trim().length >= 2,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((emailInput?.value || "").trim()),
    (messageInput?.value || "").trim().length >= 30,
  ];
  const score = Math.round((checks.filter(Boolean).length / checks.length) * 100);
  formMeterFill.style.width = `${score}%`;
  formMeterText.textContent = `Readiness: ${score}%`;
}

const draftKey = "portfolio-contact-draft";
function loadDraft() {
  try {
    const raw = localStorage.getItem(draftKey);
    if (!raw) return;
    const draft = JSON.parse(raw);
    if (nameInput) nameInput.value = draft.name || "";
    if (emailInput) emailInput.value = draft.email || "";
    if (messageInput) messageInput.value = draft.message || "";
    if (draftStatus && draft.savedAt) draftStatus.textContent = `Draft restored • ${draft.savedAt}`;
  } catch {
    if (draftStatus) draftStatus.textContent = "Draft unavailable.";
  }
  updateFormMeter();
}

let draftTimer = null;
function saveDraft() {
  if (!nameInput || !emailInput || !messageInput) return;
  const payload = {
    name: nameInput.value,
    email: emailInput.value,
    message: messageInput.value,
    savedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
  localStorage.setItem(draftKey, JSON.stringify(payload));
  if (draftStatus) draftStatus.textContent = `Draft saved • ${payload.savedAt}`;
}

[nameInput, emailInput, messageInput].forEach((input) => {
  input?.addEventListener("input", () => {
    updateFormMeter();
    if (draftTimer) clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraft, 450);
  });
});

loadDraft();

document.querySelector(".contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const button = e.target.querySelector("button");
  const prev = button.textContent;
  button.textContent = "Message Sent";
  localStorage.removeItem(draftKey);
  if (draftStatus) draftStatus.textContent = "Draft cleared after send.";
  setTimeout(() => {
    button.textContent = prev;
    e.target.reset();
    updateFormMeter();
  }, 1400);
});

const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = "hello@example.com";
    const oldLabel = copyEmailBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Email Copied";
    } catch {
      copyEmailBtn.textContent = "Copy Failed";
    }
    setTimeout(() => {
      copyEmailBtn.textContent = oldLabel;
    }, 1400);
  });
}

const voiceIntroBtn = document.getElementById("voiceIntroBtn");
let speaking = false;
if (voiceIntroBtn && "speechSynthesis" in window) {
  voiceIntroBtn.addEventListener("click", () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      voiceIntroBtn.textContent = "Listen Intro";
      return;
    }
    const intro =
      "Hi, I am Alex Carter, a full stack engineer focused on scalable backend systems and polished product experiences.";
    const utterance = new SpeechSynthesisUtterance(intro);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onend = () => {
      speaking = false;
      voiceIntroBtn.textContent = "Listen Intro";
    };
    window.speechSynthesis.speak(utterance);
    speaking = true;
    voiceIntroBtn.textContent = "Stop Intro";
  });
}

const exportBriefBtn = document.getElementById("exportBriefBtn");
if (exportBriefBtn) {
  exportBriefBtn.addEventListener("click", () => {
    const summary = [
      "Recruiter Brief - Alex Carter",
      "",
      "Role Focus: Full Stack Engineer / Backend Engineer",
      "Core Skills: Java, Spring Boot, MySQL, Python, FastAPI, JavaScript, System Design",
      "Top Outcomes: 42% API latency reduction, strong reliability improvements, faster delivery cadence",
      "Availability: Open for interviews",
      "Contact: hello@example.com",
    ].join("\n");
    const blob = new Blob([summary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "alex-carter-recruiter-brief.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
}

const statTime = document.getElementById("statTime");
const statSections = document.getElementById("statSections");
const statInteractions = document.getElementById("statInteractions");
const allSections = Array.from(document.querySelectorAll("section[id]"));
const seenSections = new Set();
let interactionCount = 0;
let secondsOnPage = 0;

function updateEngagementUI() {
  if (statTime) {
    const mm = String(Math.floor(secondsOnPage / 60)).padStart(2, "0");
    const ss = String(secondsOnPage % 60).padStart(2, "0");
    statTime.textContent = `${mm}:${ss}`;
  }
  if (statSections) statSections.textContent = String(seenSections.size);
  if (statInteractions) statInteractions.textContent = String(interactionCount);
  if (statCompletion && completionFill) {
    const completion = Math.round((seenSections.size / Math.max(1, allSections.length)) * 100);
    statCompletion.textContent = `${completion}%`;
    completionFill.style.width = `${completion}%`;
  }
  if (statScore) {
    const timeScore = Math.min(40, Math.round((secondsOnPage / 120) * 40));
    const sectionScore = Math.min(35, Math.round((seenSections.size / Math.max(1, allSections.length)) * 35));
    const actionScore = Math.min(25, Math.round((interactionCount / 24) * 25));
    const totalScore = timeScore + sectionScore + actionScore;
    statScore.textContent = String(totalScore);
    if (statRank) {
      statRank.textContent =
        totalScore >= 90 ? "Principal" : totalScore >= 75 ? "Architect" : totalScore >= 55 ? "Builder" : "Explorer";
    }
  }
}

setInterval(() => {
  secondsOnPage += 1;
  updateEngagementUI();
}, 1000);

const sectionSeenObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.target.id) {
        seenSections.add(entry.target.id);
        updateEngagementUI();
      }
    });
  },
  { threshold: 0.35 }
);
allSections.forEach((section) => sectionSeenObserver.observe(section));

document.addEventListener("click", (e) => {
  if (e.target.closest("button, a, .tab-btn, .dock-dot")) {
    interactionCount += 1;
    updateEngagementUI();
  }
});

const toastStack = document.getElementById("toastStack");
const unlocked = new Set();
function showToast(message) {
  if (!toastStack) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastStack.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}

function getClaimedGiftCount() {
  return JSON.parse(localStorage.getItem("portfolio-claimed-gifts") || "[]").length;
}

const achievementDefs = [
  { id: "first_visit", label: "First Visit", check: () => true },
  { id: "explorer", label: "Section Explorer", check: () => seenSections.size >= 5 },
  { id: "engager", label: "High Interaction", check: () => interactionCount >= 18 },
  { id: "returner", label: "Return Visitor", check: () => Number(localStorage.getItem("portfolio-visit-streak") || "1") >= 3 },
  { id: "gift_hunter", label: "Gift Hunter", check: () => getClaimedGiftCount() >= 2 },
  {
    id: "daily_collector",
    label: "Daily Collector",
    check: () => JSON.parse(localStorage.getItem("portfolio-daily-drop-viewed") || "[]").length >= 3,
  },
];

function refreshAchievements() {
  if (!achievementGrid) return;
  const unlockedIds = new Set(JSON.parse(localStorage.getItem("portfolio-achievements-unlocked") || "[]"));
  let changed = false;
  achievementDefs.forEach((ach) => {
    if (ach.check() && !unlockedIds.has(ach.id)) {
      unlockedIds.add(ach.id);
      changed = true;
      showToast(`Badge unlocked: ${ach.label}`);
    }
  });
  if (changed) {
    localStorage.setItem("portfolio-achievements-unlocked", JSON.stringify([...unlockedIds]));
  }
  achievementGrid.innerHTML = achievementDefs
    .map((ach) => {
      const on = unlockedIds.has(ach.id);
      return `<div class="ach-badge ${on ? "on" : "off"}"><span>${on ? "✓" : "•"}</span><strong>${ach.label}</strong></div>`;
    })
    .join("");
}
refreshAchievements();
setInterval(refreshAchievements, 2500);

function runCelebrationBurst() {
  if (!celebrationBurst) return;
  celebrationBurst.innerHTML = "";
  const glyphs = ["+", "*", "•", "✦", "◆"];
  for (let i = 0; i < 26; i += 1) {
    const part = document.createElement("span");
    part.textContent = glyphs[i % glyphs.length];
    part.style.left = `${Math.random() * 100}%`;
    part.style.top = `${50 + Math.random() * 8}%`;
    part.style.setProperty("--dx", `${-140 + Math.random() * 280}px`);
    part.style.setProperty("--dy", `${-220 - Math.random() * 160}px`);
    part.style.animationDelay = `${Math.random() * 0.18}s`;
    celebrationBurst.appendChild(part);
  }
  celebrationBurst.classList.add("show");
  setTimeout(() => {
    celebrationBurst.classList.remove("show");
    celebrationBurst.innerHTML = "";
  }, 1300);
}

function unlock(key, message) {
  if (unlocked.has(key)) return;
  unlocked.add(key);
  showToast(message);
}

setInterval(() => {
  if (secondsOnPage >= 20) unlock("dwell20", "Recruiter signal: visitor stayed 20+ seconds");
  if (seenSections.size >= 5) unlock("sections5", "Engagement unlocked: explored 5+ sections");
  if (interactionCount >= 8) unlock("actions8", "Strong interest: 8+ interactions completed");
}, 1500);

function updateNetStatus() {
  if (!netStatus) return;
  const online = navigator.onLine;
  netStatus.textContent = online ? "Online" : "Offline";
  netStatus.classList.toggle("offline", !online);
}
updateNetStatus();
window.addEventListener("online", updateNetStatus);
window.addEventListener("offline", updateNetStatus);

if (nextSectionBtn) {
  const goToNextSection = () => {
    const offset = (navbar?.offsetHeight || 0) + 16;
    const currentY = window.scrollY + offset + 8;
    const next = allSections.find((section) => section.offsetTop > currentY);
    const target = next || allSections[0];
    if (!target) return;
    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  };

  nextSectionBtn.addEventListener("click", goToNextSection);

  const toggleNextButton = () => {
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 90;
    nextSectionBtn.classList.toggle("hide", nearBottom);
  };
  toggleNextButton();
  window.addEventListener("scroll", toggleNextButton);
}

function buildRecapLines() {
  const topSections = [...seenSections].slice(0, 6);
  const scoreValue = statScore?.textContent || "0";
  return [
    `Time on page: ${statTime?.textContent || "00:00"}`,
    `Sections explored: ${statSections?.textContent || "0"}`,
    `Interactions: ${statInteractions?.textContent || "0"}`,
    `Completion: ${statCompletion?.textContent || "0%"}`,
    `Engagement score: ${scoreValue}`,
    `Rank: ${statRank?.textContent || "Explorer"}`,
    `Visited sections: ${topSections.length ? topSections.join(", ") : "None yet"}`,
    `Network: ${navigator.onLine ? "Online" : "Offline"}`,
  ];
}

function openRecapModal() {
  if (!recapModal || !recapList) return;
  recapList.innerHTML = buildRecapLines().map((line) => `<li>${line}</li>`).join("");
  recapModal.classList.add("open");
  recapModal.setAttribute("aria-hidden", "false");
}

function closeRecapModal() {
  recapModal?.classList.remove("open");
  recapModal?.setAttribute("aria-hidden", "true");
}

openRecapBtn?.addEventListener("click", openRecapModal);
closeRecap?.addEventListener("click", closeRecapModal);
recapOverlay?.addEventListener("click", closeRecapModal);
copyRecapBtn?.addEventListener("click", async () => {
  const text = `Session Recap\n${buildRecapLines().map((line) => `- ${line}`).join("\n")}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Session recap copied.");
  } catch {
    showToast("Could not copy recap.");
  }
});

let idleTimer = null;
let idleNotified = false;
function resetIdleTimer() {
  if (idleTimer) clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (idleNotified) return;
    idleNotified = true;
    showToast("Tip: open CMD Panel and run 'help' to explore hidden actions.");
  }, 35000);
}
["mousemove", "keydown", "scroll", "click", "touchstart"].forEach((evt) => {
  window.addEventListener(evt, () => {
    idleNotified = false;
    resetIdleTimer();
  });
});
resetIdleTimer();

if (streakPill) {
  const today = new Date();
  const todayKey = today.toISOString().slice(0, 10);
  const lastVisit = localStorage.getItem("portfolio-last-visit");
  let streak = Number(localStorage.getItem("portfolio-visit-streak") || "1");
  if (lastVisit && lastVisit !== todayKey) {
    const prev = new Date(lastVisit);
    const diffDays = Math.floor((today.setHours(0, 0, 0, 0) - prev.setHours(0, 0, 0, 0)) / 86400000);
    if (diffDays === 1) streak += 1;
    else if (diffDays > 1) streak = 1;
  }
  localStorage.setItem("portfolio-last-visit", todayKey);
  localStorage.setItem("portfolio-visit-streak", String(streak));
  streakPill.textContent = `Visit Streak: ${streak} day${streak > 1 ? "s" : ""}`;
}

document.querySelectorAll("main section[id]").forEach((section) => {
  const head = section.querySelector(".section-head");
  if (!head || head.querySelector(".read-time")) return;
  const words = section.textContent.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 180));
  const chip = document.createElement("span");
  chip.className = "read-time";
  chip.textContent = `~${minutes} min read`;
  head.appendChild(chip);
});

document.querySelectorAll("main section[id]").forEach((section) => {
  const head = section.querySelector(".section-head");
  if (!head || head.querySelector(".section-copy-btn")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "section-copy-btn";
  btn.textContent = "Copy Section Link";
  btn.addEventListener("click", async () => {
    const url = `${window.location.origin}${window.location.pathname}#${section.id}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`Copied link to #${section.id}`);
    } catch {
      showToast("Copy failed");
    }
  });
  head.appendChild(btn);
});

let tourTimer = null;
startTourBtn?.addEventListener("click", () => {
  if (tourTimer) {
    clearInterval(tourTimer);
    tourTimer = null;
    startTourBtn.textContent = "Take Tour";
    return;
  }
  const stops = ["hero", "about", "skills", "projects", "recruiter", "contact"];
  let idx = 0;
  startTourBtn.textContent = "Stop Tour";
  showToast("Starting guided tour...");
  const step = () => {
    const sectionId = stops[idx];
    const anchor = document.querySelector(`a[href="#${sectionId}"]`);
    if (anchor) {
      anchor.click();
    } else {
      const section = document.getElementById(sectionId);
      if (section) {
        const navOffset = navbar ? navbar.offsetHeight + 10 : 0;
        const y = section.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    }
    idx += 1;
    if (idx >= stops.length) {
      clearInterval(tourTimer);
      tourTimer = null;
      startTourBtn.textContent = "Take Tour";
      showToast("Tour complete. Thanks for exploring.");
    }
  };
  step();
  tourTimer = setInterval(step, 2600);
});

const devQuotes = [
  { text: "Great code is not just readable, it is dependable under pressure.", author: "Engineering Principle" },
  { text: "Performance is a feature users feel before they understand.", author: "Product Mindset" },
  { text: "Simple architecture scales better than clever complexity.", author: "System Design Note" },
  { text: "Quality is speed when iteration happens in production.", author: "Delivery Doctrine" },
];
let quoteIndex = 0;
function renderQuote() {
  if (!quoteText || !quoteAuthor) return;
  const q = devQuotes[quoteIndex];
  quoteText.textContent = `"${q.text}"`;
  quoteAuthor.textContent = `- ${q.author}`;
}
renderQuote();
nextQuoteBtn?.addEventListener("click", () => {
  quoteIndex = (quoteIndex + 1) % devQuotes.length;
  renderQuote();
});
setInterval(() => {
  quoteIndex = (quoteIndex + 1) % devQuotes.length;
  renderQuote();
}, 9000);

const codingChallenges = [
  { task: "Design rate-limiting for a public API with tiered plans and burst traffic.", level: "Advanced" },
  { task: "Build an idempotent payment webhook processor with retry safety.", level: "Advanced" },
  { task: "Implement a searchable activity feed with cursor pagination and caching.", level: "Medium" },
  { task: "Design feature flags rollout for 1M users with instant rollback.", level: "Advanced" },
  { task: "Create a multi-tenant metrics pipeline with isolation guarantees.", level: "Hard" },
];
let challengeIndex = Math.floor(Math.random() * codingChallenges.length);
function renderChallenge() {
  if (!challengeText || !challengeMeta) return;
  const challenge = codingChallenges[challengeIndex];
  challengeText.textContent = challenge.task;
  challengeMeta.textContent = `Difficulty: ${challenge.level}`;
}
renderChallenge();
newChallengeBtn?.addEventListener("click", () => {
  challengeIndex = (challengeIndex + 1 + Math.floor(Math.random() * 2)) % codingChallenges.length;
  renderChallenge();
});
copyChallengeBtn?.addEventListener("click", async () => {
  const challenge = codingChallenges[challengeIndex];
  const text = `${challenge.task} (${challenge.level})`;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Challenge copied.");
  } catch {
    showToast("Copy failed.");
  }
});

const dailyDrops = [
  { title: "Architecture Quick Win", body: "Pick one API in your stack and define explicit SLOs for p95 latency and error rate." },
  { title: "Performance Booster", body: "Profile one endpoint today. Remove one N+1 query and measure the result before/after." },
  { title: "Leadership Move", body: "Write a one-page design note for a feature before coding. Share and gather async feedback." },
  { title: "Reliability Upgrade", body: "Add a timeout + retry + circuit-breaker flow to one external dependency call." },
  { title: "Career Edge", body: "Document one impact metric per project in STAR format for interview storytelling." },
  { title: "System Design Drill", body: "Design a feed service in 20 minutes: API, storage, caching, fanout, failure handling." },
  { title: "Code Quality Sprint", body: "Refactor one module to improve readability and testability without changing behavior." },
];

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function daySeed(key) {
  return key.split("-").reduce((acc, part) => acc + Number(part), 0);
}

let currentDropKey = getTodayKey();

function renderDailyDrop() {
  if (!dailyDropText) return;
  const today = getTodayKey();
  currentDropKey = today;
  const drop = dailyDrops[daySeed(today) % dailyDrops.length];
  const viewed = new Set(JSON.parse(localStorage.getItem("portfolio-daily-drop-viewed") || "[]"));
  const openedToday = viewed.has(today);
  dailyDropText.textContent = openedToday ? `${drop.title}: ${drop.body}` : `${drop.title} is ready. Open today's drop to reveal it.`;
  if (openDropBtn) openDropBtn.textContent = openedToday ? "Opened Today" : "Open Today's Drop";
  if (dropStreakChip) dropStreakChip.textContent = `Unique drops viewed: ${viewed.size}`;
}
renderDailyDrop();

function updateDailyDropCountdown() {
  if (!dailyDropMeta) return;
  const now = new Date();
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  const diff = Math.max(0, next.getTime() - now.getTime());
  const hh = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const mm = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const ss = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  dailyDropMeta.textContent = `Next drop in ${hh}:${mm}:${ss}`;
  const today = getTodayKey();
  if (today !== currentDropKey) {
    renderDailyDrop();
  }
}
setInterval(updateDailyDropCountdown, 1000);
updateDailyDropCountdown();

openDropBtn?.addEventListener("click", () => {
  const today = getTodayKey();
  const drop = dailyDrops[daySeed(today) % dailyDrops.length];
  const viewed = new Set(JSON.parse(localStorage.getItem("portfolio-daily-drop-viewed") || "[]"));
  if (!viewed.has(today)) {
    viewed.add(today);
    localStorage.setItem("portfolio-daily-drop-viewed", JSON.stringify([...viewed]));
    showToast("Daily drop unlocked. Come back tomorrow for a new one.");
  }
  dailyDropText.textContent = `${drop.title}: ${drop.body}`;
  if (openDropBtn) openDropBtn.textContent = "Opened Today";
  if (dropStreakChip) dropStreakChip.textContent = `Unique drops viewed: ${viewed.size}`;
  refreshAchievements();
});

if (recommendProjectBtn && roleSelect && recommendationHint) {
  recommendProjectBtn.addEventListener("click", () => {
    const role = roleSelect.value;
    let selected = null;
    if (role === "ai") {
      selected = projectCards.find((c) => (c.dataset.category || "").includes("ai"));
    } else if (role === "platform") {
      selected = projectCards.find((c) => (c.dataset.category || "").includes("platform"));
    } else if (role === "backend") {
      selected = projectCards.find((c) => (c.dataset.category || "").includes("backend"));
    } else {
      selected = projectCards[0] || null;
    }
    if (!selected) {
      recommendationHint.textContent = "No recommendation available right now.";
      return;
    }
    const title = selected.querySelector("h3")?.textContent || "Project";
    recommendationHint.textContent = `Recommended: ${title}`;
    selected.classList.add("spotlight");
    setTimeout(() => selected.classList.remove("spotlight"), 1400);
    const navOffset = navbar ? navbar.offsetHeight + 14 : 0;
    const y = selected.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    openProjectModal(selected);
  });
}

const pollKey = "portfolio-viewer-poll";
function getPoll() {
  return JSON.parse(localStorage.getItem(pollKey) || '{"wow":0,"solid":0,"improve":0}');
}
function renderPoll() {
  if (!pollResults) return;
  const data = getPoll();
  const total = Math.max(1, data.wow + data.solid + data.improve);
  const rows = [
    ["Wow", data.wow],
    ["Solid", data.solid],
    ["Needs More", data.improve],
  ];
  pollResults.innerHTML = rows
    .map(([label, value]) => {
      const pct = Math.round((value / total) * 100);
      return `<div class="poll-row"><span>${label}</span><div class="poll-track"><span style="width:${pct}%"></span></div><strong>${pct}%</strong></div>`;
    })
    .join("");
}
renderPoll();
pollButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.poll;
    if (!key) return;
    const data = getPoll();
    data[key] = (data[key] || 0) + 1;
    localStorage.setItem(pollKey, JSON.stringify(data));
    renderPoll();
    showToast("Thanks for your feedback.");
  });
});

const giftUnlockLevels = claimGiftButtons
  .map((btn) => Number(btn.dataset.unlock || 0))
  .filter((n) => Number.isFinite(n) && n > 0)
  .sort((a, b) => a - b);
const giftTargetSeconds = giftUnlockLevels[giftUnlockLevels.length - 1] || 75;
const unlockedGiftLevels = new Set();
let giftModalAutoOpened = false;

function getNextGiftUnlock() {
  return giftUnlockLevels.find((level) => secondsOnPage < level) || null;
}

function syncGiftButtons() {
  claimGiftButtons.forEach((btn) => {
    const key = btn.dataset.gift;
    const unlockAt = Number(btn.dataset.unlock || 0);
    const claimed = key ? claimedGifts.has(key) : false;
    const unlocked = secondsOnPage >= unlockAt;
    const giftCard = btn.closest(".gift-item");
    const meta = giftCard?.querySelector("small");
    if (meta) {
      if (claimed) {
        meta.textContent = "Claimed";
      } else if (!unlocked) {
        const left = Math.max(0, unlockAt - secondsOnPage);
        meta.textContent = `Unlocks in ${left}s`;
      } else {
        meta.textContent = "Unlocked";
      }
    }
    btn.classList.toggle("claimed", claimed);
    btn.disabled = !unlocked || claimed;
    if (claimed) {
      btn.textContent = "Claimed";
    } else if (!unlocked) {
      btn.textContent = `Locked (${unlockAt}s)`;
    } else {
      btn.textContent = "Claim Gift";
    }
  });
}

function updateGiftProgress() {
  if (!giftProgressFill || !giftProgressText) return;
  const pct = Math.min(100, Math.round((secondsOnPage / giftTargetSeconds) * 100));
  giftProgressFill.style.width = `${pct}%`;
  const nextUnlock = getNextGiftUnlock();
  giftProgressText.textContent = nextUnlock ? `Next gift unlock in ${nextUnlock - secondsOnPage}s` : "All gifts unlocked";

  giftUnlockLevels.forEach((level) => {
    if (secondsOnPage >= level && !unlockedGiftLevels.has(level)) {
      unlockedGiftLevels.add(level);
      showToast(`Gift level unlocked at ${level}s`);
      if (!giftModalAutoOpened) {
        giftModal?.classList.add("open");
        giftModal?.setAttribute("aria-hidden", "false");
        giftModalAutoOpened = true;
      }
    }
  });
  syncGiftButtons();
}

function closeGiftModal() {
  giftModal?.classList.remove("open");
  giftModal?.setAttribute("aria-hidden", "true");
}
giftClose?.addEventListener("click", closeGiftModal);
giftOverlay?.addEventListener("click", closeGiftModal);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeGiftModal();
});

const giftKey = "portfolio-claimed-gifts";
const claimedGifts = new Set(JSON.parse(localStorage.getItem(giftKey) || "[]"));
const giftPayloads = {
  "rapid-sheet": {
    filename: "interview-rapid-sheet.txt",
    content:
      "Interview Rapid Sheet\n\n1) Explain API idempotency with one real case.\n2) How would you debug latency spike at p95?\n3) What caching strategy fits read-heavy services?",
  },
  "flash-pack": {
    filename: "system-design-flash-pack.txt",
    content:
      "System Design Flash Pack\n\n- Design scalable feed service\n- Design notification fanout\n- Design multi-tenant metrics pipeline\n\nFor each: API, storage, scaling, failure plan.",
  },
  "prompt-kit": {
    filename: "productivity-prompt-kit.txt",
    content:
      "Productivity Prompt Kit\n\n- What did I optimize this week?\n- Which bottleneck matters most next?\n- What can I simplify in architecture today?",
  },
};

claimGiftButtons.forEach((btn) => {
  const key = btn.dataset.gift;
  if (!key) return;
  btn.addEventListener("click", () => {
    const unlockAt = Number(btn.dataset.unlock || 0);
    if (secondsOnPage < unlockAt) {
      showToast(`This gift unlocks at ${unlockAt}s.`);
      return;
    }
    if (claimedGifts.has(key)) {
      showToast("Gift already claimed.");
      return;
    }
    const payload = giftPayloads[key];
    if (!payload) return;
    const blob = new Blob([payload.content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = payload.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    claimedGifts.add(key);
    localStorage.setItem(giftKey, JSON.stringify([...claimedGifts]));
    syncGiftButtons();
    showToast("Gift claimed. Check your downloads.");
    if (claimedGifts.size >= Object.keys(giftPayloads).length) {
      const grandKey = "portfolio-grand-gift-celebration";
      if (!localStorage.getItem(grandKey)) {
        localStorage.setItem(grandKey, "true");
        showToast("All gift levels completed. Elite viewer unlocked.");
        runCelebrationBurst();
      }
    }
  });
});

syncGiftButtons();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    updateGiftProgress();
  }
});
setInterval(updateGiftProgress, 1000);
updateGiftProgress();
