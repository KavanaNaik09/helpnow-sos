# HelpNow — Elderly Emergency SOS Progressive Web App

**HelpNow** is a zero-build, static Progressive Web App (PWA) designed specifically for elderly users. It works over HTTPS on any smartphone, caches its app shell for offline/poor-connection reliability, and stores all personal data strictly on the device (`localStorage`).

> **Important:** HelpNow supports but does not replace calling **112**.

---

## Key Features

- **Elderly-First Accessible Design**: Minimum `20px` base text, high-contrast color palette, large `>= 64px` touch targets, single primary action per screen, and full ARIA labels.
- **Giant One-Tap SOS Button & Safety Countdown**:
  - Configurable countdown (default `5s`) with an oversized **CANCEL** button to prevent accidental alerts.
  - Fetches live high-accuracy GPS coordinates (`navigator.geolocation.getCurrentPosition`) and builds a `https://maps.google.com/?q=LAT,LNG` link.
  - Gracefully handles denied or unavailable GPS permissions so the user can still send their alert immediately without location.
  - One-tap **Send WhatsApp** (`wa.me`) and **Send SMS** (`sms:`) buttons per contact, plus **Share via...** (Web Share API) and **Copy Message**.
- **Medical Info Card & Responder Full-Screen View**:
  - Stores full name, age, blood group, medical conditions, allergies, current medicines, doctor name & phone, and home address.
  - **Show to Responders (Full Screen)** displays critical health info and tap-to-call emergency/doctor contacts in extra-large text.
- **Emergency Contacts (Up to 5)**:
  - Add, edit, and delete up to 5 contacts with Indian mobile number validation (`+91` default).
- **Multilingual + Voice Feedback**:
  - Instant switching between **English**, **Kannada (ಕನ್ನಡ)**, and **Hindi (हिन्दी)**.
  - Spoken confirmations (`"SOS sent"`, `"Alert cancelled"`, etc.) via the Web Speech API (`speechSynthesis`).
- **3-Step First-Launch Setup Wizard & Test Mode**:
  - Guides new users through privacy & personal details, adding a contact, and trying a safe **Test SOS** without alerting anyone for real.
- **100% On-Device Privacy**:
  - Everything is saved in `localStorage`. Nothing leaves the device unless the user explicitly taps Send.

---

## Project Structure

```text
helpnow/
├── index.html
├── style.css
├── app.js
├── manifest.json
├── service-worker.js
├── README.md
└── icons/
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-maskable-512.png
    └── icon.svg
```

No build step, bundler, or backend server is required.

---

## Deployment Instructions (HTTPS Required for PWA & GPS)

Modern browsers require **HTTPS** for Service Workers (PWA installation) and Geolocation. Both Vercel and Netlify provide automatic HTTPS for free.

### Option 1: Deploy to Netlify (Drag & Drop or CLI)

**Drag & Drop (Fastest):**
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `helpnow/` folder into the browser.
3. Open the generated `https://*.netlify.app` URL on a phone.

**Netlify CLI:**
```bash
npm install -g netlify-cli
cd helpnow
netlify deploy --prod --dir=.
```

### Option 2: Deploy to Vercel

**Vercel CLI:**
```bash
npm install -g vercel
cd helpnow
vercel --prod
```
Accept the defaults (no build command, output directory `.`).

**GitHub + Vercel Dashboard:**
1. Push the `helpnow/` directory to a GitHub repository.
2. Import the repository in [vercel.com/new](https://vercel.com/new).
3. Leave **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** as `.`.
4. Click **Deploy**.

---

## Installing on a Phone (Add to Home Screen)

- **Android (Chrome)**: Open the deployed `https://` URL, tap the **Install** banner (or Chrome menu `⋮` → **Add to Home screen** / **Install app**).
- **iPhone / iPad (Safari)**: Open the deployed `https://` URL in Safari, tap the **Share** button, and choose **Add to Home Screen**.

---

## Local Testing

Service Workers and Geolocation work on `http://localhost`:

```bash
cd helpnow
npx serve .
```

Then open the shown `http://localhost:3000` URL in your browser.
