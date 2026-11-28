(() => {
  'use strict';

  const { matchesOpportunity, roleMatch, statusAt } = window.SolunteerCore;
  const opportunities = window.solunteerOpportunities;
  const app = document.querySelector('#app');
  const storageKey = 'solunteer-demo-v1';
  const blankFilters = { query: '', origin: '', gender: '', type: '', status: '' };
  const blankProfile = { origin: '', gender: '' };
  const defaults = { signedIn: false, profileDone: false, profile: blankProfile, filters: blankFilters, favorites: [], next: 'opportunities' };
  let state = { ...defaults };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === 'object') {
      state = { ...defaults, ...saved, profile: { ...blankProfile, ...saved.profile }, filters: { ...blankFilters, ...saved.filters }, favorites: Array.isArray(saved.favorites) ? saved.favorites : [] };
    }
  } catch { /* The demo remains usable when storage is unavailable. */ }

  const local = value => Array.isArray(value) ? value[0] : value;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const routes = ['opportunities', 'favorites'];
  let currentList = 'opportunities';
  let listScroll = 0;
  let activeRoute = '';
  let hasRendered = false;
  let restoreList = false;
  let heroMotion = null;
  let scrollTween = null;
  let simNotice = '';
  const isLandingRoute = route => route === '' || route === 'solo' || route === 'cara';
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const paths = window.solunteerIcons;
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
  const phosphorIcons = {
    search: '<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',
    arrowRight: '<path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/>'
  };
  const phosphor = name => `<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor">${phosphorIcons[name]}</svg>`;
  const verifiedBadge = () => `<span class="verified-badge" title="Penyelenggara terverifikasi" aria-label="Terverifikasi"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.25l2.36 1.48 2.77-.36 1.13 2.55 2.49 1.24-.36 2.77L21.87 12l-1.48 2.36.36 2.77-2.55 1.13-1.24 2.49-2.77-.36L12 21.87l-2.36-1.48-2.77.36-1.13-2.55-2.49-1.24.36-2.77L2.13 12l1.48-2.36-.36-2.77 2.55-1.13 1.24-2.49 2.77.36L12 2.25z"/><path fill="#fff" d="M10.4 15.6l-3.1-3.1 1.4-1.4 1.7 1.7 4.9-4.9 1.4 1.4-6.3 6.3z"/></svg></span>`;

  const statusLabel = key => ({
    open: 'Pendaftaran dibuka', closed: 'Pendaftaran tutup',
    past: 'Kegiatan lampau', check: 'Cek pendaftaran',
    scheduled: 'Segera dibuka'
  })[key];
  const groups = () => ({
    origin: { solo: 'Kota Surakarta', indonesia: 'Indonesia di luar Surakarta', abroad: 'Luar negeri' },
    gender: { woman: 'Wanita', man: 'Pria' },
    type: { arts: 'Seni & kreativitas', community: 'Sosial & komunitas', environment: 'Lingkungan', education: 'Pendidikan' },
    status: Object.fromEntries(['open', 'past', 'closed', 'check', 'scheduled'].map(key => [key, statusLabel(key)]))
  });

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Optional persistence. */ }
  }

  function go(route, replace = false) {
    const hash = `#/${route}`;
    if (location.hash === hash) return render();
    if (replace) {
      history.replaceState(null, '', hash);
      render();
    } else location.hash = hash;
  }

  function navigateTo(route, query) {
    if (query !== undefined) state.filters = { ...state.filters, query: query.trim() };
    state.next = route;
    if (routes.includes(route)) listScroll = 0;
    save();
    go(state.signedIn ? (state.profileDone ? route : 'profile') : 'login');
  }

  const brand = () => `<a class="brand" href="#/" aria-label="Solunteer Beranda"><span class="brand-mark" aria-hidden="true"><span class="brand-initial">S</span></span>Solunteer</a>`;
  const btn = (label, command, klass = 'primary', attrs = '') => `<button class="button ${klass}" ${command ? `data-action="${command}"` : ''} ${attrs}>${label}</button>`;
  const actionLink = (label, href, klass = 'quiet') => `<a class="button ${klass}" href="${href}" target="_blank" rel="noopener noreferrer">${label} ${icon('external')}</a>`;

  function header(route) {
    const opportunitiesActive = route === '' || route === 'opportunities' || route.startsWith('event/');
    return `<header class="site-header"><div class="wrap header-inner">
      ${brand()}
      <nav aria-label="Navigasi utama" class="main-nav">
        <a href="#/opportunities" ${opportunitiesActive ? 'aria-current="page"' : ''}>Volunteer</a>
        <a href="#/solo" ${route === 'solo' ? 'aria-current="page"' : ''}>Kenali Solo</a>
        <a href="#/cara" ${route === 'cara' ? 'aria-current="page"' : ''}>Cara ikut</a>
      </nav>
      <div class="header-actions">
        ${state.signedIn ? `<a class="icon-button header-heart" href="#/favorites" aria-label="Favorit" ${route === 'favorites' ? 'aria-current="page"' : ''}>${icon('heart')}</a>` : ''}
        ${state.signedIn ? `<a class="header-login" href="#/profile" ${route === 'profile' ? 'aria-current="page"' : ''}>Profil</a>` : `<a class="header-login" href="#/login">Login</a>`}
      </div>
    </div></header>`;
  }

  function footer() {
    return `<footer class="site-footer"><div class="wrap footer-inner">
      <div class="footer-brand">${brand()}<p>Ruang kolaborasi aksi volunteer di Kota Surakarta.</p></div>
      <details class="credits"><summary>Kredit foto dan aset</summary><ul>
        <li><a href="https://commons.wikimedia.org/wiki/File:Keraton_surakarta.jpg">Munaqo · Panorama Keraton</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></li>
        <li><a href="https://purepng.com/photo/1/nature-white-cloud">PureNetwork · Awan transparan</a></li>
        <li><a href="https://commons.wikimedia.org/wiki/File:Kampung_Batik_Kauman.jpg">Kampung Batik Kauman</a> · Sekar Jarwo Soekarno · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></li>
        <li><a href="https://commons.wikimedia.org/wiki/File:Batiksolo_02.jpg">Batik Solo · Thomas Bergholz</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/de/">CC BY-SA 3.0 DE</a></li>
        <li><a href="https://www.pexels.com/photo/community-tree-planting-in-indonesia-for-reforestation-41026454/">Andry Sasongko · Penanaman pohon</a> · <a href="https://www.pexels.com/license/">Pexels</a></li>
      </ul><p>Ukuran dan format foto disesuaikan untuk web.</p></details>
    </div></footer>`;
  }

  function favorite(item) {
    const on = state.favorites.includes(item.id);
    return `<button class="icon-button favorite ${on ? 'is-favorite' : ''}" type="button" data-action="favorite" data-id="${item.id}" aria-pressed="${on}" aria-label="${esc(on ? 'Hapus dari favorit' : 'Simpan ke favorit')}">${icon('heart')}</button>`;
  }

  function badge(item) {
    if (item.demo) return `<span class="badge badge-demo">Data simulasi</span>`;
    const key = statusAt(item);
    return `<span class="badge badge-${key}">${statusLabel(key)}</span>`;
  }

  function card(item, interactive) {
    const typeLabels = groups().type;
    const isDemo = Boolean(item.demo);
    const feeText = local(item.fee) || 'Gratis';
    const isFree = feeText.toLowerCase() === 'gratis';
    const imgPos = item.imagePosition ? ` style="object-position:${item.imagePosition}"` : '';
    const detailAttr = isDemo
      ? `type="button" data-action="demo-blocked" data-title="${esc(item.title)}"`
      : `href="#/event/${item.id}" data-open="${item.id}"`;

    return `<article class="opportunity-card ${isDemo ? 'is-demo-card' : ''}" data-event="${item.id}">
      <div class="card-media">
        ${isDemo
          ? `<button class="cover" ${detailAttr} aria-label="${esc(item.title)} (data simulasi)"><img src="${esc(item.image)}" alt="" width="${item.imageWidth || 1024}" height="${item.imageHeight || 683}"${imgPos}></button>`
          : `<a class="cover" ${detailAttr} aria-label="Buka detail ${esc(item.title)}"><img src="${esc(item.image)}" alt="" width="${item.imageWidth || 1024}" height="${item.imageHeight || 683}"${imgPos}></a>`}
        <div class="card-media-overlay">
          ${badge(item)}
          ${interactive && !isDemo ? favorite(item) : ''}
        </div>
      </div>
      <div class="card-content">
        <div class="card-meta">
          <span class="category ${item.type}">${esc(typeLabels[item.type] || item.type)}</span>
          <span class="card-org">${esc(item.organizer)}</span>
        </div>
        <h3>${isDemo
          ? `<button class="card-title-btn" ${detailAttr}>${esc(item.title)}</button>`
          : `<a ${detailAttr}>${esc(item.title)}</a>`}</h3>
        <div class="card-facts">
          <p class="card-data">${icon('pin')} ${esc(item.location)}</p>
          <p class="card-data">${icon('calendar')} ${esc(local(item.date))}</p>
        </div>
        <div class="card-last">
          ${isDemo
            ? `<button class="text-link muted-link" ${detailAttr}>${icon('lock')} Hanya simulasi</button>`
            : `<a class="text-link" ${detailAttr} aria-label="Lihat detail ${esc(item.title)}">Lihat detail ${phosphor('arrowRight')}</a>`}
          <span class="card-fee ${isFree ? 'is-free' : ''}">${esc(feeText)}</span>
        </div>
      </div>
    </article>`;
  }

  function searchBox() {
    return `<form class="search-box" data-form="catalogue" role="search">
      <div class="search-field">${icon('search')}<label class="sr-only" for="catalogue-search">Cari kegiatan volunteer</label>
        <input id="catalogue-search" name="query" type="search" value="${esc(state.filters.query)}" placeholder="Contoh: lukis, pendidikan">
      </div>${btn('Cari volunteer', '', 'primary', 'type="submit"')}
    </form>`;
  }

  function landing() {
    const steps = [
      ['login', 'Login', 'Akses seluruh aksi volunteer di Surakarta cukup dalam satu klik.'],
      ['user', 'Lengkapi profil', 'Kenalkan dirimu secara singkat agar pengalaman eksplorasimu terasa lebih personal.'],
      ['checklist', 'Pilih kegiatan', 'Jelajahi jadwal, peran, dan dampak nyata yang ingin kamu wujudkan bersama komunitas.'],
      ['external', 'Daftar ke penyelenggara', 'Lanjutkan pendaftaran langsung melalui kanal resmi penyelenggara terverifikasi.']
    ];
    const typeLabels = groups().type;
    const featured = ['we-paint', 'upz-uns', 'clayful']
      .map(id => opportunities.find(item => item.id === id))
      .filter(Boolean);
    return `<main id="main" class="landing-main">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-clouds" aria-hidden="true">
          <img class="hero-cloud hero-cloud--left" src="assets/mockup-awan.webp" alt="" width="720" height="357">
          <img class="hero-cloud hero-cloud--right" src="assets/mockup-awan.webp" alt="" width="720" height="357">
        </div>
        <div class="wrap">
          <h1 id="hero-title">Yuk, make an impact di Surakarta!</h1>
          <p>Mulai langkah kecil yang bermakna. Temukan aksi volunteer terverifikasi dan daftar langsung ke penyelenggara.</p>
          <figure class="panorama">
            <img src="assets/keraton-kamandungan-panorama.webp" width="1800" height="852" alt="Panorama fasad biru Kori Kamandungan di Keraton Surakarta" fetchpriority="high">
            <figcaption>Kori Kamandungan, Keraton Surakarta</figcaption>
          </figure>
        </div>
      </section>

      <form class="landing-search" data-form="hero" role="search">
        <label class="control">
          <span class="control-icon" aria-hidden="true">${phosphor('search')}</span>
          <span>Kata kunci<input id="hero-search" type="search" name="query" placeholder="Misalnya melukis vas, sosial"></span>
        </label>
        <label class="control"><span>Kategori
          <select name="category">
            <option value="">Semua kategori</option>
            ${Object.entries(typeLabels).map(([key, label]) => `<option value="${key}">${esc(label)}</option>`).join('')}
          </select>
        </span></label>
        <button type="submit">Cari volunteer <span aria-hidden="true">${phosphor('arrowRight')}</span></button>
      </form>

      <section id="rekomendasi" class="wrap recommendations" aria-labelledby="recommendation-title">
        <div class="section-heading">
          <h2 id="recommendation-title" tabindex="-1">Aksi Volunteer di Solo</h2>
          <a class="text-link" href="#/opportunities">Lihat semua aksi ${phosphor('arrowRight')}</a>
        </div>
        <div class="card-grid">${featured.map(item => card(item, false)).join('')}</div>
      </section>

      <section id="cara" class="steps-section"><div class="wrap section-space">
        <h2>Cara ikut volunteer</h2>
        <ol class="steps">${steps.map(([symbol, name, description]) => `<li><span class="step-icon">${icon(symbol)}</span><h3>${name}</h3><p>${description}</p></li>`).join('')}</ol>
      </div></section>

      <section id="solo" class="wrap section-space">
        <div class="solo-card">
          <div class="solo-batik-glow" aria-hidden="true"></div>
          <figure class="solo-media">
            <div class="solo-collage">
              <img class="solo-kauman" decoding="async" src="assets/kampung-batik-kauman.webp" width="900" height="1200" alt="Papan kayu di Kampung Batik Kauman">
              <img class="solo-batik" decoding="async" src="assets/batik-solo-thomas-bergholz.webp" width="480" height="629" alt="Detail kain batik tradisional dari Solo">
            </div>
            <figcaption>Kampung Batik Kauman &amp; motif batik tradisional Solo</figcaption>
          </figure>
          <div class="about-copy">
            <span class="solo-eyebrow">Sejak 1745 · Kota Budaya &amp; Kolaborasi</span>
            <h2>Kenali Solo</h2>
            <p>Sejak pusat Keraton Mataram berpindah ke Desa Sala pada 1745, Surakarta tumbuh sebagai kota budaya yang hangat dan penuh semangat gotong royong. Dari sentra batik Kauman hingga ruang komunitas modern, selalu ada ruang untuk berkontribusi.</p>
            <a class="button quiet" href="https://www.indonesia.travel/id/id/travel-ideas/heritage/tempat-bersejarah-di-solo" target="_blank" rel="noopener noreferrer">Kenali cerita Solo ${icon('external')}</a>
          </div>
        </div>
      </section>

      <section class="organizations"><div class="wrap section-space">
        <h2>Penyelenggara terverifikasi</h2>
        <div class="org-grid">
          ${organization('Involuntir Surakarta', 'https://involuntir.com/@involuntirsurakarta', 'Menghadirkan aksi seni, edukasi, dan sosial yang berdampak bersama anak-anak dan komunitas.')}
          ${organization('UPZ UNS', 'https://upz.uns.ac.id/', 'Menggerakkan program pemberdayaan masyarakat dan kepedulian sosial dari lingkungan kampus.')}
        </div>
      </div></section>
    </main>`;
  }

  function organization(name, url, description) {
    return `<a class="org-card" href="${url}" target="_blank" rel="noopener noreferrer">
      <span class="category-icon">${icon('building')}</span>
      <div>
        <h3 class="org-name">${name} ${verifiedBadge()}</h3>
        <p>${description}</p>
      </div>
      ${icon('external')}
    </a>`;
  }

  function login() {
    return `<main id="main" class="account-page"><div class="account-card"><a class="back-link" href="#/">${icon('back')} Kembali ke beranda</a>
      <h1>Mulai langkah berdampakmu</h1>
      <p>Login dengan satu klik untuk menjelajahi aksi volunteer di Surakarta dan menyimpan kegiatan pilihanmu.</p>
      ${btn(`Login dan lanjutkan ${icon('arrow')}`, 'login', 'primary wide', 'type="button"')}
    </div></main>`;
  }

  function optionGroup(key, entries, selected) {
    return `<div class="option-group">${Object.entries(entries).map(([value, label]) => `<label class="option"><input type="radio" name="${key}" value="${value}" ${value === selected ? 'checked' : ''}><span>${label}</span></label>`).join('')}</div>`;
  }

  function profile() {
    const options = groups();
    return `<main id="main" class="account-page"><div class="account-card preference-card">
      ${state.profileDone ? `<a class="back-link" href="#/opportunities">${icon('back')} Kembali ke katalog</a>` : ''}
      <h1>${state.profileDone ? 'Profil' : 'Lengkapi profil'}</h1>
      <p>Ceritakan sedikit tentang dirimu agar pengalamanmu di Solunteer makin pas. Kamu bisa mengubahnya kapan saja.</p>
      <form data-form="profile">
        <fieldset><legend>Domisili</legend>${optionGroup('origin', options.origin, state.profile.origin)}</fieldset>
        <fieldset><legend>Jenis kelamin (opsional)</legend>${optionGroup('gender', options.gender, state.profile.gender)}</fieldset>
        <div class="form-end">${state.profileDone ? btn('Akhiri sesi demo', 'logout', 'quiet', 'type="button"') : btn('Lewati dulu', 'skip', 'quiet', 'type="button"')}${btn(`Simpan dan lanjutkan ${icon('arrow')}`, '', 'primary', 'type="submit"')}</div>
      </form></div></main>`;
  }

  function selectFilter(key, label, options) {
    return `<label class="filter"><span>${label}</span><select name="${key}" data-filter="${key}"><option value="">Semua</option>${Object.entries(options).map(([value, text]) => `<option value="${value}" ${state.filters[key] === value ? 'selected' : ''}>${text}</option>`).join('')}</select></label>`;
  }

  function catalogue(isFavorites) {
    const options = groups();
    return `<main id="main" class="catalogue">
      <section class="catalogue-banner"><div class="wrap"><h1>${isFavorites ? 'Favoritmu' : 'Jelajahi aksi volunteer'}</h1><p>${isFavorites ? 'Aksi pilihan yang kamu simpan untuk dicek kembali.' : 'Temukan aksi sosial, seni, dan komunitas di Surakarta yang sejalan dengan waktu dan semangatmu.'}</p>${isFavorites ? '' : searchBox()}</div></section>
      <section class="wrap catalogue-content" aria-label="Daftar kegiatan volunteer">
        ${isFavorites ? `<a class="back-link" href="#/opportunities">${icon('back')} Semua volunteer</a>` : `<div class="filters">${selectFilter('origin', 'Domisili', options.origin)}${selectFilter('gender', 'Jenis kelamin', options.gender)}${selectFilter('type', 'Kategori', options.type)}${selectFilter('status', 'Status', options.status)}${btn('Reset filter', 'reset', 'quiet', 'type="button"')}</div>`}
        ${simNotice ? `<div class="sim-notice" role="status"><span>${icon('lock')} ${esc(simNotice)}</span><button type="button" class="icon-button sim-close" data-action="close-sim-notice" aria-label="Tutup pemberitahuan">${icon('close')}</button></div>` : ''}
        <div id="results">${resultList(isFavorites)}</div>
      </section>
    </main>`;
  }

  function resultList(isFavorites) {
    const filtered = isFavorites
      ? opportunities.filter(item => state.favorites.includes(item.id))
      : opportunities.filter(item => matchesOpportunity(item, state.filters));
    const options = groups();
    const chips = isFavorites ? [] : Object.entries(state.filters).filter(([, value]) => value)
      .map(([key, value]) => `<button type="button" class="chip" data-action="remove-filter" data-filter="${key}" aria-label="Hapus filter ${esc(options[key]?.[value] || value)}">${esc(options[key]?.[value] || value)} ${icon('close')}</button>`);
    return `<div class="results-head"><p role="status">${filtered.length} kegiatan</p>${chips.join('')}</div>
      ${filtered.length ? `<div class="card-grid">${filtered.map(item => card(item, true)).join('')}</div>` : `<div class="empty"><h2>${isFavorites ? 'Belum ada favorit' : 'Belum ada hasil yang cocok'}</h2>
      <p>${isFavorites ? 'Simpan kegiatan dari katalog dengan tombol hati.' : 'Coba kata kunci lain atau hapus filter.'}</p>${isFavorites ? `<a class="button primary" href="#/opportunities">Jelajahi volunteer</a>` : btn('Reset filter', 'reset', 'primary')}</div>`}`;
  }

  function fact(iconName, label, value, note = '') {
    return `<div class="fact"><span class="fact-icon">${icon(iconName)}</span><div><dt>${label}</dt><dd>${esc(local(value) || 'Belum dipublikasikan')}${note ? `<small>${esc(local(note))}</small>` : ''}</dd></div></div>`;
  }

  function organizerCtaLabel(item) {
    if (item.organizerKey === 'involuntir') return 'Lihat halaman Involuntir';
    if (item.organizerKey === 'upz') return 'Lihat halaman UPZ UNS';
    return `Lihat halaman ${item.organizer}`;
  }

  function detail(item) {
    const key = statusAt(item);
    const roles = item.roles || [];
    const list = values => `<ul class="task-list">${values.map(value => `<li>${esc(local(value))}</li>`).join('')}</ul>`;
    const back = currentList === 'favorites' ? 'Kembali ke favorit' : 'Kembali ke daftar volunteer';
    const imgPos = item.imagePosition ? ` style="object-position:${item.imagePosition}"` : '';
    return `<main id="main" class="wrap detail-page">
      <a class="back-link" data-action="return-list" href="#/${currentList}">${icon('back')} ${back}</a>
      <div class="detail-layout">
        <div class="detail-main-card">
          ${item.image ? `<figure class="detail-cover"><img src="${esc(item.image)}" alt="${esc(item.title)}" width="${item.imageWidth || 1024}" height="${item.imageHeight || 683}"${imgPos}></figure>` : ''}
          <div class="detail-body">
            <div class="detail-title">
              <div>
                <p class="detail-organizer">${esc(item.organizer)} ${verifiedBadge()}</p>
                <h1>${esc(item.title)}${item.subtitle ? ` <span class="detail-subtitle">${esc(item.subtitle)}</span>` : ''}</h1>
              </div>
              ${favorite(item)}
            </div>
            <article class="detail-article">
              <section><h2><span class="heading-icon">${icon('info')}</span> Tentang kegiatan</h2><p>${esc(local(item.description))}</p></section>
              <section><h2><span class="heading-icon">${icon('checklist')}</span> Tugas relawan</h2>${list(item.duties)}</section>
              <section><h2><span class="heading-icon">${icon('shield')}</span> Syarat peserta</h2>${list(item.requirements)}
              ${roles.length ? `<div class="role-grid">${roles.map(role => {
                const match = roleMatch(role, state.profile.gender);
                return `<div class="role-card"><h3>${esc(role.name)}</h3><p>${role.quota} formasi · ${esc(local(role.note))}</p><span class="badge ${match === 'excluded' ? 'badge-closed' : 'badge-check'}">${match === 'excluded' ? 'Syarat jenis kelamin tidak terpenuhi' : 'Perlu cek persyaratan'}</span></div>`;
              }).join('')}</div><p class="detail-note">${state.profile.origin === 'indonesia' ? 'Cek apakah domisili selama penugasan termasuk Solo Raya. ' : ''}Penyelenggara menilai kelayakan akhir.</p>` : ''}</section>
              ${item.guide ? `<section class="guide"><h2><span class="heading-icon">${icon('book')}</span> Panduan kegiatan</h2>${actionLink('Buka panduan', item.guide)}</section>` : ''}
            </article>
          </div>
        </div>
        <aside class="detail-summary" aria-label="Ringkasan kegiatan">
          <div class="summary-title"><h2>Ringkasan kegiatan</h2>${badge(item)}</div>
          <dl>
            ${fact('calendar', 'Pelaksanaan', item.date)}
            ${fact('clock', 'Waktu', item.time)}
            ${fact('pin', 'Lokasi kegiatan', item.location, item.venue)}
            ${fact('tag', 'Biaya', item.fee)}
            ${fact('calendar', 'Batas pendaftaran', item.deadline)}
            ${fact('users', 'Kuota', item.quota)}
          </dl>
          ${item.source ? `<p class="detail-note">${key === 'past' ? 'Kegiatan ini sudah berakhir. Halaman penyelenggara tersedia sebagai referensi.' : 'Cek status dan pendaftaran terbaru langsung dari penyelenggara.'}</p>${actionLink(organizerCtaLabel(item), item.source, 'primary wide')}` : ''}
        </aside>
      </div>
    </main>`;
  }

  function clearHeroMotion() {
    if (heroMotion) {
      heroMotion.revert();
      heroMotion = null;
    }
  }

  function stopScrollTween() {
    if (scrollTween) {
      scrollTween.kill();
      scrollTween = null;
    }
  }

  function updateNavActive(route) {
    const navLinks = app.querySelectorAll('.main-nav a');
    if (!navLinks.length) return;
    const targetHref = route === 'solo' ? '#/solo' : route === 'cara' ? '#/cara' : '#/opportunities';
    for (const link of navLinks) {
      if (link.getAttribute('href') === targetHref) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  function smoothScrollTo(sectionId) {
    stopScrollTween();
    const headerH = (app.querySelector('.site-header')?.offsetHeight || 68) + 14;
    let y = 0;
    if (sectionId) {
      const el = document.getElementById(sectionId);
      if (!el) return;
      y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerH);
    }
    if (prefersReducedMotion() || !window.gsap) {
      window.scrollTo({ top: y, behavior: 'auto' });
      return;
    }
    const proxy = { y: window.scrollY };
    const dist = Math.abs(y - proxy.y);
    scrollTween = window.gsap.to(proxy, {
      y,
      duration: Math.min(0.72, Math.max(0.32, dist / 1400)),
      ease: 'power3.inOut',
      onUpdate: () => window.scrollTo(0, proxy.y),
      onComplete: () => { scrollTween = null; }
    });
  }

  function animatePageEnter(route) {
    if (prefersReducedMotion() || !window.gsap) return;
    const { gsap } = window;
    if (routes.includes(route)) {
      const banner = app.querySelector('.catalogue-banner .wrap');
      const cards = app.querySelectorAll('#results .opportunity-card');
      if (banner) gsap.from(banner, { y: 12, opacity: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity' });
      if (cards.length) gsap.from(cards, { y: 18, opacity: 0, duration: 0.38, stagger: 0.055, ease: 'power2.out', clearProps: 'transform,opacity' });
    } else if (route.startsWith('event/')) {
      const panels = app.querySelectorAll('.detail-main-card, .detail-summary');
      if (panels.length) gsap.from(panels, { y: 16, opacity: 0, duration: 0.38, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity' });
    } else if (route === 'login' || route === 'profile') {
      const cardEl = app.querySelector('.account-card');
      if (cardEl) gsap.from(cardEl, { y: 14, opacity: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity' });
    }
  }

  function initHeroMotion() {
    clearHeroMotion();
    const { gsap, ScrollTrigger } = window;
    const heroEl = app.querySelector('.hero');
    if (!gsap || !ScrollTrigger || !heroEl) return;
    gsap.registerPlugin(ScrollTrigger);
    heroMotion = gsap.matchMedia();

    // ScrollSpy works regardless of reduced-motion preference
    heroMotion.add('all', () => {
      const spy = key => { if (!scrollTween) updateNavActive(key); };
      const caraEl = document.getElementById('cara');
      const soloEl = document.getElementById('solo');
      if (caraEl) {
        ScrollTrigger.create({
          trigger: caraEl,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => spy('cara'),
          onEnterBack: () => spy('cara'),
          onLeaveBack: () => spy('')
        });
      }
      if (soloEl) {
        ScrollTrigger.create({
          trigger: soloEl,
          start: 'top 50%',
          end: 'bottom 35%',
          onEnter: () => spy('solo'),
          onEnterBack: () => spy('solo'),
          onLeaveBack: () => spy('cara')
        });
      }
    });

    heroMotion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: heroEl,
          start: 0,
          end: 240,
          scrub: 0.4
        }
      })
        .to('.hero-cloud--left', { x: 24, y: 76 }, 0)
        .to('.hero-cloud--right', { x: -12, y: 40 }, 0);

      const stepItems = app.querySelectorAll('.steps li');
      if (stepItems.length) {
        gsap.from(stepItems, {
          y: 20,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#cara', start: 'top 84%', once: true }
        });
      }

      const soloEl = app.querySelector('.solo-card');
      if (soloEl) {
        gsap.from(soloEl, {
          y: 22,
          opacity: 0,
          duration: 0.52,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: soloEl, start: 'top 85%', once: true }
        });
        gsap.to('.solo-batik', {
          y: -18,
          rotation: 2.5,
          ease: 'none',
          scrollTrigger: {
            trigger: soloEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5
          }
        });
      }

      const orgCards = app.querySelectorAll('.org-card');
      if (orgCards.length) {
        gsap.from(orgCards, {
          y: 16,
          opacity: 0,
          duration: 0.42,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.organizations', start: 'top 88%', once: true }
        });
      }
    });
    ScrollTrigger.refresh();
  }

  function render({ keepScroll = false } = {}) {
    let route = location.hash.slice(2);
    if (!routes.includes(route) && !['login', 'profile', 'solo', 'cara'].includes(route) && !route.startsWith('event/')) route = '';
    if (!state.signedIn && (routes.includes(route) || route.startsWith('event/'))) {
      state.next = route;
      save();
      return go('login', true);
    }
    if (!state.signedIn && route === 'profile') return go('login', true);
    if (state.signedIn && !state.profileDone && (routes.includes(route) || route.startsWith('event/'))) {
      state.next = route;
      save();
      return go('profile', true);
    }
    if (state.signedIn && route === 'login') return go(state.profileDone ? 'opportunities' : 'profile', true);

    // Stay on landing DOM when gliding between Beranda, Kenali Solo, and Cara ikut
    if (!keepScroll && isLandingRoute(activeRoute) && isLandingRoute(route) && app.querySelector('.landing-main')) {
      activeRoute = route;
      updateNavActive(route);
      smoothScrollTo(route === '' ? '' : route);
      return;
    }

    let main;
    let isLanding = false;
    if (route === 'login') main = login();
    else if (route === 'profile') main = profile();
    else if (routes.includes(route)) {
      currentList = route;
      main = catalogue(route === 'favorites');
    } else if (route.startsWith('event/')) {
      const item = opportunities.find(entry => entry.id === route.slice(6));
      if (!item) return go('opportunities', true);
      if (item.demo) {
        simNotice = `"${item.title}" hanya data simulasi untuk demo filter dan tidak dapat diakses.`;
        return go('opportunities', true);
      }
      main = detail(item);
    } else {
      isLanding = true;
      main = landing();
    }

    stopScrollTween();
    clearHeroMotion();
    const previous = activeRoute;
    const isRouteSwap = hasRendered && previous !== route && !keepScroll;
    hasRendered = true;
    activeRoute = route;
    document.documentElement.lang = 'id';
    document.title = `Solunteer · Jadi relawan di Solo`;

    const commit = () => {
      app.innerHTML = `<a class="skip-link" href="#main">Lewati ke konten</a>${header(route)}${main}${footer()}`;
      if (isLanding) initHeroMotion();

      if (['solo', 'cara'].includes(route)) {
        const el = document.getElementById(route);
        const headerH = (app.querySelector('.site-header')?.offsetHeight || 68) + 14;
        if (el) {
          const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerH);
          // Start near the section instead of dragging 1200px through hero + heavy images
          const startY = prefersReducedMotion() ? targetY : Math.max(0, targetY - 140);
          window.scrollTo({ top: startY, behavior: 'instant' });
          if (startY !== targetY) requestAnimationFrame(() => smoothScrollTo(route));
        }
        return;
      }
      if (keepScroll) return;
      if (routes.includes(route) && (restoreList || previous.startsWith('event/'))) {
        restoreList = false;
        window.scrollTo({ top: listScroll, behavior: 'instant' });
      } else window.scrollTo({ top: 0, behavior: 'instant' });

      if (previous !== route) animatePageEnter(route);
      if (previous !== route && (routes.includes(route) || ['login', 'profile'].includes(route) || route.startsWith('event/'))) {
        const heading = app.querySelector('main h1');
        heading?.setAttribute('tabindex', '-1');
        heading?.focus({ preventScroll: true });
      }
    };

    const useViewTransition = isRouteSwap && !['solo', 'cara'].includes(route) && typeof document.startViewTransition === 'function' && !prefersReducedMotion();
    if (useViewTransition) {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  }

  function completeProfile(data) {
    state.profile = data;
    state.filters = { ...state.filters, origin: data.origin, gender: data.gender };
    state.profileDone = true;
    const next = state.next;
    state.next = 'opportunities';
    save();
    go(next || 'opportunities');
  }

  app.addEventListener('click', event => {
    const sameLanding = event.target.closest('a[href="#/"], a[href="#/solo"], a[href="#/cara"]');
    if (sameLanding && app.querySelector('.landing-main')) {
      const targetRoute = sameLanding.getAttribute('href').slice(2);
      if (location.hash === sameLanding.getAttribute('href') || (targetRoute === '' && !location.hash)) {
        event.preventDefault();
        activeRoute = targetRoute;
        updateNavActive(targetRoute);
        smoothScrollTo(targetRoute);
        return;
      }
    }
    if (event.target.closest('.skip-link')) {
      event.preventDefault();
      const main = document.getElementById('main');
      main.setAttribute('tabindex', '-1');
      main.focus();
      return;
    }
    const open = event.target.closest('[data-open]');
    if (open) {
      event.preventDefault();
      if (routes.includes(activeRoute)) listScroll = window.scrollY;
      navigateTo(`event/${open.dataset.open}`);
      if (location.hash.startsWith('#/event/')) { state.next = 'opportunities'; save(); }
      return;
    }
    const control = event.target.closest('[data-action]');
    if (!control) return;
    switch (control.dataset.action) {
      case 'demo-blocked':
        simNotice = `"${control.dataset.title || 'Kegiatan ini'}" hanya data simulasi untuk demo filter dan tidak dapat diakses.`;
        render({ keepScroll: true });
        break;
      case 'close-sim-notice':
        simNotice = '';
        render({ keepScroll: true });
        break;
      case 'login':
        state.signedIn = true;
        save();
        go('profile');
        break;
      case 'skip':
        completeProfile({ ...blankProfile });
        break;
      case 'logout':
        state = { ...defaults };
        simNotice = '';
        save();
        go('');
        break;
      case 'favorite': {
        const id = control.dataset.id;
        state.favorites = state.favorites.includes(id) ? state.favorites.filter(key => key !== id) : [...state.favorites, id];
        save();
        render({ keepScroll: true });
        const focus = app.querySelector(`[data-action="favorite"][data-id="${id}"]`) || app.querySelector('main .back-link');
        focus?.focus({ preventScroll: true });
        break;
      }
      case 'reset':
        state.filters = { ...blankFilters };
        simNotice = '';
        save();
        render({ keepScroll: true });
        app.querySelector('#catalogue-search')?.focus({ preventScroll: true });
        break;
      case 'remove-filter':
        state.filters = { ...state.filters, [control.dataset.filter]: '' };
        save();
        render({ keepScroll: true });
        app.querySelector('#catalogue-search')?.focus({ preventScroll: true });
        break;
      case 'return-list':
        restoreList = true;
        break;
    }
  });

  app.addEventListener('submit', event => {
    const form = event.target;
    if (!form.dataset.form) return;
    event.preventDefault();
    const data = new FormData(form);
    if (form.dataset.form === 'hero') {
      const type = String(data.get('category') || '');
      state.filters = { ...blankFilters, ...state.profile, type };
      navigateTo('opportunities', String(data.get('query') || ''));
    } else if (form.dataset.form === 'profile') {
      completeProfile({ origin: data.get('origin') || '', gender: data.get('gender') || '' });
    } else {
      state.filters = { ...state.filters, query: String(data.get('query') || '').trim() };
      save();
      app.querySelector('#results').innerHTML = resultList(false);
    }
  });

  app.addEventListener('input', event => {
    if (event.target.id !== 'catalogue-search') return;
    state.filters = { ...state.filters, query: event.target.value };
    save();
    app.querySelector('#results').innerHTML = resultList(false);
  });

  app.addEventListener('change', event => {
    const input = event.target;
    if (input.matches('select[data-filter]')) {
      state.filters = { ...state.filters, [input.dataset.filter]: input.value };
      save();
      app.querySelector('#results').innerHTML = resultList(false);
    }
  });

  window.addEventListener('wheel', stopScrollTween, { passive: true });
  window.addEventListener('touchstart', stopScrollTween, { passive: true });
  window.addEventListener('hashchange', () => render());
  render();
})();
