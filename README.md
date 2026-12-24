# Phú Nguyễn (Paul) — Freelance & Remote Engineering Portfolio

Personal freelance and remote software engineering portfolio for **Nguyễn Minh Phú (Paul)**, built with **Next.js 15**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.

Designed with a **classical Japanese editorial aesthetic** (*Washi* paper, *Sumi-e* ink wash, *Shoji* & *Byōbu* partitions, *Tategaki* vertical chapter markers, and *Hanko* vermilion seals) accented by subtle Sino-classical lattice geometry — pairing calm architectural readability with rich, tactile micro-interactions.

> Looking for ML research and full-time Machine Learning Engineer work? Visit the companion single-page profile at **[nmphux.github.io/nmphux](https://nmphux.github.io/nmphux/)**.

---

## Highlights & Interactive Craft

- **Washi Paper & Sumi Ink Themes** — Seamless light/dark mode switch (`ThemeProvider` + inline head script for zero FOUC) adapting paper textures, ink contrast, and SVG ornaments.
- **Scroll & Lattice Layouts (Beyond Generic Cards)** — Open *Byōbu* folding-screen service panels, *Shoji* partition grids, ruled ink ledgers, and *Kakejiku* hanging-scroll plates framed with custom SVG ornaments (`SeigaihaWave`, `LatticeCorners`, `ScrollDivider`, `SumiMountains`, `BambooSprig`, `VerticalStamp`).
- **Disciplined Typography Hierarchy**
  - **Display & Literary Serif:** `Cormorant Garamond` (headlines & uppercase colophon watermark)
  - **Calligraphy Signature:** `Water Brush` (Vietnamese ink-brush artist signature in Hero)
  - **Classical CJK Serif:** `Shippori Mincho` (Kanji numerals `壱 弐 参 肆`, vertical stamps, Hanko seals)
  - **Body Copy:** `Be Vietnam Pro` (clean English & Vietnamese legibility)
  - **Technical Metadata:** `JetBrains Mono` (scopes, timestamps, stack tags, metrics)
  - **Terminal Easter Egg:** Local `VT323` pixel font scoped exclusively to the Resume `About` terminal prompt
- **Signature Micro-Interactions** *(respects `prefers-reduced-motion`)*
  - **3D Parallax Marumado Portrait & Hanko Colophon:** Pointer-tracked depth layers over rotating compass rings, paired with a layered `PAUL` / *Nguyễn Minh Phú* signature below the portrait that stamps vermilion ink ripples and cycles mottos (`富` → `匠` → `誠`) on click.
  - **Master–Detail Project Preview:** Hovering project ledger rows on the home page glides a vermilion edge indicator and cross-fades a sticky live *Kakejiku* plate preview with architecture metrics.
  - **Dual Project Views (`画廊 Plates` / `目録 Ledger`):** Instant layout toggle on `/projects` alongside spring-animated category filters and a full case-study modal.
  - **Interactive Workflow Stepper:** Clickable/hoverable 3-stage collaboration timeline on `/services` with an animated vermilion ink progress line and stage deliverable callouts.
  - **Classic Resume Signatures:** Live hover-to-type coursework on `Education` panels, interactive skill seals on `Skills & Stack`, and a `$ cat about_paul.md` terminal typing reveal on `About & Info`.
  - **Global Ink Feedback:** Scroll-linked vermilion brush progress bar, soft pointer ink-wash aura, click ink-drop ripples (`InkCursorFX`), and 5-panel Washi/Sumi stair route transitions.
- **Structured Inquiry Email Template** — Responsive 4-zone HTML email layout ([`mail.html`](./mail.html) & `/api/sendEmail`) matching the Washi & vermilion identity across desktop and mobile mail clients.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router, Turbopack dev, patched `^15.5.31`) |
| **UI & Styling** | [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/) (`Dialog`, `AlertDialog`, `Tabs`, `Select`, `Tooltip`) |
| **Motion** | [Framer Motion 12](https://www.framer.com/motion/), `react-simple-typewriter`, `tw-animate-css` |
| **Icons** | `lucide-react`, `react-icons` |
| **Contact & Mail** | `@emailjs/browser` (client form delivery) + `nodemailer` (`/api/sendEmail` server route) |

---

## Project Structure

```text
portfolio/
├── app/
│   ├── api/sendEmail/route.js   # Optional Nodemailer HTML + plain-text API endpoint
│   ├── contact/page.jsx         # Inquiry form (EmailJS), quick prompts & direct channels
│   ├── cover-letter/page.jsx    # Concise introduction & quick routing page
│   ├── fonts/                   # Bundled local fonts (including VT323 for terminal intro)
│   ├── projects/page.jsx        # Filterable case studies with Plates/Ledger toggle & modal
│   ├── resume/page.jsx          # Interactive tabbed CV (Experience, Skills, Education, About)
│   ├── services/page.jsx        # Shoji service catalog & interactive 3-step workflow
│   ├── globals.css              # Washi/Sumi design tokens, utility classes & keyframes
│   ├── layout.jsx               # Font variables, metadata & zero-flash theme initializer
│   └── page.jsx                 # Balanced Hero, Byōbu services & live-preview project index
├── components/
│   ├── ui/                      # Woodblock/Shoji-styled Radix primitives (Button, Dialog, Tabs...)
│   ├── EastAsianOrnaments.jsx   # Custom SVGs (Seigaiha, Kumiko corners, Ruyi, Sumi mountains, Bamboo)
│   ├── Header.jsx & Nav.jsx     # Sticky header, Hanko mark, sliding nav indicator & theme toggle
│   ├── InkCursorFX.jsx          # Scroll brush bar, pointer ink aura & click ink ripples
│   ├── MobileNav.jsx            # Slide-over mobile navigation drawer
│   ├── Name.jsx                 # Layered watermark signature & interactive Hanko seal stamp
│   ├── PageTransition.jsx       # 5-panel Washi/Sumi stair curtain route transition
│   ├── Photo.jsx                # 3D parallax Marumado portrait mount + signature colophon
│   ├── SealStamp.jsx            # Reusable square vermilion Hanko seal component
│   └── ThemeProvider.jsx        # Persistent Washi (light) / Sumi (dark) theme context
├── lib/
│   ├── data.js                  # Single source of truth for profile, services, projects & CV data
│   └── utils.js                 # Class merging helper (clsx + tailwind-merge)
├── public/assets/               # Portrait, project screenshots & ink-wash background textures
└── mail.html                    # Ready-to-paste HTML template for EmailJS dashboard
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```env
# EmailJS (used by the /contact form)
NEXT_PUBLIC_SERVICE_ID=your_emailjs_service_id
NEXT_PUBLIC_TEMPLATE_ID=your_emailjs_template_id
NEXT_PUBLIC_PUBLIC_KEY=your_emailjs_public_key

# Optional: Nodemailer (only needed if posting to /api/sendEmail)
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_CC=optional_cc_address@gmail.com
```

To style incoming EmailJS notifications, paste the contents of [`mail.html`](./mail.html) into your EmailJS template HTML editor (uses `{{title}}`, `{{name}}`, `{{email}}`, `{{phone}}`, `{{choice}}`, `{{time}}`, and `{{message}}`).

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Lint & build for production

```bash
npm run lint
npm run build
npm run start
```

---

## Updating Content

All portfolio copy, services, project case studies, metrics, skills, experience, education, and contact presets live in **[`lib/data.js`](./lib/data.js)** — allowing fast content updates without touching layout or animation components.

---

## License & Contact

Licensed under the **[Apache License 2.0](./LICENSE)**.

- **Author:** Nguyễn Minh Phú (Paul)
- **Email:** [phumintsnguyen@gmail.com](mailto:phumintsnguyen@gmail.com)
- **GitHub:** [github.com/pauletop](https://github.com/pauletop)
- **LinkedIn:** [linkedin.com/in/nmphu](https://www.linkedin.com/in/nmphu/)
- **MLE & Research Profile:** [nmphux.github.io/nmphux](https://nmphux.github.io/nmphux/)
