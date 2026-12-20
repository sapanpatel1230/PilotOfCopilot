# Pilot of Copilot — Landing & APK Download Site

Official landing page and email-gated Android APK download portal for **Pilot of Copilot** (`Copilot-Solution-Compass-47cc1f7.apk`), built by Sapan Patel.

- **LinkedIn Announcement:** https://lnkd.in/p/dFcrPb4T
- **APK:** `downloads/Copilot-Solution-Compass-47cc1f7.apk` (54.3 MB)

## Features

- **Email-Gated APK Download:** Visitors enter their email address to unlock and trigger the APK download (`localStorage` persistence + optional webhook integration).
- **Interactive Flight Planner Preview:** Clickable business scenarios (*Invoice Triage*, *HR Policy Agent*, *Dev Code Copilot*) showing recommended Microsoft Copilot tools and a 3-step build plan.
- **5 Core Modules Showcase:** Plan, Learn, Certify (8 Microsoft certifications), Social, and Ask.
- **BYOK Support:** Highlights OpenAI, Anthropic Claude, Google Gemini, xAI Grok, and OpenRouter compatibility.

## Collecting Emails (Optional Webhook Setup)

By default, submitted emails are validated client-side, stored in `localStorage`, and immediately unlock the APK download. To persist leads to a backend (Formspree, Google Sheets Apps Script, Supabase, or your own API):

1. Open `script.js`.
2. Set `CONFIG.EMAIL_WEBHOOK_URL` to your endpoint URL (e.g. `https://formspree.io/f/your-form-id`).

## Hosting on GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages** and select the `main` branch (`/ (root)`).
3. Your site will be live at `https://<username>.github.io/<repo-name>/`.
