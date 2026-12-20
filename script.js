/**
 * Pilot of Copilot — Email Gate & Interactive Flight Planner
 */
const CONFIG = {
  APK_URL: "downloads/Copilot-Solution-Compass-47cc1f7.apk",
  APK_FILENAME: "Copilot-Solution-Compass-47cc1f7.apk",
  STORAGE_KEY: "pilot_of_copilot_unlocked_email",
  // Optional: Paste a Formspree, Google Apps Script, or webhook URL to collect emails remotely.
  EMAIL_WEBHOOK_URL: "",
};

const SCENARIOS = {
  invoice: {
    prompt: "Automate vendor invoice extraction from Outlook and route approvals into SAP.",
    tools: ["Power Automate", "AI Builder", "Copilot Studio"],
    steps: [
      "Trigger flow on incoming Outlook invoice attachments.",
      "Extract PO & line items via AI Builder document model.",
      "Post Teams Adaptive Card for manager approval & sync SAP.",
    ],
  },
  hr: {
    prompt: "Build an internal HR policy Q&A assistant grounded in SharePoint handbooks.",
    tools: ["Copilot Studio", "M365 Graph", "Teams Channel"],
    steps: [
      "Connect SharePoint HR policy library as a knowledge source.",
      "Configure citations & RBAC permissions in Copilot Studio.",
      "Publish directly to Microsoft Teams with usage telemetry.",
    ],
  },
  dev: {
    prompt: "Accelerate PR reviews and boilerplate generation across our engineering repos.",
    tools: ["Copilot Code", "GitHub Actions", "Autopilot"],
    steps: [
      "Enable Copilot Code workspace instructions & repo context.",
      "Automate PR summary and security checks in CI pipeline.",
      "Track adoption & cycle-time lift across sprint teams.",
    ],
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
    // Non-blocking: still allow APK download if webhook is unreachable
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

function initScenarioPreview() {
  const output = document.getElementById("cockpitOutput");
  const chips = document.querySelectorAll(".chip[data-scenario]");

  function renderScenario(key) {
    const data = SCENARIOS[key];
    if (!data || !output) return;

    const toolsHtml = data.tools.map((t) => `<span class="tool-tag">${t}</span>`).join("");
    const stepsHtml = data.steps.map((s) => `<li>${s}</li>`).join("");

    output.innerHTML = `
      <p class="output-prompt">${data.prompt}</p>
      <div class="output-tools">${toolsHtml}</div>
      <ol class="output-steps">${stepsHtml}</ol>
    `;
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => {
        c.classList.remove("is-active");
        c.setAttribute("aria-selected", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");
      renderScenario(chip.dataset.scenario);
    });
  });

  renderScenario("invoice");
}

document.addEventListener("DOMContentLoaded", () => {
  initEmailGate();
  initScenarioPreview();
});
