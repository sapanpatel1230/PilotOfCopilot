/**
 * Pilot of Copilot v1.1.0 — Scroll-Driven Sticky Phone, Reveal Animations & Email Gate
 */
const CONFIG = {
  APK_URL: "downloads/Copilot-Solution-Compass-47cc1f7.apk",
  APK_FILENAME: "Copilot-Solution-Compass-47cc1f7.apk",
  STORAGE_KEY: "pilot_of_copilot_unlocked_email",
  // Optional: Paste a Formspree, Google Apps Script, or webhook URL to collect emails remotely.
  EMAIL_WEBHOOK_URL: "",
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
  const isGoogleScript = CONFIG.EMAIL_WEBHOOK_URL.includes("script.google.com");
  try {
    await fetch(CONFIG.EMAIL_WEBHOOK_URL, {
      method: "POST",
      mode: isGoogleScript ? "no-cors" : "cors",
      headers: isGoogleScript
        ? { "Content-Type": "text/plain;charset=utf-8" }
        : { "Content-Type": "application/json", Accept: "application/json" },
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

function swapImageSmooth(imgEl, newSrc, newAlt) {
  if (!imgEl || imgEl.getAttribute("src") === newSrc) return;
  imgEl.classList.add("is-switching");
  setTimeout(() => {
    imgEl.src = newSrc;
    if (newAlt) imgEl.alt = newAlt;
    imgEl.classList.remove("is-switching");
  }, 150);
}

function initHeroPhoneSwitch() {
  const heroImg = document.getElementById("heroPhoneImg");
  const chips = document.querySelectorAll(".theme-chip[data-hero-theme]");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      const isLight = chip.dataset.heroTheme === "light";
      swapImageSmooth(
        heroImg,
        isLight ? "assets/screenshots/plan-light.jpg" : "assets/screenshots/plan-dark.jpg",
        isLight ? "Pilot of Copilot Plan screen in Light Theme" : "Pilot of Copilot Plan screen in Dark Theme"
      );
    });
  });
}

function initScrollWalkthrough() {
  const steps = document.querySelectorAll(".story-step");
  const stickyImg = document.getElementById("stickyPhoneImg");
  const stickyLabel = document.getElementById("stickyScreenLabel");
  const quickBtns = document.querySelectorAll(".q-btn[data-target]");

  function activateStep(stepEl) {
    if (!stepEl) return;
    steps.forEach((s) => s.classList.remove("is-active"));
    stepEl.classList.add("is-active");

    const shot = stepEl.dataset.shot;
    const label = stepEl.dataset.label;
    const activeTab = stepEl.dataset.tab;

    if (shot) {
      swapImageSmooth(stickyImg, shot, label);
    }
    if (stickyLabel && label) {
      stickyLabel.textContent = label;
    }

    quickBtns.forEach((btn) => {
      const targetStep = document.getElementById(btn.dataset.target);
      const btnTab = targetStep ? targetStep.dataset.tab : "";
      btn.classList.toggle("is-active", btnTab === activeTab);
    });
  }

  // Scroll-triggered switching as user scrolls through chapters (desktop & mobile)
  const isMobile = window.matchMedia("(max-width: 900px)").matches;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activateStep(entry.target);
        }
      });
    },
    {
      rootMargin: isMobile ? "-55% 0px -25% 0px" : "-35% 0px -45% 0px",
      threshold: 0.05,
    }
  );

  steps.forEach((step) => {
    observer.observe(step);
    step.addEventListener("click", () => activateStep(step));
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
        activateStep(target);
      }
    });
  });
}

function initRevealAnimations() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  reveals.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initRevealAnimations();
  initEmailGate();
  initHeroPhoneSwitch();
  initScrollWalkthrough();
});
