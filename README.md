# Solunteer

> Curated volunteer discovery prototype for Surakarta (Solo), helping local residents, Indonesian visitors, and international volunteers find verified community activities and connect directly with official organizers.

[Product Requirements](docs/PRD.md) · [Design Direction](docs/DESIGN.md) · [Opportunity Matrix](docs/OPPORTUNITIES.md) · [Asset Credits](docs/ASSETS-SOLO.md)

![Solunteer Landing Page Preview](docs/previews/landing-preview.png)

## Key Features

- **Surakarta-Focused Discovery:** Unified search by keyword, category, origin, gender preference, and live WIB registration status (`Pendaftaran dibuka`, `Pendaftaran tutup`, `Cek pendaftaran`, `Kegiatan lampau`).
- **Seamless Demo Flow:** Preserves search keywords, selected categories, or clicked activity cards across the one-click demo login (`#/login`) and lightweight profile step (`#/profile`).
- **Verified Organizer Handoff:** Clear activity detail cards with structured schedules, fees, duties, role-specific eligibility checks (e.g., UPZ UNS Front Office vs. Program & Pendayagunaan), and direct links to official organizer pages (Involuntir Surakarta & UPZ UNS).
- **Safe Demo Simulation Guard:** Clearly labeled `Data simulasi` entries support filter testing in the catalogue while preventing navigation to non-existent external listings.
- **Offline-Ready Rainbow UI & Motion:** Built with local Nunito typography, sticky frosted-glass navigation, GSAP ScrollTrigger parallax + ScrollSpy, smooth same-page section glides, View Transitions, and full `prefers-reduced-motion` support.

## Screen Showcase

| View | Preview | Highlights |
| --- | --- | --- |
| **Landing & Discovery** | ![Landing Preview](docs/previews/landing-preview.png) | Sticky glass header, Kori Kamandungan panorama, overlapping search bar, photo cards with live status & fees |
| **Activity Detail & Handoff** | ![Detail Preview](docs/previews/detail-preview.png) | Full-width activity banner, icon-led facts & duties, verified organizer badge, direct official link |

## Tech Stack

- **Frontend:** Vanilla HTML5, modern CSS3 (custom properties, Grid/Flexbox, `backdrop-filter`, View Transitions API), ES6+ JavaScript
- **Motion:** Local [GSAP 3.15.1 + ScrollTrigger](assets/vendor/gsap-3.15.1/)
- **Icons & Typography:** Local Nunito variable font (`assets/nunito-variable.ttf`), Lucide & Phosphor SVG icons
- **State & Storage:** Client-side hash routing with `localStorage` (`solunteer-demo-v1`) for demo session, profile, active filters, and favorites (zero backend required)

## Project Structure

```text
SOLUNTEER/
├── index.html                 # Application shell and local asset loading
├── styles.css                 # Rainbow theme tokens, layout, responsive & micro-interactions
├── core.js                    # Pure filter matching, WIB status calculation, role checks
├── opportunities.js           # Curated official and simulation volunteer dataset
├── icons.js                   # Inline Lucide SVG icon registry
├── app.js                     # Hash router, views, demo state, GSAP ScrollTrigger & glides
├── assets/                    # Optimized local photos, Nunito font, licenses, local GSAP
├── docs/                      # Product specs (PRD, DESIGN, OPPORTUNITIES, ASSETS, previews)
└── .github/                   # Pull request template for team collaboration
```

## Getting Started (For Teammates)

No build step or package installation is needed. Run any static HTTP server from the repository root:

```bash
git clone <repository-url>
cd solunteer
python -m http.server 4173 --bind 127.0.0.1
```

Then open **http://127.0.0.1:4173/** in your browser.

### Updating Volunteer Listings

To add or edit an activity, update the array in `opportunities.js`:

1. Place optimized activity images in `assets/`.
2. Add or edit an entry in `opportunities.js` (`id`, `title`, `type`, `organizer`, `image`, `date`, `time`, `fee`, `registrationEnd`, `deadline`, `quota`, `description`, `duties`, `requirements`, `source`).
3. Set `demo: true` for filter-only simulation cards that should not open a detail page.
4. Create a new branch (`git checkout -b feat/add-new-opportunity`), test locally at `1440px` and `390px`, and open a Pull Request.

## Credits & Attribution

- Developed as a **Kewirausahaan (KWU) / WIBAWA UNS** digital business prototype.
- Cultural photography & open assets are credited in [docs/ASSETS-SOLO.md](docs/ASSETS-SOLO.md) and in the application footer.
