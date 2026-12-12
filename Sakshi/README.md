# Technovation | The Networking Club · ABESEC

> **Official Technical Club of the Department of Computer Science & Engineering at ABES Engineering College, Ghaziabad.**  
> *"Per Scientiam Ad Astra · Through Knowledge to the Stars"*  
> *"Where connections spark innovation, and technology bridges every gap."*

---

## 🚀 Overview

This repository contains the official web platform for **Technovation**, engineered with a high-performance Cyberpunk/Terminal design language, authentic high-resolution logos, verified executive core board and active departmental member rosters, and signature flagship event arenas.

### ⚡ Tech Stack
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Background**: Custom 60fps Network Node & Packet Canvas simulation
- **Deployment**: [Vercel](https://vercel.com/) (configured via `vercel.json`)

---

## 📁 Repository Structure

```text
d:\technovation_ui\
├── public\
│   ├── assets\
│   │   ├── technovation-crest.png     # Official high-res emblem crest
│   │   ├── technovation-logo.png      # Official 1080x1080 club logo
│   │   ├── technovation-badge.png     # Official emblem badge
│   │   └── technovation-mark.png      # Minimal icon mark
│   └── favicon.png                    # Browser tab icon
├── src\
│   ├── components\
│   │   ├── AboutSection.jsx           # Club genesis, annals & 4 Sacred Pillars
│   │   ├── DepartmentsSection.jsx     # 6 Official wings deep-dive & grid overview
│   │   ├── EventsSection.jsx          # TypoBuzz, CyberQuest, Vertigo & Workshops
│   │   ├── FAQSection.jsx             # Interactive query accordions
│   │   ├── Hero.jsx                   # High-impact networking hero banner & metrics
│   │   ├── Navbar.jsx                 # Glassmorphic header with live SYS: ONLINE beacon
│   │   ├── NetworkBackground.jsx      # Interactive 60fps canvas particle network
│   │   └── TeamSection.jsx            # Core Board, Leads & 35+ Member Directory
│   ├── data\
│   │   └── clubData.js                # Verified club archives, departments, rosters & events
│   ├── App.jsx                        # Root application layout & recruitment modal
│   ├── index.css                      # Tailwind v4 import & custom scrollbars
│   └── main.jsx                       # React 19 entry point
├── .gitignore                         # Git exclusion rules (node_modules, dist, etc.)
├── index.html                         # HTML template with Google Fonts (Syne, Outfit, Space Mono)
├── package.json                       # Dependencies & scripts
├── vercel.json                        # Vercel SPA routing & build configuration
└── vite.config.js                     # Vite build configuration with Tailwind plugin
```

---

## 🏛️ Six Official Wings

1. **Technical Wing** (`#00f0ff`): Computer Networks, Cybersecurity, Cloud Infrastructure, Full-Stack Distributed Web.
2. **Events Directorate** (`#ff4d1c`): Tournament Brackets, Stage Flow, Logistics, Crowd Management.
3. **PR & Outreach** (`#00d084`): Corporate Partnerships, Campus Alliances, Sponsorships, Guest Keynotes.
4. **Graphics & Design** (`#f72585`): Cyberpunk Posters, Visual Identity, Motion Graphics, UI/UX.
5. **Content & Editorial** (`#ffb703`): Technical Documentation, Event Scripting, Club Publications, Social Copy.
6. **Production & Media** (`#7928ca`): 4K Event Cinematography, Multi-Camera OBS Livestreams, Audio Engineering.

---

## 🏆 Signature Flagship Arenas

- **TypoBuzz** (Editions 1.0 – 6.0+): Speed typing showdown with live projected leaderboards and sudden-death rounds.
- **CyberQuest**: Timed cybersecurity CTF, Wireshark packet capture analysis, steganography, and cipher decoding.
- **Vertigo**: Annual flagship mega-symposium, 24-hr Hack-for-Impact, and project exhibitions.

---

## 🛠️ Development & Build Commands

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```
Runs locally at `http://localhost:5173`.

### Production Build
```bash
npm run build
```
Generates optimized static assets in `/dist`.

### Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deploy to Vercel

### Option 1: Via GitHub (Recommended)
1. Initialize and push to your GitHub account:
   ```bash
   git remote add origin https://github.com/<your-username>/technovation-ui.git
   git branch -M main
   git push -u origin main
   ```
2. Navigate to [vercel.com/new](https://vercel.com/new).
3. Import the repository. Vercel automatically detects the Vite framework and `vercel.json` settings.
4. Click **Deploy**.

### Option 2: Via Vercel CLI
```bash
npx vercel
```

---

## 📬 Contact & Affiliation

- **Club**: Technovation, The Networking Club
- **Affiliation**: Department of Computer Science & Engineering, ABES Engineering College, Ghaziabad
- **Email**: `abes.technovation@gmail.com`
