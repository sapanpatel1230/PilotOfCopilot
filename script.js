/**
 * Pilot of Copilot v1.1.0 — Email Gate & Real Screenshot Gallery
 */
const CONFIG = {
  APK_URL: "downloads/Copilot-Solution-Compass-47cc1f7.apk",
  APK_FILENAME: "Copilot-Solution-Compass-47cc1f7.apk",
  STORAGE_KEY: "pilot_of_copilot_unlocked_email",
  // Optional: Paste a Formspree, Google Apps Script, or webhook URL to collect emails remotely.
  EMAIL_WEBHOOK_URL: "",
};

const SHOTS = {
  "plan-dark": {
    src: "assets/screenshots/plan-dark.jpg",
    tag: "PLAN • DARK THEME",
    title: "File a flight plan for your idea",
    desc: "Describe your business problem in plain words or attach a BRD/SOW (PDF, Word, or text up to 6 MB) to generate a complete Microsoft Copilot architecture.",
  },
  "plan-light": {
    src: "assets/screenshots/plan-light.jpg",
    tag: "PLAN • LIGHT THEME",
    title: "Crisp Light Mode built in",
    desc: "Automatic Light and Dark themes adapt seamlessly to your Android system preference while keeping the signature Cobalt Blue flight header.",
  },
  "flight-plan-build": {
    src: "assets/screenshots/flight-plan-build.jpg",
    tag: "CLEARED FOR BUILD",
    title: "Tool-fit scoring & route recommendation",
    desc: "See the recommended Copilot route (such as Copilot Studio + Power Automate) with confidence scores and architectural rationale.",
  },
  "flight-plan-parts": {
    src: "assets/screenshots/flight-plan-parts.jpg",
    tag: "6-PART BUILD GUIDE",
    title: "Every deliverable ready to build",
    desc: "Developer guide, instructions & skill file, connectors & tools, UI library & database, Copilot Code prompt, and test/govern/ship checklist.",
  },
  "learn-dark": {
    src: "assets/screenshots/learn-dark.jpg",
    tag: "LEARN • THE SEVEN TOOLS",
    title: "Short lessons with Microsoft Learn links",
    desc: "Track your progress across Copilot Studio, Cowork, Copilot Chat, Autopilot, Power Automate, Copilot Code, and M365 Copilot.",
  },
  "certify-dark": {
    src: "assets/screenshots/certify-dark.jpg",
    tag: "CERTIFY • UNLIMITED +",
    title: "Pre-loaded tracks + add any certification",
    desc: "Study notes and practice quizzes for AB-620, AB-900, AB-730, AB-731, and more—tap + to add any unlisted Microsoft certification.",
  },
  "social-dark": {
    src: "assets/screenshots/social-dark.jpg",
    tag: "COPILOT SOCIAL",
    title: "Live announcements from official channels",
    desc: "Follow Copilot on X, Copilot on LinkedIn, and the Microsoft 365 Developer Blog in one noise-free feed.",
  },
  "ask-dark": {
    src: "assets/screenshots/ask-dark.jpg",
    tag: "ASK • BYOK CHAT",
    title: "Your Copilot questions, answered",
    desc: "Ask about workflows vs. agents, Cowork vs. Copilot Chat, SKILL.md authoring, or certification paths using your own LLM API key.",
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
    emailError.textContent = "";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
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

function initGallery() {
  const tabs = document.querySelectorAll(".g-tab[data-shot]");
  const img = document.getElementById("galleryImage");
  const tag = document.getElementById("galleryTag");
  const title = document.getElementById("galleryTitle");
  const desc = document.getElementById("galleryDesc");

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const shot = SHOTS[btn.dataset.shot];
      if (!shot) return;

      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");

      img.src = shot.src;
      img.alt = shot.title;
      tag.textContent = shot.tag;
      title.textContent = shot.title;
      desc.textContent = shot.desc;
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initEmailGate();
  initGallery();
});
