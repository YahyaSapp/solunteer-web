# Solunteer — riwayat eksekusi dan verifikasi

Pekerjaan berikutnya tercatat di [handoff AGY](AGENTS.md). Bagian awal dokumen ini mendeskripsikan pemeriksaan versi fungsional yang lebih dulu dibuat.

**Goal** · Deliver a click-through desktop demo from discovery to the organizer’s verified page.

**Architecture** · A static HTML shell loads a stylesheet, opportunity data, testable journey rules, and the browser application. Browser storage holds the demo session, preferences, filters, and favorites.

**Stack** · HTML, CSS, ordinary JavaScript, and Python static serving. [Current design direction](DESIGN.md) · [Opportunity evidence](OPPORTUNITIES.md) · [Photo sources](ASSETS-SOLO.md)

## Execution order

- [x] Implement and test the filters, event status, and role eligibility in `core.js`. Provide source-backed and simulated catalogue entries in `opportunities.js`.
- [x] Connect landing, demo login, onboarding, discovery, favorites, and detail in `index.html`, `app.js`, and `styles.css`. Resume the original search or selected activity from entry through onboarding.
- [x] Check the Indonesian journey, desktop layouts at 1280 and 1440 px, favorites on refresh, empty-state recovery, UPZ role constraints, and the organizer link. Record results and local preview instructions.

## Review focus

Registration status follows WIB dates and stays distinct from profile eligibility. UPZ uses role-specific requirements and the Solo Raya requirement remains a manual check for people outside Surakarta. We Paint has one external event action. Simulated opportunities carry a label. Photos appear in the landing page sections on Solo. The activity data supports the presentation without storing passwords or submitting applications.

## Demo and verification

Open `http://127.0.0.1:4173/`. To restart the server, run `python -m http.server 4173 --bind 127.0.0.1` from the `SOLUNTEER` directory. The app loads images and font locally. The official event link needs internet during the presentation.

The walkthrough starts with **lukis**, demo sign-in, and preferences. The keyword carries to the catalogue. We Paint opens the official Involuntir page. Return to the catalogue, clear the filters, and open UPZ UNS to compare Front Office and Program requirements. Switch gender in Preferences, then return to UPZ. The two artificial catalogue entries are labeled as simulation data.

Revisi antarmuka diperiksa di Edge dengan Playwright. Pencarian dari beranda membawa kata kunci melewati login demo dan preferensi. Pintasan kategori, reset, syarat posisi UPZ, navigasi kembali, dan favorit setelah muat ulang berfungsi. Tautan We Paint membuka halaman Involuntir. Pemeriksaan juga mencakup navigasi keyboard, preferensi bahasa lama, tampilan desktop 1440 dan 1280 px, serta lebar 390 px. Lihat [audit dan catatan benchmark](BENCHMARK.md).


## Mockup Rainbow dan titik lanjut

Mockup terpisah tersedia di [landing-mockup.html](http://127.0.0.1:4173/landing-mockup.html). Pemeriksaan sebelumnya mengonfirmasi foto dan font dimuat, pencarian kata kunci serta kategori bekerja untuk tiga kartu contoh, header tetap menempel, dan awan bergerak dengan dua offset berbeda. Mode Reduce Motion menonaktifkan gerak. Layout diperiksa pada 1440 px dan 390 px. Lanjutkan dengan memindahkan visual ke alur fungsional dan memeriksa ulang perjalanan di halaman utama. [Desain terkini](DESIGN.md) · [Urutan pengembangan](AGENTS.md)
