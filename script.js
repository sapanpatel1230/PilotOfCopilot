/**
 * Pilot of Copilot v1.1.0 — Email Gate & Exact App Tab Preview
 */
const CONFIG = {
  APK_URL: "downloads/Copilot-Solution-Compass-47cc1f7.apk",
  APK_FILENAME: "Copilot-Solution-Compass-47cc1f7.apk",
  STORAGE_KEY: "pilot_of_copilot_unlocked_email",
  // Optional: Paste a Formspree, Google Apps Script, or webhook URL to collect emails remotely.
  EMAIL_WEBHOOK_URL: "",
};

const APP_TABS = {
  certify: {
    title: "Certify",
    subtitle: "Study notes and a practice quiz for each.",
    render: () => `
      <div class="app-list-card">
        <div class="cert-badge">
          <span class="cert-code">AB-620</span>
          <span class="cert-level">Associate</span>
        </div>
        <div class="app-card-info">
          <h4>AI Agent Builder Associate</h4>
          <p>6 practice questions</p>
        </div>
        <span class="app-chevron" aria-hidden="true">&rsaquo;</span>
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
        <span class="app-chevron" aria-hidden="true">&rsaquo;</span>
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
        <span class="app-chevron" aria-hidden="true">&rsaquo;</span>
      </div>
    `,
  },
  plan: {
    title: "Plan",
    subtitle: "Describe a business idea or upload a BRD/SOW.",
    render: () => `
      <div class="plan-prompt-box">
        <span class="plan-prompt-label">BUSINESS SCENARIO</span>
        Automate vendor invoice triage from Outlook and route manager approvals into SAP.
      </div>
      <div class="plan-tools-row">
        <span class="plan-tool-pill">Copilot Studio</span>
        <span class="plan-tool-pill">Power Automate</span>
        <span class="plan-tool-pill">AI Builder</span>
      </div>
      <div class="plan-steps-card">
        <span class="plan-prompt-label">FLIGHT PLAN</span>
        <ol>
          <li>Trigger flow on incoming Outlook invoice attachments.</li>
          <li>Extract PO &amp; line items with AI Builder document model.</li>
          <li>Send Teams Adaptive Card approval &amp; sync to SAP.</li>
        </ol>
      </div>
    `,
  },
  learn: {
    title: "Learn",
    subtitle: "Short lessons for each Copilot tool.",
    render: () => `
      <div class="app-list-card">
        <div class="app-icon-tile">CS</div>
        <div class="app-card-info">
          <h4>Copilot Studio</h4>
          <p>Build custom agents with instructions &amp; skills</p>
        </div>
        <span class="app-chevron" aria-hidden="true">&rsaquo;</span>
      </div>
      <div class="app-list-card">
        <div class="app-icon-tile">CW</div>
        <div class="app-card-info">
          <h4>Cowork</h4>
          <p>Hand off multistep enterprise workflows</p>
        </div>
        <span class="app-chevron" aria-hidden="true">&rsaquo;</span>
      </div>
      <div class="app-list-card">
        <div class="app-icon-tile">AP</div>
        <div class="app-card-info">
          <h4>Autopilot</h4>
          <p>A constant cloud identity and agent runner</p>
        </div>
        <span class="app-chevron" aria-hidden="true">&rsaquo;</span>
      </div>
    `,
  },
  social: {
    title: "Social",
    subtitle: "Announcements from Microsoft's official feeds.",
    render: () => `
      <div class="app-list-card">
        <div class="app-icon-tile">MS</div>
        <div class="app-card-info">
          <h4>Microsoft Blog • 2d ago</h4>
          <p>Building AI agents with your team in Copilot Studio</p>
        </div>
        <span class="app-chevron" aria-hidden="true">&rsaquo;</span>
      </div>
      <div class="app-list-card">
        <div class="app-icon-tile">IN</div>
        <div class="app-card-info">
          <h4>LinkedIn • Official</h4>
          <p>New connectors &amp; governance controls for M365</p>
        </div>
        <span class="app-chevron" aria-hidden="true">&rsaquo;</span>
      </div>
    `,
  },
  ask: {
    title: "Ask",
    subtitle: "Your Copilot questions, answered via BYOK.",
    render: () => `
      <div class="plan-prompt-box">
        <span class="plan-prompt-label">YOU</span>
        Should I use Copilot Studio or Power Automate for a custom Teams FAQ bot?
      </div>
      <div class="plan-steps-card">
        <span class="plan-prompt-label">PILOT OF COPILOT (BYOK)</span>
        <ol>
          <li>Use <strong>Copilot Studio</strong> for conversational Q&amp;A grounded in SharePoint docs.</li>
          <li>Add <strong>Power Automate</strong> only if you need multi-system write-backs.</li>
        </ol>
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
  const titleEl = document.getElementById("appScreenTitle");
  const subtitleEl = document.getElementById("appScreenSubtitle");
  const bodyEl = document.getElementById("appBody");
  const tabs = document.querySelectorAll(".nav-tab[data-tab]");

  function renderTab(tabKey) {
    const tab = APP_TABS[tabKey];
    if (!tab || !bodyEl) return;
    titleEl.textContent = tab.title;
    subtitleEl.textContent = tab.subtitle;
    bodyEl.innerHTML = tab.render();
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderTab(btn.dataset.tab);
    });
  });

  renderTab("certify");
}

document.addEventListener("DOMContentLoaded", () => {
  initEmailGate();
  initAppTabs();
});
