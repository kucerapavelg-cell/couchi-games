(() => {
  const DATA = window.COUCHI_DATA;
  if (!DATA) return;

  const I18N = {
    cs: {
      heroAiBadge: 'AI · Ilustrace na pozadí',
      autoplayPause: 'Auto',
      autoplayPaused: 'Pozastaveno',
      autoplayPauseAria: 'Pozastavit automatické přepínání her',
      autoplayResumeAria: 'Spustit automatické přepínání her',
      navGames: 'Hry',
      navTowns: 'Patronská města',
      navSupport: 'Podpora',
      navPrivacy: 'Soukromí',
      navDetail: 'Detail vybrané hry',
      navAddTown: 'Přidej moje město',
      menuSector77Title: 'Série Sector 77',
      menuFamilyTitle: 'Rodinná sekce',
      menuSectionsTitle: 'Navigace',
      dockSector77Label: 'Série Sector 77',
      dockFamilyLabel: 'Pro děti · Rodinná sekce',
      drawerBlurb:
        'Nezávislé studio z Ostravy. Strategie na reálných mapách Sector 77 a hlasem ovládané hry pro děti.',
      exploreGame: 'Detail hry',
      spotlightEyebrow: 'Portfolio studia',
      realGameplayBadge: 'Skutečný záběr · Mobil',
      realTvBadge: 'Skutečný záběr · Android TV',
      aiConceptBadge: 'AI · Koncept (ve výstavbě)',
      tacticalConceptCaption:
        'Konceptová ilustrace (AI) — skutečné záběry ze hry přidáme s prvním prototypem.',
      zoomHint: 'Zvětšit',
      copyGameLink: 'Kopírovat odkaz',
      copiedGameLink: 'Odkaz zkopírován',
      privacyLink: 'Zásady soukromí',
      townsEyebrow: 'Komunita Sector 77',
      townsTitle: 'Patronská města v obou hrách',
      townsSub:
        'Obec přidaná podporovatelem se objeví v Orbitalu i v Generals, nese jméno patrona přímo na mapě a 2× častěji spouští příběhové bonusy.',
      builderEyebrow: 'Živý náhled sektoru',
      builderTitle: 'Nech si přidat vlastní obec',
      builderDesc:
        'Zadej název obce a svoji přezdívku — uvidíš přesně, jak se sektor zobrazí na taktické kartě ve hře.',
      labelTown: 'Obec nebo město',
      labelPatron: 'Jméno / přezdívka patrona',
      submitTownBtn: 'Odeslat návrh obce e-mailem',
      builderNote: 'Domluvíme se přímo e-mailem, bez automatické platby.',
      addedBy: 'Patron sektoru:',
      dispatchPrefix: 'Rádiové hlášení ·',
      dispatchBody: 'místní posádka posílá do příští bitvy +150 E a dobrovolnou letku.',
      quoteOpen: '„',
      quoteClose: '“',
      wallIncluded: 'Zápis na Zdi patronů',
      directoryTitle: 'Přehled sektorů',
      filterAll: 'Vše',
      filterBoth: 'Obsazené',
      filterFree: 'Volné k adopci',
      adoptAction: 'Adoptovat obec',
      occupiedTag: 'Patron',
      supportEyebrow: 'Nezávislý vývoj z Ostravy',
      supportTitle: 'Podpoř vznik dalších map a her',
      tier2Kicker: 'Nejoblíbenější podpora',
      tier2Name: 'Přidej moje město',
      tier2Desc:
        'Zapiš svoji obec natrvalo na reálnou mapu v Orbitalu i Generals. Sektor ponese tvoje jméno, získá vlastní příběhové hlášení a bude hráčům častěji posílat posily.',
      check1: 'Přidání reálné obce z dat OpenStreetMap do obou her',
      check2: 'Tvoje jméno nebo přezdívka přímo na taktické kartě města',
      check3: '2× vyšší šance na příběhové bonusy + zápis na webu',
      tier2Action: 'Navrhnout svoji obec',
      tier1Kicker: 'Úroveň 01 · Supporter',
      tier1Name: 'Kafe pro vývojáře',
      tier1Desc:
        'Dobrovolná podpora nezávislého studia, zápis na Zdi podporovatelů a poděkování v titulcích her.',
      tierAction: 'Napsat e-mail',
      tier3Kicker: 'Úroveň 03 · Partner',
      tier3Name: 'Generální sponzor',
      tier3Desc:
        'Výrazné místo na Zdi sponzorů, patronát celého kraje nebo vlastní mise a přednostní přístup k testu Sector 77: Tactical.',
      tier3Action: 'Domluvit partnerství',
      wallTitle: 'Zeď podporovatelů & sponzorů',
      contactLabel: 'Kontakt a návrhy obcí:',
      mapDataLabel: 'Mapová data:',
      aiFooterNote:
        'Označení AI (EU AI Act): propagační ilustrace na pozadí jsou generovány pomocí AI a trvale označeny v obraze; galerie v detailu ukazují skutečné záběry ze hry.',
      cookieFooterNote:
        'Soukromí a cookies: tento web nepoužívá žádné cookies, reklamu ani sledovací analytiku.',
      privacyHeading: 'Zásady ochrany soukromí',
    },
    en: {
      heroAiBadge: 'AI · Background Artwork',
      autoplayPause: 'Auto',
      autoplayPaused: 'Paused',
      autoplayPauseAria: 'Pause automatic game showcase',
      autoplayResumeAria: 'Resume automatic game showcase',
      navGames: 'Games',
      navTowns: 'Patron Towns',
      navSupport: 'Support',
      navPrivacy: 'Privacy',
      navDetail: 'Selected Game Details',
      navAddTown: 'Add My Town',
      menuSector77Title: 'Sector 77 Series',
      menuFamilyTitle: 'Family Section',
      menuSectionsTitle: 'Navigation',
      dockSector77Label: 'Sector 77 Series',
      dockFamilyLabel: 'For Kids · Family',
      drawerBlurb:
        'Indie game studio from Ostrava, Czechia. Real-map Sector 77 strategy games and voice-controlled kids titles.',
      exploreGame: 'Game Details',
      spotlightEyebrow: 'Studio Portfolio',
      realGameplayBadge: 'In-Game · Mobile',
      realTvBadge: 'In-Game · Android TV',
      aiConceptBadge: 'AI · Concept Art (WIP)',
      tacticalConceptCaption:
        'Concept illustration (AI) — authentic gameplay screenshots will arrive with the first playable prototype.',
      zoomHint: 'Expand',
      copyGameLink: 'Copy direct link',
      copiedGameLink: 'Link copied',
      privacyLink: 'Privacy Policy',
      townsEyebrow: 'Sector 77 Community',
      townsTitle: 'Patron Towns Across Both Games',
      townsSub:
        'Every patron town is added to both Orbital and Generals, displays its patron’s name on the map, and triggers story bonuses 2× more often.',
      builderEyebrow: 'Live Sector Preview',
      builderTitle: 'Put Your Town on the Map',
      builderDesc:
        'Enter a town name and your callsign to preview how the sector card will appear in-game.',
      labelTown: 'Town or city',
      labelPatron: 'Patron Name / Callsign',
      submitTownBtn: 'Send Town Request via Email',
      builderNote: 'Arranged personally via email — no automated checkout.',
      addedBy: 'Sector Patron:',
      dispatchPrefix: 'Radio dispatch ·',
      dispatchBody: 'local garrison sends +150 E and a volunteer squadron for your next battle.',
      quoteOpen: '“',
      quoteClose: '”',
      wallIncluded: 'Listed on Patron Wall',
      directoryTitle: 'Sector Directory',
      filterAll: 'All',
      filterBoth: 'Claimed',
      filterFree: 'Open to Adopt',
      adoptAction: 'Adopt Town',
      occupiedTag: 'Patron',
      supportEyebrow: 'Independent Studio from Ostrava',
      supportTitle: 'Support New Maps & Games',
      tier2Kicker: 'Most Popular',
      tier2Name: 'Add My Town',
      tier2Desc:
        'Place your hometown permanently on real-world maps in both Orbital and Generals with your name, custom radio dispatch, and 2× story bonuses.',
      check1: 'Real town geometry from OpenStreetMap added to both games',
      check2: 'Your name or callsign displayed directly on the tactical card',
      check3: '2× story bonus frequency + recognition on the Patron Wall',
      tier2Action: 'Preview Your Town',
      tier1Kicker: 'Tier 01 · Supporter',
      tier1Name: 'Buy the Dev a Coffee',
      tier1Desc:
        'Voluntary support for independent development, listed on the Supporters Wall and in-game credits.',
      tierAction: 'Send Email',
      tier3Kicker: 'Tier 03 · Partner',
      tier3Name: 'Headline Sponsor',
      tier3Desc:
        'Featured placement on the Sponsors Wall, full region patronage or custom mission, and early access to Sector 77: Tactical.',
      tier3Action: 'Discuss Partnership',
      wallTitle: 'Supporters & Sponsors Wall',
      contactLabel: 'Contact & town requests:',
      mapDataLabel: 'Map data:',
      aiFooterNote:
        'AI Disclosure (EU AI Act): promotional hero illustrations are AI-generated and permanently labeled inside each image; detail galleries show authentic in-game screenshots.',
      cookieFooterNote:
        'Privacy & cookies: this website uses zero cookies, zero ads, and zero tracking analytics.',
      privacyHeading: 'Privacy Policies',
    },
  };

  const HERO_AUTO_MS = 7000;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentLang = 'cs';
  let currentGameId = 'orbital';
  let currentShotIndex = 0;
  let currentTownFilter = 'all';
  let heroSwitchTimer = null;
  let bgLeaveTimer = null;
  let shotFadeTimer = null;
  let copyFeedbackTimer = null;
  let prevActiveBgId = null;

  let userAutoplayEnabled = !prefersReducedMotion;
  let isHoverPaused = false;
  let isScrollPaused = false;
  let isTabHidden = false;
  let autoTimerId = null;
  let autoStartTs = 0;
  let autoRemainingMs = HERO_AUTO_MS;

  const backdropsEl = document.getElementById('hero-backdrops');
  const dockEl = document.getElementById('hero-dock');
  const stripWrapEl = document.querySelector('.hero-strip-wrap');
  const miniSwitcherEl = document.getElementById('mini-switcher');
  const heroCenterEl = document.getElementById('hero-center');
  const autoplayBtn = document.getElementById('hero-autoplay-btn');
  const autoplayIconEl = document.getElementById('hero-autoplay-icon');
  const autoplayLabelEl = document.getElementById('hero-autoplay-label');
  const menuTrigger = document.getElementById('menu-trigger');
  const menuDrawer = document.getElementById('menu-drawer');
  const lightboxEl = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  const PAUSE_SVG =
    '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
  const PLAY_SVG =
    '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>';

  document.documentElement.style.setProperty('--hero-interval', `${HERO_AUTO_MS}ms`);

  function getGame(id) {
    return DATA.games.find((g) => g.id === id) || DATA.games[0];
  }

  function initBackdrops() {
    backdropsEl.innerHTML = DATA.games
      .map(
        (g) =>
          `<div class="hero-bg-layer" data-bg-id="${g.id}" style="background-image: url('${g.heroImage}');"></div>`
      )
      .join('');
  }

  function buildStripItemHtml(g, slotIndex) {
    const active = g.id === currentGameId ? 'is-active' : '';
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${g.id === currentGameId}"
        class="slab-card slab-card--${slotIndex} ${active}"
        data-game-id="${g.id}"
        style="--item-accent:${g.accent};"
      >
        <span class="slab-card__edge" aria-hidden="true"></span>
        <span class="slab-card__face">
          <img src="${g.thumbImage}" alt="" class="slab-card__art" loading="eager" />
          <span class="slab-card__sheen" aria-hidden="true"></span>
          <span class="slab-card__shade" aria-hidden="true"></span>
          <span class="slab-card__accent-bar" aria-hidden="true"><span class="slab-card__progress"></span></span>
          <span class="slab-card__meta">
            <span class="slab-card__idx">${g.index}</span>
            <span class="slab-card__title">${g.cardTitle[currentLang]}</span>
            <span class="slab-card__sub">${g.cardSub[currentLang]}</span>
          </span>
        </span>
      </button>
    `;
  }

  function renderDock() {
    const dict = I18N[currentLang];
    const s77 = DATA.games.filter((g) => g.group === 'sector77');
    const fam = DATA.games.filter((g) => g.group === 'family');

    dockEl.innerHTML = `
      <div class="slab-group slab-group--sector77">
        <div class="slab-group__label">
          <span class="strip-group__dot" aria-hidden="true"></span>
          <span>${dict.dockSector77Label}</span>
        </div>
        <div class="slab-fan slab-fan--sector77">
          ${s77.map((g, i) => buildStripItemHtml(g, i + 1)).join('')}
        </div>
      </div>
      <div class="slab-gap" aria-hidden="true"></div>
      <div class="slab-group slab-group--family">
        <div class="slab-group__label">
          <span class="strip-group__dot" aria-hidden="true"></span>
          <span>${dict.dockFamilyLabel}</span>
        </div>
        <div class="slab-fan slab-fan--family">
          ${fam.map((g) => buildStripItemHtml(g, 4)).join('')}
        </div>
      </div>
    `;

    dockEl.querySelectorAll('.slab-card').forEach((btn) => {
      btn.addEventListener('click', () => selectGame(btn.dataset.gameId, true, true));
    });

    const buildSegBtn = (g) => {
      const active = g.id === currentGameId ? 'is-active' : '';
      return `
        <button
          type="button"
          class="seg-btn ${active}"
          data-game-id="${g.id}"
          style="--seg-accent:${g.accent};"
        >${g.cardTitle[currentLang]}</button>
      `;
    };

    miniSwitcherEl.innerHTML = `
      ${s77.map(buildSegBtn).join('')}
      <span class="seg-sep" aria-hidden="true"></span>
      ${fam.map(buildSegBtn).join('')}
    `;

    miniSwitcherEl.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectGame(btn.dataset.gameId, false, true));
    });
  }

  function renderSpotlightGallery(g) {
    const dict = I18N[currentLang];
    const mainImg = document.getElementById('spotlight-main-shot');
    const frameEl = document.getElementById('device-frame');
    const captionEl = document.getElementById('spotlight-shot-caption');
    const thumbsEl = document.getElementById('screenshot-thumbs');
    const sourceBadge = document.getElementById('spotlight-source-badge');

    const phoneSvg =
      '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>';
    const tvSvg =
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>';

    const shots = g.screenshots || [];
    if (shots.length === 0) {
      sourceBadge.textContent = dict.aiConceptBadge;
      sourceBadge.classList.add('is-ai');
      frameEl.className = 'device-frame device-frame--tv';
      mainImg.src = g.heroImage;
      mainImg.alt = g.heroTitle[currentLang];
      captionEl.textContent = dict.tacticalConceptCaption;
      thumbsEl.innerHTML = '';
      thumbsEl.classList.add('is-empty');
      return;
    }

    if (currentShotIndex >= shots.length) currentShotIndex = 0;
    const activeShot = shots[currentShotIndex];
    const isTv = activeShot.device === 'tv';

    sourceBadge.textContent = isTv ? dict.realTvBadge : dict.realGameplayBadge;
    sourceBadge.classList.remove('is-ai');
    frameEl.className = isTv ? 'device-frame device-frame--tv' : 'device-frame device-frame--phone';
    mainImg.src = activeShot.src;
    mainImg.alt = activeShot.caption[currentLang];
    captionEl.textContent = activeShot.caption[currentLang];

    thumbsEl.classList.remove('is-empty');
    thumbsEl.innerHTML = shots
      .map((s, idx) => {
        const badgeIcon = s.device === 'tv' ? `${tvSvg}<span>TV</span>` : `${phoneSvg}`;
        return `
        <button
          type="button"
          class="shot-thumb ${idx === currentShotIndex ? 'is-active' : ''}"
          data-shot-idx="${idx}"
          aria-label="${s.caption[currentLang]}"
        >
          <img src="${s.src}" alt="${s.caption[currentLang]}" loading="lazy" />
          <span class="shot-thumb__device ${s.device === 'tv' ? 'is-tv' : ''}" aria-hidden="true">${badgeIcon}</span>
        </button>
      `;
      })
      .join('');

    thumbsEl.querySelectorAll('.shot-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextIdx = Number(btn.dataset.shotIdx) || 0;
        if (nextIdx === currentShotIndex) return;
        currentShotIndex = nextIdx;
        if (shotFadeTimer) window.clearTimeout(shotFadeTimer);
        mainImg.classList.add('is-fading');
        shotFadeTimer = window.setTimeout(() => {
          renderSpotlightGallery(g);
          window.requestAnimationFrame(() => mainImg.classList.remove('is-fading'));
          shotFadeTimer = null;
        }, 120);
      });
    });
  }

  function clearAutoTimer() {
    if (autoTimerId !== null) {
      window.clearTimeout(autoTimerId);
      autoTimerId = null;
    }
  }

  function isOverlayOpen() {
    return (
      menuDrawer.classList.contains('is-open') ||
      lightboxEl.classList.contains('is-open')
    );
  }

  function shouldAutoRun() {
    return userAutoplayEnabled && !isHoverPaused && !isScrollPaused && !isTabHidden && !isOverlayOpen();
  }

  function updateAutoplayUi() {
    const dict = I18N[currentLang];
    document.body.classList.toggle('is-autoplay-off', !userAutoplayEnabled);
    if (!autoplayBtn) return;
    autoplayBtn.classList.toggle('is-paused', !userAutoplayEnabled);
    autoplayBtn.setAttribute('aria-pressed', String(!userAutoplayEnabled));
    autoplayBtn.setAttribute(
      'aria-label',
      userAutoplayEnabled ? dict.autoplayPauseAria : dict.autoplayResumeAria
    );
    autoplayBtn.title = userAutoplayEnabled ? dict.autoplayPauseAria : dict.autoplayResumeAria;
    if (autoplayIconEl) autoplayIconEl.innerHTML = userAutoplayEnabled ? PAUSE_SVG : PLAY_SVG;
    if (autoplayLabelEl) {
      autoplayLabelEl.textContent = userAutoplayEnabled ? dict.autoplayPause : dict.autoplayPaused;
    }
  }

  function restartSlabProgress() {
    dockEl.querySelectorAll('.slab-card__progress').forEach((bar) => {
      bar.classList.remove('is-running');
    });
    if (!userAutoplayEnabled) return;
    const activeBar = dockEl.querySelector('.slab-card.is-active .slab-card__progress');
    if (activeBar) {
      void activeBar.offsetWidth;
      activeBar.classList.add('is-running');
    }
  }

  function syncAutoRotation(resetCycle = false) {
    if (resetCycle) {
      clearAutoTimer();
      autoRemainingMs = HERO_AUTO_MS;
      restartSlabProgress();
    }

    const active = shouldAutoRun();
    document.body.classList.toggle('is-hero-paused', !active);

    if (!active) {
      if (autoTimerId !== null) {
        const elapsed = Date.now() - autoStartTs;
        autoRemainingMs = Math.max(250, autoRemainingMs - elapsed);
        clearAutoTimer();
      }
      return;
    }

    if (autoTimerId === null) {
      autoStartTs = Date.now();
      autoTimerId = window.setTimeout(() => {
        autoTimerId = null;
        advanceToNextGame();
      }, autoRemainingMs);
    }
  }

  function advanceToNextGame() {
    const idx = DATA.games.findIndex((g) => g.id === currentGameId);
    const next = DATA.games[(idx + 1) % DATA.games.length];
    selectGame(next.id, true, false);
  }

  function getDirectGameUrl(gameId) {
    const loc = window.location;
    if (loc.protocol === 'file:') {
      return `${loc.href.split('#')[0].split('?')[0]}#${gameId}`;
    }
    const baseDir = loc.pathname.endsWith('/')
      ? loc.pathname
      : loc.pathname.replace(/\/[^/]*$/, '/');
    return `${loc.origin}${baseDir}${gameId}/`;
  }

  function resolveInitialGameFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const queryId = (params.get('hra') || params.get('game') || '').trim().toLowerCase();
    const hashId = window.location.hash.replace('#', '').trim().toLowerCase();
    if (DATA.games.some((g) => g.id === queryId)) return queryId;
    if (DATA.games.some((g) => g.id === hashId)) return hashId;
    return null;
  }

  function applyActiveGame(animateHero) {
    const g = getGame(currentGameId);
    document.body.dataset.activeGame = g.id;
    document.documentElement.style.setProperty('--accent', g.accent);
    document.documentElement.style.setProperty('--accent-ink', g.accentInk);
    document.documentElement.style.setProperty('--accent-soft', g.accentSoft);

    const layers = backdropsEl.querySelectorAll('.hero-bg-layer');
    if (prevActiveBgId && prevActiveBgId !== g.id) {
      if (bgLeaveTimer) {
        window.clearTimeout(bgLeaveTimer);
        bgLeaveTimer = null;
      }
      layers.forEach((layer) => {
        const isPrev = layer.dataset.bgId === prevActiveBgId;
        const isNext = layer.dataset.bgId === g.id;
        layer.classList.toggle('is-leaving', isPrev);
        layer.classList.toggle('is-active', isNext);
      });
      bgLeaveTimer = window.setTimeout(() => {
        layers.forEach((layer) => layer.classList.remove('is-leaving'));
        bgLeaveTimer = null;
      }, 1450);
    } else {
      layers.forEach((layer) => {
        layer.classList.remove('is-leaving');
        layer.classList.toggle('is-active', layer.dataset.bgId === g.id);
      });
    }
    prevActiveBgId = g.id;

    const updateHeroTexts = () => {
      document.getElementById('hero-kicker').textContent = g.heroKicker[currentLang];
      document.getElementById('hero-title').textContent = g.heroTitle[currentLang];
      document.getElementById('hero-primary-label').textContent = g.primaryCta[currentLang];

      const heroPrimary = document.getElementById('hero-primary-btn');
      heroPrimary.href = g.primaryCta.href;
      if (g.primaryCta.external) {
        heroPrimary.target = '_blank';
        heroPrimary.rel = 'noopener';
      } else {
        heroPrimary.removeAttribute('target');
        heroPrimary.removeAttribute('rel');
      }
    };

    if (heroSwitchTimer) {
      window.clearTimeout(heroSwitchTimer);
      heroSwitchTimer = null;
    }

    if (animateHero) {
      heroCenterEl.classList.add('is-switching');
      heroSwitchTimer = window.setTimeout(() => {
        updateHeroTexts();
        heroCenterEl.classList.remove('is-switching');
        heroSwitchTimer = null;
      }, 240);
    } else {
      heroCenterEl.classList.remove('is-switching');
      updateHeroTexts();
    }

    // Update Spotlight section
    document.getElementById('spotlight-heading').textContent = g.cardTitle[currentLang];
    document.getElementById('spotlight-title-inline').textContent = g.cardTitle[currentLang];
    document.getElementById('spotlight-status').textContent = g.statusBadge[currentLang];
    document.getElementById('spotlight-platforms').textContent = g.platforms[currentLang];
    document.getElementById('spotlight-desc').textContent = g.description[currentLang];

    const iconEl = document.getElementById('spotlight-icon');
    if (g.iconImage) {
      iconEl.src = g.iconImage;
      iconEl.alt = g.cardTitle[currentLang];
      iconEl.classList.remove('is-hidden');
    } else {
      iconEl.classList.add('is-hidden');
    }

    renderSpotlightGallery(g);

    document.getElementById('spotlight-specs').innerHTML = g.specs[currentLang]
      .map(
        (spec) => `
        <div class="spec-cell">
          <dt>${spec.label}</dt>
          <dd>${spec.value}</dd>
        </div>
      `
      )
      .join('');

    const pCta = document.getElementById('spotlight-primary-cta');
    document.getElementById('spotlight-primary-label').textContent = g.primaryCta[currentLang];
    pCta.href = g.primaryCta.href;
    if (g.primaryCta.external) {
      pCta.target = '_blank';
      pCta.rel = 'noopener';
    } else {
      pCta.removeAttribute('target');
      pCta.removeAttribute('rel');
    }

    const sCta = document.getElementById('spotlight-secondary-cta');
    sCta.textContent = g.secondaryCta[currentLang];
    sCta.href = g.secondaryCta.href;
    if (g.secondaryCta.external) {
      sCta.target = '_blank';
      sCta.rel = 'noopener';
    } else {
      sCta.removeAttribute('target');
      sCta.removeAttribute('rel');
    }

    document.getElementById('spotlight-privacy').href = g.privacyUrl;

    const copyBtn = document.getElementById('spotlight-copy-link');
    const copyLabel = document.getElementById('spotlight-copy-label');
    if (copyBtn && copyLabel) {
      copyBtn.classList.remove('is-copied');
      copyLabel.textContent = I18N[currentLang].copyGameLink;
      copyBtn.setAttribute('data-share-url', getDirectGameUrl(g.id));
    }

    dockEl.querySelectorAll('.slab-card').forEach((btn) => {
      const isAct = btn.dataset.gameId === g.id;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    miniSwitcherEl.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.gameId === g.id);
    });
  }

  function selectGame(id, animateHero = true, updateUrl = false) {
    if (!DATA.games.some((g) => g.id === id)) return;
    currentGameId = id;
    currentShotIndex = 0;
    applyActiveGame(animateHero);
    syncAutoRotation(true);
    if (updateUrl) {
      const g = getGame(id);
      document.title = `${g.cardTitle[currentLang]} — CouChi Games`;
      if (window.history && window.history.replaceState) {
        const cleanPath = window.location.pathname;
        window.history.replaceState(null, '', `${cleanPath}#${id}`);
      }
    }
  }

  function renderTowns() {
    const dict = I18N[currentLang];
    const dir = document.getElementById('towns-directory');
    const items = DATA.patronTowns.filter(
      (item) => currentTownFilter === 'all' || item.status === currentTownFilter
    );

    dir.innerHTML = items
      .map((item) => {
        const isFree = item.status === 'free';
        const actionHtml = isFree
          ? `<button type="button" class="adopt-btn" data-adopt-town="${item.name}">${dict.adoptAction}</button>`
          : `<span class="status-tag">${dict.occupiedTag}</span>`;
        const patronTxt = item.patron ? item.patron[currentLang] : '';
        const patronLine = patronTxt ? `<span class="town-row__patron">${patronTxt}</span>` : '';
        return `
          <div class="town-row">
            <div class="town-row__code">${item.code}</div>
            <div class="town-row__main">
              <div class="town-row__name">${item.name}</div>
              <div class="town-row__region">${item.region}</div>
            </div>
            <div class="town-row__note">
              ${patronLine}
              <span>${item.note[currentLang]}</span>
            </div>
            <div class="town-row__action">${actionHtml}</div>
          </div>
        `;
      })
      .join('');

    dir.querySelectorAll('[data-adopt-town]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const inpTown = document.getElementById('inp-town');
        inpTown.value = btn.dataset.adoptTown;
        syncTownBuilder();
        document.getElementById('pridat-mesto').scrollIntoView({ behavior: 'smooth', block: 'center' });
        inpTown.focus();
      });
    });
  }

  function renderSponsors() {
    const list = document.getElementById('sponsors-list');
    list.innerHTML = DATA.sponsors
      .map(
        (sp) => `
        <div class="sponsor-cell ${sp.placeholder ? 'is-placeholder' : ''}">
          <div class="sponsor-cell__tier">${sp.tier[currentLang]}</div>
          <div class="sponsor-cell__name">${sp.name[currentLang]}</div>
          <div class="sponsor-cell__town">${sp.town[currentLang]}</div>
        </div>
      `
      )
      .join('');
  }

  function syncTownBuilder() {
    const dict = I18N[currentLang];
    const inpTown = document.getElementById('inp-town');
    const inpPatron = document.getElementById('inp-patron');
    const town = (inpTown.value || 'Kopřivnice').trim();
    const patron = (inpPatron.value || 'Velitel Pavel').trim();
    const prefix =
      town
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^A-Za-z]/g, '')
        .slice(0, 3)
        .toUpperCase() || 'SEC';

    const suffixLabel = currentLang === 'en' ? 'PATRON SECTOR' : 'PATRONSKÝ SEKTOR';
    document.getElementById('prev-code').textContent = `${prefix}-77 · ${suffixLabel}`;
    document.getElementById('prev-town').textContent = town;
    document.getElementById('prev-patron').textContent = patron;

    const quoteEl = document.getElementById('prev-quote');
    quoteEl.textContent = '';
    quoteEl.append(document.createTextNode(`${dict.quoteOpen}${dict.dispatchPrefix} `));
    const strongTown = document.createElement('strong');
    strongTown.id = 'prev-story-town';
    strongTown.textContent = town;
    quoteEl.append(strongTown);
    quoteEl.append(document.createTextNode(`: ${dict.dispatchBody}${dict.quoteClose}`));

    const subject = encodeURIComponent(`Sector 77 — Přidej moje město: ${town}`);
    const body = encodeURIComponent(
      `Ahoj CouChi Games,\n\nchci navrhnout patronské město do Sector 77 (Orbital + Generals):\n- Obec / město: ${town}\n- Jméno / přezdívka patrona: ${patron}\n- Kód sektoru (návrh): ${prefix}-77\n\nVzkaz / nápad na hlášení:\n`
    );
    document.getElementById('btn-submit-town').href = `mailto:${DATA.contactEmail}?subject=${subject}&body=${body}`;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
    renderDock();
    applyActiveGame(false);
    updateAutoplayUi();
    syncAutoRotation(true);
    renderTowns();
    renderSponsors();
    syncTownBuilder();
  }

  function closeMenu() {
    menuDrawer.classList.remove('is-open');
    menuDrawer.setAttribute('aria-hidden', 'true');
    menuTrigger.setAttribute('aria-expanded', 'false');
    syncAutoRotation(false);
  }

  function openLightbox() {
    const mainImg = document.getElementById('spotlight-main-shot');
    const caption = document.getElementById('spotlight-shot-caption').textContent;
    lightboxImg.src = mainImg.src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightboxEl.classList.add('is-open');
    lightboxEl.setAttribute('aria-hidden', 'false');
    syncAutoRotation(false);
  }

  function closeLightbox() {
    lightboxEl.classList.remove('is-open');
    lightboxEl.setAttribute('aria-hidden', 'true');
    syncAutoRotation(false);
  }

  menuTrigger.addEventListener('click', () => {
    const open = !menuDrawer.classList.contains('is-open');
    menuDrawer.classList.toggle('is-open', open);
    menuDrawer.setAttribute('aria-hidden', String(!open));
    menuTrigger.setAttribute('aria-expanded', String(open));
    syncAutoRotation(false);
  });

  if (autoplayBtn) {
    autoplayBtn.addEventListener('click', () => {
      userAutoplayEnabled = !userAutoplayEnabled;
      updateAutoplayUi();
      syncAutoRotation(userAutoplayEnabled);
    });
  }

  [stripWrapEl, heroCenterEl].forEach((zone) => {
    if (!zone) return;
    zone.addEventListener('mouseenter', () => {
      isHoverPaused = true;
      syncAutoRotation(false);
    });
    zone.addEventListener('mouseleave', () => {
      isHoverPaused = false;
      syncAutoRotation(false);
    });
  });

  document.addEventListener('visibilitychange', () => {
    isTabHidden = document.hidden;
    syncAutoRotation(false);
  });

  document.addEventListener('click', (e) => {
    if (
      menuDrawer.classList.contains('is-open') &&
      !menuDrawer.contains(e.target) &&
      !menuTrigger.contains(e.target)
    ) {
      closeMenu();
    }
  });

  menuDrawer.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  menuDrawer.querySelectorAll('[data-select-game]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectGame(btn.dataset.selectGame, true, true);
      closeMenu();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  const copyLinkBtn = document.getElementById('spotlight-copy-link');
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', async () => {
      const shareUrl = getDirectGameUrl(currentGameId);
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
          copied = true;
        }
      } catch (_) {
        copied = false;
      }
      if (!copied) {
        const ta = document.createElement('textarea');
        ta.value = shareUrl;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          copied = true;
        } catch (_) {}
        ta.remove();
      }
      const copyLabel = document.getElementById('spotlight-copy-label');
      if (copied && copyLabel) {
        copyLinkBtn.classList.add('is-copied');
        copyLabel.textContent = I18N[currentLang].copiedGameLink;
        if (copyFeedbackTimer) window.clearTimeout(copyFeedbackTimer);
        copyFeedbackTimer = window.setTimeout(() => {
          copyLinkBtn.classList.remove('is-copied');
          copyLabel.textContent = I18N[currentLang].copyGameLink;
          copyFeedbackTimer = null;
        }, 2200);
      }
    });
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById('town-filters').querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTownFilter = btn.dataset.filter;
      document
        .querySelectorAll('#town-filters .filter-tab')
        .forEach((b) => b.classList.toggle('is-active', b === btn));
      renderTowns();
    });
  });

  document.getElementById('screenshot-zoom-btn').addEventListener('click', openLightbox);
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });

  document.getElementById('inp-town').addEventListener('input', syncTownBuilder);
  document.getElementById('inp-patron').addEventListener('input', syncTownBuilder);

  document.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 'Escape') {
      closeMenu();
      closeLightbox();
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const idx = DATA.games.findIndex((g) => g.id === currentGameId);
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      const next = DATA.games[(idx + delta + DATA.games.length) % DATA.games.length];
      selectGame(next.id, true, true);
    }
  });

  const deepLinkedGame = resolveInitialGameFromUrl();
  if (deepLinkedGame) {
    currentGameId = deepLinkedGame;
    userAutoplayEnabled = false;
    const g = getGame(deepLinkedGame);
    document.title = `${g.cardTitle[currentLang]} — CouChi Games`;
  }

  window.addEventListener('hashchange', () => {
    const nextId = window.location.hash.replace('#', '').trim().toLowerCase();
    if (DATA.games.some((g) => g.id === nextId) && nextId !== currentGameId) {
      userAutoplayEnabled = false;
      updateAutoplayUi();
      selectGame(nextId, true, false);
    }
  });

  const syncScrolledState = () => {
    const y = window.scrollY;
    document.body.classList.toggle('is-scrolled', y > 120);
    const nextScrollPaused = y > Math.max(280, window.innerHeight * 0.45);
    if (nextScrollPaused !== isScrollPaused) {
      isScrollPaused = nextScrollPaused;
      syncAutoRotation(false);
    }
  };
  window.addEventListener('scroll', syncScrolledState, { passive: true });
  syncScrolledState();

  initBackdrops();
  applyLanguage('cs');
})();
