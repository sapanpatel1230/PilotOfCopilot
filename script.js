/**
 * Pilot of Copilot v1.1.0 — Email Gate, Light/Dark Theme & Exact 5-Tab App Replica
 */
const CONFIG = {
  APK_URL: "downloads/Copilot-Solution-Compass-47cc1f7.apk",
  APK_FILENAME: "Copilot-Solution-Compass-47cc1f7.apk",
  STORAGE_KEY: "pilot_of_copilot_unlocked_email",
  THEME_KEY: "pilot_of_copilot_theme",
  // Optional: Paste a Formspree, Google Apps Script, or webhook URL to collect emails remotely.
  EMAIL_WEBHOOK_URL: "",
};

const RADAR_SVG = `
  <svg class="radar-dial" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5" stroke-dasharray="3 4" />
    <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1" />
    <path d="M50 50 L38 92 A44 44 0 0 0 74 86 Z" fill="rgba(245,158,11,0.32)" />
    <line x1="50" y1="50" x2="38" y2="92" stroke="#f59e0b" stroke-width="2" />
    <circle cx="50" cy="50" r="15" fill="#ffffff" />
    <path d="M44 47 L50 43 L56 47 L54 55 L46 55 Z" fill="#2457f5" />
  </svg>
`;

const APP_TABS = {
  plan: {
    render: () => `
      <div class="phone-plan-hero">
        <div>
          <div class="phone-plan-meta">Pilot of Copilot • Sapan Patel</div>
          <h3>File a flight plan for your idea</h3>
          <p>Describe it or attach the BRD. Get the right Copilot tools and a full build guide.</p>
        </div>
        ${RADAR_SVG}
      </div>
      <div class="phone-content-pad">
        <div class="usecase-card">
          <p class="usecase-title">Your use case</p>
          <div class="usecase-box">
            Example: HR gets 200 leave and policy questions a week by email. We want answers from our SharePoint policies and leave requests sent to managers for approval.
          </div>
          <div class="brd-row">
            <span aria-hidden="true">&#128206;</span>
            <div>
              <strong>Attach a BRD or SOW</strong>
              <span>PDF, Word or text, up to 6 MB</span>
            </div>
          </div>
        </div>
      </div>
    `,
  },
  learn: {
    render: () => `
      <div class="app-screen-header">
        <div>
          <h2 class="app-screen-title">Learn</h2>
          <p class="app-screen-subtitle">Short lessons for each Copilot tool, each with links to official Microsoft Learn pages.</p>
        </div>
      </div>
      <div class="phone-content-pad">
        <div class="app-list-card">
          <div class="app-icon-tile">CS</div>
          <div class="app-card-info">
            <h4>Copilot Studio</h4>
            <p>Build custom agents with instructions, knowledge, tools and skills</p>
          </div>
          <span class="app-progress">1/4 &rsaquo;</span>
        </div>
        <div class="app-list-card">
          <div class="app-icon-tile">CW</div>
          <div class="app-card-info">
            <h4>Cowork</h4>
            <p>Hand off multistep work across Microsoft 365</p>
          </div>
          <span class="app-progress">1/3 &rsaquo;</span>
        </div>
        <div class="app-list-card">
          <div class="app-icon-tile">AP</div>
          <div class="app-card-info">
            <h4>Autopilot</h4>
            <p>A constant cloud agent with its own identity and memory</p>
          </div>
          <span class="app-progress">1/2 &rsaquo;</span>
        </div>
        <div class="app-list-card">
          <div class="app-icon-tile">PA</div>
          <div class="app-card-info">
            <h4>Power Automate</h4>
            <p>Cloud flows, desktop flows and approvals</p>
          </div>
          <span class="app-progress">0/3 &rsaquo;</span>
        </div>
      </div>
    `,
  },
  certify: {
    render: () => `
      <div class="app-screen-header">
        <div>
          <h2 class="app-screen-title">Certify</h2>
          <p class="app-screen-subtitle">Microsoft's Copilot and AI certifications, with study notes and a practice quiz for each. Tap + to add one not listed.</p>
        </div>
        <button type="button" class="plus-fab" title="Add any certification" aria-label="Add any certification">+</button>
      </div>
      <div class="phone-content-pad">
        <div class="app-list-card">
          <div class="cert-badge">
            <span class="cert-code">AB-620</span>
            <span class="cert-level">Associate</span>
          </div>
          <div class="app-card-info">
            <h4>AI Agent Builder Associate</h4>
            <p>6 practice questions</p>
          </div>
          <span class="app-progress">&rsaquo;</span>
        </div>
        <div class="app-list-card">
          <div class="cert-badge">
            <span class="cert-code">AB-900</span>
            <span class="cert-level">Fundamentals</span>
          </div>
          <div class="app-card-info">
            <h4>Copilot and Agent Administration Fundamentals</h4>
            <p>5 practice questions</p>
          </div>
          <span class="app-progress">&rsaquo;</span>
        </div>
        <div class="app-list-card">
          <div class="cert-badge">
            <span class="cert-code">AB-730</span>
            <span class="cert-level">Fundamentals</span>
          </div>
          <div class="app-card-info">
            <h4>AI Business Professional</h4>
            <p>5 practice questions</p>
          </div>
          <span class="app-progress">&rsaquo;</span>
        </div>
        <div class="app-list-card">
          <div class="cert-badge">
            <span class="cert-code">AB-731</span>
            <span class="cert-level">Fundamentals</span>
          </div>
          <div class="app-card-info">
            <h4>AI Transformation Leader</h4>
            <p>5 practice questions</p>
          </div>
          <span class="app-progress">&rsaquo;</span>
        </div>
      </div>
    `,
  },
  social: {
    render: () => `
      <div class="app-screen-header">
        <div>
          <h2 class="app-screen-title">Copilot Social</h2>
          <p class="app-screen-subtitle">Live announcements from Microsoft's official Copilot channels.</p>
        </div>
      </div>
      <div class="phone-content-pad">
        <div class="social-pill-row">
          <span class="social-pill">X • Copilot on X</span>
          <span class="social-pill">in • Copilot on LinkedIn</span>
        </div>
        <div class="usecase-card">
          <div class="brd-row" style="border-top:none; padding-top:0; justify-content:space-between; margin-bottom:6px;">
            <strong>Microsoft 365 Developer Blog</strong>
            <span>3 d ago</span>
          </div>
          <p class="usecase-title" style="margin-bottom:4px;">Ignite 2026 recap: building AI agents that work with your team</p>
          <p style="margin:0; font-size:0.7rem; color:var(--fg-muted); line-height:1.4;">
            See how developers build AI agents that work as teammates inside Microsoft Teams conversations...
          </p>
        </div>
      </div>
    `,
  },
  ask: {
    render: () => `
      <div class="app-screen-header">
        <div>
          <h2 class="app-screen-title">Ask</h2>
          <p class="app-screen-subtitle">Any question about Copilot Studio, Cowork, Copilot Chat, Autopilot, Copilot Code, Power Automate or workflows.</p>
        </div>
      </div>
      <div class="phone-content-pad">
        <div class="ask-prompt-card">
          <div>When should I use a workflow instead of an agent?</div>
          <span>&nearr;</span>
        </div>
        <div class="ask-prompt-card">
          <div>What is the difference between Cowork and Copilot Chat?</div>
          <span>&nearr;</span>
        </div>
        <div class="ask-prompt-card">
          <div>How do I write a SKILL.md file?</div>
          <span>&nearr;</span>
        </div>
        <div class="ask-prompt-card">
          <div>Which certification should a Copilot Studio developer take first?</div>
          <span>&nearr;</span>
        </div>
      </div>
    `,
  },
};

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function triggerApkDownload() {
  const link = document.createElement("a");
  link.href = CONFIG.APK_URL;
  link.download = CONFIG.APK_FILENAME;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function submitEmailToWebhook(email) {
  if (!CONFIG.EMAIL_WEBHOOK_URL) return;
  try {
    await fetch(CONFIG.EMAIL_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        email,
        source: "pilot-of-copilot-landing",
        timestamp: new Date().toISOString(),
      }),
    });
  } catch (err) {
    console.warn("Webhook submission failed:", err);
  }
}

function initEmailGate() {
  const form = document.getElementById("apkGateForm");
  const emailInput = document.getElementById("emailInput");
  const emailError = document.getElementById("emailError");
  const unlockedBox = document.getElementById("gateUnlocked");
  const unlockedEmail = document.getElementById("unlockedEmail");
  const changeEmailBtn = document.getElementById("changeEmailBtn");
  const submitBtn = document.getElementById("submitBtn");

  function showUnlocked(email, shouldDownload) {
    unlockedEmail.textContent = email;
    form.hidden = true;
    unlockedBox.hidden = false;
    if (shouldDownload) {
      triggerApkDownload();
    }
  }

  function showForm() {
    unlockedBox.hidden = true;
    form.hidden = false;
    emailInput.focus();
  }

  const savedEmail = localStorage.getItem(CONFIG.STORAGE_KEY);
  if (savedEmail && isValidEmail(savedEmail)) {
    showUnlocked(savedEmail, false);
  }

  emailInput.addEventListener("input", () => {
    emailInput.classList.remove("is-invalid");
    emailError.textContent = "";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
      emailInput.classList.add("is-invalid");
      emailError.textContent = "Please enter a valid email address to unlock the APK.";
      emailInput.focus();
      return;
    }

    submitBtn.disabled = true;
    localStorage.setItem(CONFIG.STORAGE_KEY, email);
    await submitEmailToWebhook(email);
    submitBtn.disabled = false;

    showUnlocked(email, true);
  });

  changeEmailBtn.addEventListener("click", () => {
    localStorage.removeItem(CONFIG.STORAGE_KEY);
    emailInput.value = "";
    showForm();
  });
}

function initAppTabs() {
  const bodyEl = document.getElementById("appBody");
  const tabs = document.querySelectorAll(".nav-tab[data-tab]");

  function renderTab(tabKey) {
    const tab = APP_TABS[tabKey];
    if (!tab || !bodyEl) return;
    bodyEl.innerHTML = tab.render();
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderTab(btn.dataset.tab);
    });
  });

  renderTab("plan");
}

function initThemeToggle() {
  const btn = document.getElementById("themeToggleBtn");
  const label = document.getElementById("themeToggleLabel");
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem(CONFIG.THEME_KEY, theme);
    if (label) {
      label.textContent = theme === "dark" ? "Light" : "Dark";
    }
  }

  const savedTheme = localStorage.getItem(CONFIG.THEME_KEY) || "dark";
  applyTheme(savedTheme);

  if (btn) {
    btn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initEmailGate();
  initAppTabs();
});
