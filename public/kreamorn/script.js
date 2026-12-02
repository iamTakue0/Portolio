document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js');
  document.body.classList.add('page-ready');
  const currentPageName = (window.location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
  document.body.classList.add(`page-${currentPageName}`);
  if (currentPageName === 'funeral-loans') {
    const funeralHero = document.querySelector('.detail-hero');
    funeralHero?.style.setProperty('background-image', 'url("images/uneral.jpg")', 'important');
    funeralHero?.style.setProperty('background-position', 'center center', 'important');
    funeralHero?.style.setProperty('background-size', 'cover', 'important');
    funeralHero?.style.setProperty('background-repeat', 'no-repeat', 'important');
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === '_blank' || link.getAttribute('href').startsWith('#')) return;
    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
    const transitionPages = new Set(['index.html', 'services.html', 'company.html']);
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const destinationPage = destination.pathname.split('/').pop() || 'index.html';
    if (!transitionPages.has(currentPage) || !transitionPages.has(destinationPage)) return;
    event.preventDefault();
    document.body.classList.add('page-leaving');
    window.setTimeout(() => { window.location.href = destination.href; }, 760);
  });

  const navLinks = document.querySelectorAll('.nav-links a');
  document.querySelectorAll('[data-service-link]').forEach((card) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'link');
    const openService = () => { window.location.href = card.dataset.serviceLink; };
    card.addEventListener('click', openService);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openService(); }
    });
  });

  document.querySelectorAll('[data-whatsapp-service]').forEach((card) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'link');
    const openWhatsApp = () => {
      const message = encodeURIComponent(`Hello Kreamorn, I would like to enquire about a ${card.dataset.whatsappService}.`);
      window.open(`https://wa.me/263789986041?text=${message}`, '_blank', 'noopener,noreferrer');
    };
    card.addEventListener('click', openWhatsApp);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openWhatsApp(); }
    });
  });

  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling;
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!isOpen));
      trigger.querySelector('span').textContent = isOpen ? '+' : '−';
      panel.classList.toggle('is-open', !isOpen);
    });
  });

  document.querySelectorAll('[data-tabs]').forEach((tabs) => {
    tabs.querySelectorAll('.tab-button').forEach((button) => {
      button.addEventListener('click', () => {
        const tabName = button.dataset.tab;
        tabs.querySelectorAll('.tab-button').forEach((item) => {
          const active = item === button;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });
        tabs.querySelectorAll('.tab-panel').forEach((panel) => panel.classList.toggle('is-active', panel.dataset.panel === tabName));
      });
    });
  });
  const branchCoordinates = {
    'Harare Headquarters': [-17.8219, 31.0495],
    Harare: [-17.8252, 31.0335],
    Bulawayo: [-20.1494, 28.5833],
    Gweru: [-19.4556, 29.8167],
    Kwekwe: [-18.9281, 29.8149],
    Chinhoyi: [-17.3667, 30.2000],
    Gokwe: [-18.2167, 28.9333],
    Rusape: [-18.5333, 32.1167],
    Masvingo: [-20.0667, 30.8333],
    Mutare: [-18.9707, 32.6709]
  };
  document.querySelectorAll('.location-card').forEach((card) => {
    const city = card.querySelector('h3')?.textContent.trim();
    const coordinates = branchCoordinates[city];
    if (!coordinates) return;
    const [latitude, longitude] = coordinates;
    const map = document.createElement('iframe');
    map.className = 'location-mini-map';
    map.src = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - .035}%2C${latitude - .025}%2C${longitude + .035}%2C${latitude + .025}&layer=mapnik&marker=${latitude}%2C${longitude}`;
    map.title = `${city} branch map`;
    map.loading = 'lazy';
    map.setAttribute('aria-hidden', 'true');
    card.prepend(map);
  });
  navLinks.forEach((link) => {
    if (link.href === window.location.href) {
      link.classList.add('active');
    }
  });

  const navInner = document.querySelector('.nav-inner');
  const nav = document.querySelector('.main-nav');
  if (navInner && nav) {
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.type = 'button';
    menuToggle.setAttribute('aria-label', 'Toggle navigation');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.innerHTML = '<span></span><span></span><span></span>';
    navInner.insertBefore(menuToggle, navInner.firstChild);

    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('menu-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const experienceHeader = document.querySelector('.experience-header');
  if (experienceHeader) {
    const experienceGrid = document.querySelector('.experience-grid');
    experienceGrid?.style.setProperty('grid-template-columns', '1fr', 'important');
    const campaignImages = ['images/image.png', 'images/image copy.png'];
    let campaignIndex = 0;
    let campaignTimer;
    const controls = document.createElement('div');
    controls.className = 'campaign-controls';

    const showCampaign = (index) => {
      campaignIndex = (index + campaignImages.length) % campaignImages.length;
      experienceHeader.style.setProperty('--experience-image', `url("${campaignImages[campaignIndex]}")`);
      controls.querySelectorAll('button').forEach((button, buttonIndex) => {
        button.classList.toggle('active', buttonIndex === campaignIndex);
      });
    };

    campaignImages.forEach((_, index) => {
      const control = document.createElement('button');
      control.type = 'button';
      control.setAttribute('aria-label', `Show campaign image ${index + 1}`);
      control.addEventListener('click', () => {
        showCampaign(index);
        window.clearInterval(campaignTimer);
        campaignTimer = window.setInterval(() => showCampaign(campaignIndex + 1), 7000);
      });
      controls.appendChild(control);
    });
    experienceHeader.appendChild(controls);

    showCampaign(0);
    campaignTimer = window.setInterval(() => showCampaign(campaignIndex + 1), 7000);
  }

  const quickFeatures = document.querySelector('.quick-features');
  if (quickFeatures) {
    quickFeatures.classList.add('feature-directory');
    if (!quickFeatures.querySelector('.feature-showcase-intro')) {
      const intro = document.createElement('div');
      intro.className = 'feature-showcase-intro';
      intro.innerHTML = '<h2>WHY KREAMORN</h2><p>Practical financial support, shaped around the people and businesses we serve.</p>';
      quickFeatures.insertBefore(intro, quickFeatures.firstElementChild);
    }
    if (!document.querySelector('#feature-directory-style')) {
      const featureStyle = document.createElement('style');
      featureStyle.id = 'feature-directory-style';
      featureStyle.textContent = `
        .feature-directory .three-col { display: grid !important; grid-template-columns: 1fr !important; gap: 0 !important; }
        .feature-directory .three-col > .feature-box,
        .feature-directory .three-col > .feature-box:first-child,
        .feature-directory .three-col > .feature-box:nth-child(even) {
          display: grid !important;
          grid-template-columns: 190px minmax(0, 1fr) !important;
          grid-template-rows: auto auto !important;
          width: 100% !important;
          min-height: 176px !important;
          height: auto !important;
          gap: 0 32px !important;
          padding: 18px 0 !important;
          border: 0 !important;
          border-top: 1px solid rgba(18,37,52,.2) !important;
          border-radius: 0 !important;
          background: transparent !important;
          box-shadow: none !important;
          transform: none !important;
          color: var(--luxury-ink) !important;
        }
        .feature-directory .three-col > .feature-box:last-child { border-bottom: 1px solid rgba(18,37,52,.2) !important; }
        .feature-directory .three-col > .feature-box::before,
        .feature-directory .three-col > .feature-box::after { content: none !important; display: none !important; }
        .feature-directory .three-col > .feature-box .feature-image,
        .feature-directory .three-col > .feature-box:nth-child(even) .feature-image {
          grid-column: 1 !important; grid-row: 1 / span 2 !important;
          width: 190px !important; height: 136px !important; margin: 0 !important;
          border-radius: 2px !important; box-shadow: 8px 8px 0 rgba(201,168,106,.16) !important;
        }
        .feature-directory .three-col > .feature-box h3,
        .feature-directory .three-col > .feature-box p,
        .feature-directory .three-col > .feature-box:nth-child(even) h3,
        .feature-directory .three-col > .feature-box:nth-child(even) p { grid-column: 2 !important; }
        .feature-directory .three-col > .feature-box h3 { grid-row: 1 !important; align-self: end !important; margin: 0 0 8px !important; color: var(--navy) !important; font-size: clamp(1.3rem, 2.2vw, 1.85rem) !important; line-height: 1.08 !important; }
        .feature-directory .three-col > .feature-box p { grid-row: 2 !important; align-self: start !important; max-width: 620px !important; margin: 0 !important; color: #667078 !important; font-size: .92rem !important; line-height: 1.55 !important; }
        .feature-directory .three-col > .feature-box:nth-child(even) { grid-template-columns: minmax(0, 1fr) 190px !important; }
        .feature-directory .three-col > .feature-box:nth-child(even) .feature-image { grid-column: 2 !important; }
        .feature-directory .three-col > .feature-box:nth-child(even) h3,
        .feature-directory .three-col > .feature-box:nth-child(even) p { grid-column: 1 !important; }
        @media (max-width: 700px) {
          .feature-directory .three-col > .feature-box,
          .feature-directory .three-col > .feature-box:first-child,
          .feature-directory .three-col > .feature-box:nth-child(even) { grid-template-columns: 96px minmax(0,1fr) !important; min-height: 0 !important; gap: 0 16px !important; padding: 15px 0 !important; }
          .feature-directory .three-col > .feature-box .feature-image,
          .feature-directory .three-col > .feature-box:nth-child(even) .feature-image { grid-column: 1 !important; width: 96px !important; height: 90px !important; }
          .feature-directory .three-col > .feature-box h3,
          .feature-directory .three-col > .feature-box p,
          .feature-directory .three-col > .feature-box:nth-child(even) h3,
          .feature-directory .three-col > .feature-box:nth-child(even) p { grid-column: 2 !important; }
        }
      `;
      document.head.appendChild(featureStyle);
    }
    quickFeatures.querySelectorAll('.feature-box').forEach((box, index) => {
      const isAlternate = index % 2 === 1;
      box.style.setProperty('display', 'grid', 'important');
      box.style.setProperty('grid-template-columns', isAlternate ? 'minmax(0, 1fr) 190px' : '190px minmax(0, 1fr)', 'important');
      box.style.setProperty('grid-template-rows', 'auto auto', 'important');
      box.style.setProperty('gap', '0 32px', 'important');
      box.style.setProperty('min-height', '176px', 'important');
      box.style.setProperty('height', 'auto', 'important');
      box.style.setProperty('padding', '18px 0', 'important');
      box.style.setProperty('border', '0', 'important');
      box.style.setProperty('border-top', '1px solid rgba(18,37,52,.2)', 'important');
      box.style.setProperty('border-radius', '0', 'important');
      box.style.setProperty('background', 'transparent', 'important');
      box.style.setProperty('box-shadow', 'none', 'important');
      const image = box.querySelector('.feature-image');
      image.style.setProperty('grid-column', isAlternate ? '2' : '1', 'important');
      image.style.setProperty('grid-row', '1 / span 2', 'important');
      image.style.setProperty('width', '190px', 'important');
      image.style.setProperty('height', '136px', 'important');
      image.style.setProperty('margin', '0', 'important');
      const heading = box.querySelector('h3');
      const paragraph = box.querySelector('p');
      [heading, paragraph].forEach((element) => {
        element.style.setProperty('grid-column', isAlternate ? '1' : '2', 'important');
      });
    });
    quickFeatures.querySelectorAll('.feature-box').forEach((box, index) => {
      box.style.setProperty('background', 'radial-gradient(circle at 18% 12%, rgba(224,197,142,.12), transparent 32%), repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 1px, transparent 1px 9px), linear-gradient(145deg, #4a1028, #7d1b30 54%, #5b1029)', 'important');
      box.style.setProperty('color', 'white', 'important');
      box.style.setProperty('border-top', '0', 'important');
      box.style.setProperty('border-bottom', '1px solid rgba(224,197,142,.42)', 'important');
      box.style.setProperty('padding', '22px 24px', 'important');
      box.querySelector('h3').style.setProperty('color', 'white', 'important');
      box.querySelector('p').style.setProperty('color', 'rgba(255,255,255,.76)', 'important');
    });
    quickFeatures.style.setProperty('background', '#0b1018', 'important');
    quickFeatures.style.setProperty('padding', '96px 0 112px', 'important');
    const featureGrid = quickFeatures.querySelector('.three-col');
    featureGrid.style.setProperty('display', 'grid', 'important');
    const isFeatureMobile = window.matchMedia('(max-width: 700px)').matches;
    featureGrid.style.setProperty('grid-template-columns', isFeatureMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', 'important');
    featureGrid.style.setProperty('gap', isFeatureMobile ? '14px' : '1px', 'important');
    featureGrid.style.setProperty('width', 'min(1080px, calc(100% - 64px))', 'important');
    featureGrid.style.setProperty('margin', '0 auto', 'important');
    featureGrid.style.setProperty('background', 'rgba(255,255,255,.1)', 'important');
    quickFeatures.querySelectorAll('.feature-box').forEach((box, index) => {
      box.style.setProperty('display', 'flex', 'important');
      box.style.setProperty('flex-direction', 'column', 'important');
      box.style.setProperty('grid-template-columns', 'none', 'important');
      box.style.setProperty('min-height', isFeatureMobile ? '0' : '360px', 'important');
      box.style.setProperty('padding', isFeatureMobile ? '0 18px 24px' : '0 22px 28px', 'important');
      box.style.setProperty('border', '0', 'important');
      box.style.setProperty('border-radius', '0', 'important');
      box.style.setProperty('background', 'radial-gradient(circle at 18% 12%, rgba(224,197,142,.12), transparent 32%), repeating-linear-gradient(135deg, rgba(255,255,255,.035) 0 1px, transparent 1px 9px), linear-gradient(145deg, #4a1028, #7d1b30 54%, #5b1029)', 'important');
      box.style.setProperty('border-bottom', '1px solid rgba(224,197,142,.42)', 'important');
      const image = box.querySelector('.feature-image');
      image.style.setProperty('width', 'calc(100% + 44px)', 'important');
      image.style.setProperty('height', isFeatureMobile ? '156px' : '174px', 'important');
      image.style.setProperty('flex', isFeatureMobile ? '0 0 156px' : '0 0 174px', 'important');
      image.style.setProperty('margin', isFeatureMobile ? '0 -18px 18px' : '0 -22px 24px', 'important');
      image.style.setProperty('width', isFeatureMobile ? 'calc(100% + 36px)' : 'calc(100% + 44px)', 'important');
      image.style.setProperty('grid-column', 'auto', 'important');
      image.style.setProperty('grid-row', 'auto', 'important');
      box.querySelector('h3').style.setProperty('grid-column', 'auto', 'important');
      box.querySelector('p').style.setProperty('grid-column', 'auto', 'important');
      box.querySelector('h3').style.setProperty('text-align', 'left', 'important');
      box.querySelector('p').style.setProperty('text-align', 'left', 'important');
      box.querySelector('h3').style.setProperty('width', '100%', 'important');
      box.querySelector('h3').style.setProperty('align-self', 'stretch', 'important');
      box.querySelector('h3').style.setProperty('margin', '0 0 10px', 'important');
      box.querySelector('h3').style.setProperty('line-height', '1.15', 'important');
      box.querySelector('p').style.setProperty('width', '100%', 'important');
      box.querySelector('p').style.setProperty('align-self', 'stretch', 'important');
      box.querySelector('p').style.setProperty('margin', '0', 'important');
      box.querySelector('p').style.setProperty('line-height', '1.55', 'important');
      if (index > 0) {
        box.querySelector('h3').style.setProperty('margin-top', 'auto', 'important');
        box.querySelector('p').style.setProperty('margin-bottom', 'auto', 'important');
      }
    });
    quickFeatures.querySelector('.feature-box:first-child .feature-image')?.style.setProperty('background-image', 'url("images/cash.jpg")', 'important');
    quickFeatures.querySelector('.feature-box:nth-child(3) .feature-image')?.style.setProperty('background-image', 'url("images/headset.avif")', 'important');
    if (!document.querySelector('#feature-directory-art-direction')) {
      const artDirection = document.createElement('style');
      artDirection.id = 'feature-directory-art-direction';
      artDirection.textContent = `
        .feature-directory .three-col > .feature-box::before { display: block !important; content: "01" !important; position: absolute !important; right: 22px !important; top: 18px !important; left: auto !important; color: rgba(255,255,255,.3) !important; font: 700 3rem/.9 Georgia, serif !important; }
        .feature-directory .three-col > .feature-box:nth-child(2)::before { content: "02" !important; }
        .feature-directory .three-col > .feature-box:nth-child(3)::before { content: "03" !important; }
        .feature-directory .three-col > .feature-box .feature-image { border-radius: 2px !important; box-shadow: 10px 10px 0 rgba(201,168,106,.28) !important; filter: saturate(.86) contrast(1.05) !important; }
        .feature-directory .three-col > .feature-box:hover .feature-image { filter: saturate(1.12) contrast(1.08) !important; }
      `;
      document.head.appendChild(artDirection);
    }
    if (!document.querySelector('#feature-showcase-direction')) {
      const showcaseStyle = document.createElement('style');
      showcaseStyle.id = 'feature-showcase-direction';
      showcaseStyle.textContent = `
        .feature-directory { background: #0b1018 !important; color: white !important; padding: 96px 0 112px !important; }
        .feature-directory .section-marquee { display: none !important; }
        .feature-showcase-intro { position: relative; z-index: 2; max-width: 720px; margin: 0 auto 54px; text-align: center; }
        .feature-showcase-intro span { color: #70c3b0; font: 700 .62rem/.9 Arial, sans-serif; letter-spacing: .34em; }
        .feature-showcase-intro h2 { margin: 14px 0 12px; color: #fff; font: 400 clamp(2.4rem, 5vw, 4.8rem)/.9 Georgia, serif; letter-spacing: .01em; }
        .feature-showcase-intro p { margin: 0 auto; max-width: 520px; color: rgba(255,255,255,.58); font-size: .88rem; line-height: 1.65; }
        .feature-directory .three-col { width: min(1080px, calc(100% - 64px)) !important; margin: 0 auto !important; display: grid !important; grid-template-columns: repeat(3, minmax(0,1fr)) !important; gap: 1px !important; background: rgba(255,255,255,.1) !important; }
        .feature-directory .three-col > .feature-box,
        .feature-directory .three-col > .feature-box:first-child,
        .feature-directory .three-col > .feature-box:nth-child(even) {
          display: flex !important; flex-direction: column !important; grid-template-columns: none !important; min-height: 360px !important; height: auto !important; padding: 0 22px 28px !important; border: 0 !important; border-radius: 0 !important; background: #151b25 !important; color: rgba(255,255,255,.78) !important; box-shadow: none !important; transform: none !important;
        }
        .feature-directory .three-col > .feature-box:nth-child(2) { background: #1b2430 !important; }
        .feature-directory .three-col > .feature-box .feature-image,
        .feature-directory .three-col > .feature-box:nth-child(even) .feature-image { width: calc(100% + 44px) !important; height: 174px !important; flex: 0 0 174px !important; margin: 0 -22px 24px !important; grid-column: auto !important; grid-row: auto !important; border-radius: 0 !important; box-shadow: none !important; filter: saturate(.68) contrast(1.08) !important; }
        .feature-directory .three-col > .feature-box h3,
        .feature-directory .three-col > .feature-box:nth-child(even) h3 { margin: 0 0 10px !important; color: white !important; grid-column: auto !important; font-size: 1.3rem !important; line-height: 1.15 !important; }
        .feature-directory .three-col > .feature-box p,
        .feature-directory .three-col > .feature-box:nth-child(even) p { margin: 0 !important; color: rgba(255,255,255,.58) !important; grid-column: auto !important; font-size: .82rem !important; line-height: 1.65 !important; }
        .feature-directory .three-col > .feature-box::before { display: block !important; content: "01" !important; position: absolute !important; top: 14px !important; right: 18px !important; left: auto !important; color: #70c3b0 !important; font: 700 .65rem Arial, sans-serif !important; letter-spacing: .12em; }
        .feature-directory .three-col > .feature-box:nth-child(2)::before { content: "02" !important; }
        .feature-directory .three-col > .feature-box:nth-child(3)::before { content: "03" !important; }
        @media (max-width: 700px) { .feature-directory { padding: 72px 0 84px !important; } .feature-directory .three-col { width: calc(100% - 32px) !important; grid-template-columns: 1fr !important; gap: 14px !important; background: transparent !important; } .feature-directory .three-col > .feature-box, .feature-directory .three-col > .feature-box:first-child, .feature-directory .three-col > .feature-box:nth-child(even) { min-height: 0 !important; padding-bottom: 24px !important; } }
      `;
      document.head.appendChild(showcaseStyle);
    }
    quickFeatures.style.setProperty('background-color', 'var(--luxury-cream)', 'important');
    quickFeatures.style.setProperty('background-image', 'repeating-linear-gradient(76deg, transparent 0 38px, rgba(255,255,255,.6) 39px 42px, transparent 43px 82px), repeating-linear-gradient(104deg, transparent 0 74px, rgba(255,255,255,.34) 75px 78px, transparent 79px 132px), linear-gradient(125deg, rgba(217,225,235,.8), rgba(247,249,252,.96) 48%, rgba(222,231,241,.72))', 'important');
    quickFeatures.style.setProperty('background', '#0b1018', 'important');
    const sectionMarquee = quickFeatures.querySelector('.section-marquee');
    if (sectionMarquee) {
      sectionMarquee.style.setProperty('display', 'flex', 'important');
      sectionMarquee.style.setProperty('position', 'relative', 'important');
      sectionMarquee.style.setProperty('z-index', '3', 'important');
      sectionMarquee.style.setProperty('width', '100vw', 'important');
      sectionMarquee.style.setProperty('height', '54px', 'important');
      sectionMarquee.style.setProperty('margin', '0 calc(50% - 50vw) 54px', 'important');
      sectionMarquee.style.setProperty('margin-top', window.matchMedia('(max-width: 600px)').matches ? '-155px' : '-129px', 'important');
      sectionMarquee.style.setProperty('align-items', 'center', 'important');
      sectionMarquee.style.setProperty('overflow', 'hidden', 'important');
      sectionMarquee.style.setProperty('background', 'linear-gradient(90deg, #7d1b30, #a73046 48%, #7d1b30)', 'important');
      sectionMarquee.style.setProperty('color', 'rgba(255,255,255,.92)', 'important');
      const marqueeVisibility = document.createElement('style');
      marqueeVisibility.textContent = 'html body .feature-directory .section-marquee { display: flex !important; }';
      document.head.appendChild(marqueeVisibility);
    }
    const message = 'Our vision is to be a global brand that provides our customers with the best financial products. Our innovative, tailor-made loans and "second to none" customer service resonate our values of commitment, honesty, integrity, professionalism and teamwork. We humbly appreciate the support we are receiving from our valued customers and we pledge to exceed their expectations. We thank you and look forward to continued growth and strengthened relationships.';
    const mobileMessage = message;
    const marquee = document.createElement('div');
    marquee.className = 'section-marquee';
    marquee.setAttribute('aria-label', message);
    const updateMarqueeMessage = () => {
      const isMobile = window.matchMedia('(max-width: 600px)').matches;
      const text = isMobile ? mobileMessage : `${message}  /  ${message}  /  `;
      marquee.innerHTML = `<span>${text}${isMobile ? '' : text}</span>`;
    };
    updateMarqueeMessage();
    window.addEventListener('resize', updateMarqueeMessage);
    quickFeatures.insertBefore(marquee, quickFeatures.firstElementChild);
    marquee.style.setProperty('margin-top', window.matchMedia('(max-width: 600px)').matches ? '-156px' : '-96px', 'important');
    const alignMarqueeToHero = () => {
      const hero = document.querySelector('.hero-section');
      if (!hero) return;
      const gap = marquee.getBoundingClientRect().top - hero.getBoundingClientRect().bottom;
      const currentMargin = parseFloat(getComputedStyle(marquee).marginTop) || 0;
      marquee.style.setProperty('margin-top', `${currentMargin - gap}px`, 'important');
    };
    window.setTimeout(alignMarqueeToHero, 1100);
    window.addEventListener('resize', () => window.setTimeout(alignMarqueeToHero, 100));

    let mobileMarqueeTimer;
    let mobileMarqueeStart = Date.now();
    const animateMobileMarquee = () => {
      if (!window.matchMedia('(max-width: 600px)').matches) {
        marquee.querySelector('span').style.removeProperty('transform');
        return;
      }
      const span = marquee.querySelector('span');
      if (!span) return;
      const travelWidth = span.scrollWidth + marquee.clientWidth;
      const elapsed = (Date.now() - mobileMarqueeStart) / 1000;
      const position = marquee.clientWidth - ((elapsed * 36) % travelWidth);
      span.style.setProperty('transform', `translate3d(${position}px, 0, 0)`, 'important');
    };
    mobileMarqueeTimer = window.setInterval(animateMobileMarquee, 30);
    window.addEventListener('resize', () => {
      mobileMarqueeStart = Date.now();
      animateMobileMarquee();
    });

    const applyMobileFeatureLayout = () => {
      const isMobile = window.matchMedia('(max-width: 700px)').matches;
      const featureGrid = quickFeatures.querySelector('.three-col');
      if (!featureGrid) return;
      featureGrid.style.setProperty('grid-template-columns', isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', 'important');
      featureGrid.style.setProperty('gap', isMobile ? '14px' : '1px', 'important');
      quickFeatures.querySelectorAll('.feature-box').forEach((box) => {
        box.style.setProperty('display', 'flex', 'important');
        box.style.setProperty('flex-direction', 'column', 'important');
        box.style.setProperty('grid-template-columns', 'none', 'important');
        box.style.setProperty('width', '100%', 'important');
        box.style.setProperty('min-height', isMobile ? '0' : '360px', 'important');
      });
    };
    applyMobileFeatureLayout();
    window.setTimeout(applyMobileFeatureLayout, 0);
    window.addEventListener('resize', applyMobileFeatureLayout);
  }

  const revealTargets = document.querySelectorAll(
    'main section, .feature-box, .service-card, .profile-card, .mission-card, .vision-box, .contact-card, .contact-form'
  );
  revealTargets.forEach((element, index) => {
    element.dataset.reveal = '';
    element.style.transitionDelay = `${Math.min(index * 35, 240)}ms`;
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  const searchButton = document.querySelector('.search-btn');
  if (searchButton) {
    const searchPages = [
      { title: 'Home', href: 'index.html', description: 'Financial support, accessible financing, tailored solutions and professional service.' },
      { title: 'Services', href: 'services.html', description: 'Business loans, salary loans and financial solutions for individuals and companies.' },
      { title: 'About Us', href: 'company.html', description: 'Learn about Kreamorn Investments, our mission, vision, values and experience.' },
      { title: 'Branches', href: 'locations.html', description: 'Find Kreamorn branches and contact details across Zimbabwe.' },
      { title: 'Contact Us', href: 'contact.html', description: 'Get in touch with customer support, request assistance or send an enquiry.' },
      { title: 'Our Team', href: 'team.html', description: 'Meet the people behind Kreamorn Investments.' },
      { title: 'Our History', href: 'history.html', description: 'Discover the history and growth of Kreamorn Investments.' },
      { title: 'Careers', href: 'hiring.html', description: 'Explore opportunities to join the Kreamorn team.' }
    ];
    const searchPanel = document.createElement('div');
    searchPanel.className = 'site-search-panel';
    searchPanel.hidden = true;
    searchPanel.innerHTML = `
      <div class="site-search-backdrop" data-search-close></div>
      <div class="site-search-dialog" role="dialog" aria-modal="true" aria-labelledby="site-search-title">
        <div class="site-search-heading">
          <div><span>EXPLORE KREAMORN</span><h2 id="site-search-title">Search the site</h2></div>
          <button type="button" class="site-search-close" aria-label="Close search" data-search-close>&times;</button>
        </div>
        <label class="site-search-label" for="site-search-input">Search pages, services or support</label>
        <input id="site-search-input" class="site-search-input" type="search" autocomplete="off" placeholder="Try “loans”, “branches” or “contact”" />
        <div class="site-search-results" aria-live="polite"></div>
      </div>`;
    document.body.appendChild(searchPanel);
    const searchInput = searchPanel.querySelector('.site-search-input');
    const searchResults = searchPanel.querySelector('.site-search-results');

    const renderSearchResults = () => {
      const query = searchInput.value.trim().toLowerCase();
      const matches = searchPages.filter((page) => !query || `${page.title} ${page.description}`.toLowerCase().includes(query));
      searchResults.innerHTML = matches.length
        ? matches.map((page) => `<a class="site-search-result" href="${page.href}"><strong>${page.title}</strong><span>${page.description}</span></a>`).join('')
        : '<p class="site-search-empty">No matching pages found. Try a broader search.</p>';
    };

    const closeSearch = () => {
      searchPanel.hidden = true;
      searchButton.setAttribute('aria-expanded', 'false');
    };

    searchButton.setAttribute('aria-expanded', 'false');
    searchButton.addEventListener('click', () => {
      searchPanel.hidden = false;
      searchButton.setAttribute('aria-expanded', 'true');
      searchInput.value = '';
      renderSearchResults();
      window.requestAnimationFrame(() => searchInput.focus());
    });
    searchInput.addEventListener('input', renderSearchResults);
    searchPanel.querySelectorAll('[data-search-close]').forEach((element) => element.addEventListener('click', closeSearch));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !searchPanel.hidden) closeSearch();
    });
    renderSearchResults();
  }

  const hero = document.querySelector('.hero-section');
  const heroTitle = hero?.querySelector('.hero-copy h1');
  const heroDescription = hero?.querySelector('.hero-copy p');
  if (hero && heroTitle && heroDescription) {
    const heroSlides = [
      {
        image: 'images/salary-wages.png',
        title: 'Build today.<br>Grow with intention.',
        description: 'Responsible lending and trusted guidance for every stage of your financial journey.'
      },
      {
        image: 'images/loan-money.jpg',
        title: 'A sharper view<br>of your finances.',
        description: 'Flexible solutions, explained simply and shaped around your goals.'
      },
      {
        image: 'images/diverse-business-team.jpg',
        title: 'Build today.<br>Grow with intention.',
        description: 'Responsible lending and trusted guidance for every stage of your financial journey.'
      }
    ];

    const dots = document.createElement('div');
    dots.className = 'hero-dots';
    heroSlides.forEach((slide, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show slide ${index + 1}`);
      dot.addEventListener('click', () => showSlide(index));
      dots.appendChild(dot);
    });
    hero.appendChild(dots);

    let activeSlide = 0;
    let slideTimer;

    function showSlide(index) {
      activeSlide = (index + heroSlides.length) % heroSlides.length;
      const slide = heroSlides[activeSlide];
      hero.classList.add('is-changing');
      window.setTimeout(() => {
        hero.style.setProperty('--hero-image', `url("${slide.image}")`);
        heroTitle.innerHTML = slide.title;
        heroDescription.textContent = slide.description;
        hero.classList.remove('is-changing');
      }, 220);
      dots.querySelectorAll('button').forEach((dot, dotIndex) => {
        dot.classList.toggle('active', dotIndex === activeSlide);
      });
    }

    function restartTimer() {
      window.clearInterval(slideTimer);
      slideTimer = window.setInterval(() => showSlide(activeSlide + 1), 6500);
    }

    showSlide(0);
    restartTimer();
    hero.addEventListener('mouseenter', () => window.clearInterval(slideTimer));
    hero.addEventListener('mouseleave', restartTimer);
  }

  const newsContainer = document.querySelector('[data-live-news]');
  if (newsContainer) {
    const feeds = [
      { name: 'ZBC News', url: 'https://www.zbcnews.co.zw/feed/', home: 'https://www.zbcnews.co.zw/', hosts: ['www.zbcnews.co.zw'] },
      { name: 'NewsDay', url: 'https://www.newsday.co.zw/feed/', home: 'https://www.newsday.co.zw/', hosts: ['www.newsday.co.zw', 'newsday.co.zw'] },
      { name: "Farmer's Weekly SA", url: 'https://www.farmersweekly.co.za/feed/', home: 'https://www.farmersweekly.co.za/', hosts: ['www.farmersweekly.co.za'] }
    ];
    const status = document.querySelector('[data-news-status]');
    const filters = [...document.querySelectorAll('[data-news-filter]')];
    let headlines = [];
    let activeFilter = 'all';

    const readText = (item, selector) => item.querySelector(selector)?.textContent.trim() || '';
    const excerptFrom = (item) => {
      const description = readText(item, 'description, encoded');
      const text = new DOMParser().parseFromString(description, 'text/html').body.textContent || '';
      return text.replace(/\s+/g, ' ').trim().slice(0, 190);
    };
    const imageFrom = (item) => {
      const media = [...item.children].find((element) => element.localName === 'thumbnail')
        || [...item.children].find((element) => element.localName === 'content');
      const description = readText(item, 'description, encoded');
      const embeddedImage = new DOMParser().parseFromString(description, 'text/html').querySelector('img')?.getAttribute('src');
      try {
        const imageUrl = new URL(media?.getAttribute('url') || embeddedImage);
        return imageUrl.protocol === 'https:' ? imageUrl.href : '';
      } catch {
        return '';
      }
    };
    const imageFromArticle = async (headline) => {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 6500);
      try {
        const response = await fetch(headline.url, { signal: controller.signal, cache: 'force-cache' });
        if (!response.ok) return '';
        const document = new DOMParser().parseFromString(await response.text(), 'text/html');
        const image = document.querySelector('meta[property="og:image:secure_url"], meta[property="og:image"], meta[name="twitter:image"]')?.getAttribute('content');
        if (!image) return '';
        const imageUrl = new URL(image, headline.url);
        return imageUrl.protocol === 'https:' ? imageUrl.href : '';
      } catch {
        return '';
      } finally {
        window.clearTimeout(timeout);
      }
    };
    const headlineMatches = (headline, filter) => {
      const categoryText = headline.categories.join(' ').toLowerCase();
      const content = `${headline.title} ${categoryText}`.toLowerCase();
      const isAgriculture = /agri|farm|crop|livestock|food|maize|tobacco|cattle|irrigat|wheat|grain|poultry|dairy|sugar|fruit|potato|onion/.test(content);
      const isBusiness = /business|econom|finance|market|inflation|currency|industry|trade|investment|company|bank|price|profit|loan|funding/.test(content);
      if (filter === 'agriculture') return isAgriculture;
      if (filter === 'business') return isBusiness;
      return isAgriculture || isBusiness;
    };
    const topicImageFor = (headline) => {
      if (headlineMatches(headline, 'agriculture')) return { src: 'images/service-agriculture.jpg', label: 'Agriculture topic image' };
      if (headlineMatches(headline, 'business')) return { src: 'images/diverse-business-team.jpg', label: 'Business topic image' };
      return null;
    };

    const renderHeadlines = () => {
      const visible = headlines.filter((headline) => headlineMatches(headline, activeFilter)).slice(0, 8);
      newsContainer.replaceChildren();
      if (!visible.length) {
        const empty = document.createElement('p');
        empty.className = 'news-empty';
        empty.textContent = 'No matching headlines are available right now.';
        newsContainer.appendChild(empty);
        return;
      }
      visible.forEach((headline) => {
        const article = document.createElement('article');
        article.className = 'live-news-item';
        const imageLink = document.createElement('a');
        imageLink.className = 'live-news-image';
        imageLink.href = headline.url;
        imageLink.target = '_blank';
        imageLink.rel = 'noopener noreferrer';
        imageLink.setAttribute('aria-label', `Read: ${headline.title}`);
        const topicImage = !headline.image && topicImageFor(headline);
        const thumbnail = headline.image || topicImage?.src;
        if (thumbnail) {
          const image = document.createElement('img');
          image.src = thumbnail;
          image.alt = '';
          image.loading = 'lazy';
          image.addEventListener('error', () => {
            imageLink.classList.add('has-no-image');
            image.remove();
          }, { once: true });
          imageLink.appendChild(image);
          if (topicImage) imageLink.classList.add('has-topic-image');
        } else {
          imageLink.classList.add('has-no-image');
        }
        const imageLabel = document.createElement('span');
        imageLabel.textContent = topicImage?.label || headline.categories[0] || 'Regional update';
        imageLink.appendChild(imageLabel);
        const copy = document.createElement('div');
        copy.className = 'live-news-copy';
        const meta = document.createElement('div');
        meta.className = 'live-news-meta';
        const source = document.createElement('a');
        source.href = headline.sourceHome;
        source.target = '_blank';
        source.rel = 'noopener noreferrer';
        source.textContent = headline.source;
        const separator = document.createElement('span');
        separator.setAttribute('aria-hidden', 'true');
        separator.textContent = '/';
        const time = document.createElement('time');
        time.dateTime = headline.date.toISOString();
        time.textContent = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(headline.date);
        meta.append(source, separator, time);
        const title = document.createElement('h3');
        const link = document.createElement('a');
        link.href = headline.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = headline.title;
        title.appendChild(link);
        const summary = document.createElement('p');
        summary.textContent = headline.summary || 'Read the latest report from this regional publisher.';
        copy.append(meta, title, summary);
        article.append(imageLink, copy);
        newsContainer.appendChild(article);
      });
    };

    const loadHeadlines = async () => {
      status.textContent = 'Fetching the latest regional headlines…';
      const results = await Promise.allSettled(feeds.map(async (feed) => {
        const response = await fetch(feed.url, { cache: 'no-store' });
        if (!response.ok) throw new Error(`${feed.name} returned ${response.status}`);
        let xmlText = await response.text();
        let mediaNamespaceFound = false;
        xmlText = xmlText.replace(/(\s+xmlns:media="[^"]*")/g, (namespace) => {
          if (mediaNamespaceFound) return '';
          mediaNamespaceFound = true;
          return namespace;
        });
        const xml = new DOMParser().parseFromString(xmlText.trimStart(), 'text/xml');
        if (xml.querySelector('parsererror')) throw new Error(`${feed.name} returned invalid RSS`);
        return [...xml.querySelectorAll('item')].map((item) => {
          const articleUrl = readText(item, 'link');
          let parsedUrl;
          try { parsedUrl = new URL(articleUrl); } catch { return null; }
          if (parsedUrl.protocol !== 'https:' || !feed.hosts.includes(parsedUrl.hostname)) return null;
          const date = new Date(readText(item, 'pubDate'));
          return {
            source: feed.name,
            sourceHome: feed.home,
            title: readText(item, 'title'),
            url: parsedUrl.href,
            date: Number.isNaN(date.getTime()) ? new Date() : date,
            categories: [...item.querySelectorAll('category')].map((category) => category.textContent.trim()),
            image: imageFrom(item),
            summary: excerptFrom(item)
          };
        }).filter((headline) => headline?.title);
      }));
      headlines = results.flatMap((result) => result.status === 'fulfilled' ? result.value : []);
      headlines.sort((first, second) => second.date - first.date);
      renderHeadlines();
      const missingImages = headlines
        .filter((headline) => !headline.image && headlineMatches(headline, 'all'))
        .slice(0, 12);
      if (missingImages.length) {
        status.textContent = 'Looking for publisher story images…';
        await Promise.all(missingImages.map(async (headline) => {
          headline.image = await imageFromArticle(headline);
        }));
        renderHeadlines();
      }
      const failedCount = results.filter((result) => result.status === 'rejected').length;
      status.textContent = headlines.length
        ? `Updated ${new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date())}${failedCount ? `; ${failedCount} source${failedCount === 1 ? '' : 's'} unavailable` : ''}.`
        : 'Headlines could not be loaded. Check your connection and refresh to try again.';
    };

    filters.forEach((button) => {
      button.addEventListener('click', () => {
        activeFilter = button.dataset.newsFilter;
        filters.forEach((filterButton) => {
          const selected = filterButton === button;
          filterButton.classList.toggle('is-active', selected);
          filterButton.setAttribute('aria-pressed', String(selected));
        });
        renderHeadlines();
      });
    });
    document.querySelector('[data-news-refresh]')?.addEventListener('click', loadHeadlines);
    loadHeadlines();
    window.setInterval(() => {
      if (!document.hidden) loadHeadlines();
    }, 5 * 60 * 1000);
  }

  const forms = document.querySelectorAll('form');
  forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      if (button) {
        const original = button.textContent;
        button.textContent = 'Submitted';
        button.disabled = true;
        setTimeout(() => {
          button.textContent = original;
          button.disabled = false;
          form.reset();
        }, 1800);
      }
    });
  });

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const statsBand = document.querySelector('.stats-band');
  if (statsBand) {
    const counters = [...statsBand.querySelectorAll('.stats-grid > div:nth-child(2) strong, .stats-grid > div:nth-child(3) strong, .stats-grid > div:nth-child(4) strong')];
    const animateCounters = () => {
      counters.forEach((counter) => {
        const target = Number(counter.firstChild.textContent.trim());
        if (!Number.isFinite(target)) return;
        if (motionQuery.matches) {
          counter.firstChild.textContent = String(target);
          return;
        }
        const start = performance.now();
        const duration = 1300;
        const update = (time) => {
          const progress = Math.min((time - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.firstChild.textContent = String(Math.round(target * eased));
          if (progress < 1) window.requestAnimationFrame(update);
        };
        counter.firstChild.textContent = '0';
        window.requestAnimationFrame(update);
      });
    };
    if ('IntersectionObserver' in window) {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          animateCounters();
          observer.disconnect();
        }
      }, { threshold: 0.35 });
      counterObserver.observe(statsBand);
    } else {
      animateCounters();
    }
  }
  if (statsBand) {
    statsBand.addEventListener('pointermove', (event) => {
      const rect = statsBand.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      statsBand.style.setProperty('--texture-x', `${x}px`);
      statsBand.style.setProperty('--texture-y', `${y}px`);
      statsBand.querySelectorAll('.stats-grid > div').forEach((item) => {
        const itemRect = item.getBoundingClientRect();
        const itemX = event.clientX - (itemRect.left + itemRect.width / 2);
        const itemY = event.clientY - (itemRect.top + itemRect.height / 2);
        item.style.setProperty('--item-shift-x', `${Math.max(-5, Math.min(5, itemX / 35))}px`);
        item.style.setProperty('--item-shift-y', `${Math.max(-3, Math.min(3, itemY / 35))}px`);
      });
      statsBand.classList.add('texture-active');
    });
    statsBand.addEventListener('pointerleave', () => {
      statsBand.classList.remove('texture-active');
      statsBand.querySelectorAll('.stats-grid > div').forEach((item) => {
        item.style.removeProperty('--item-shift-x');
        item.style.removeProperty('--item-shift-y');
      });
    });
  }

  if (!motionQuery.matches) {
    const tiltTargets = document.querySelectorAll('.feature-box, .service-card, .profile-card');
    tiltTargets.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -3;
        const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 3;
        card.style.transform = `translateY(-7px) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    const hero = document.querySelector('.hero-section');
    if (hero) {
      window.addEventListener('scroll', () => {
        const offset = Math.min(window.scrollY * 0.08, 32);
        hero.style.setProperty('--hero-shift', `${offset}px`);
      }, { passive: true });
    }
  }

  const mobileFeatureGrid = document.querySelector('.quick-features .three-col');
  if (mobileFeatureGrid) {
    const applyFinalMobileFeatureLayout = () => {
      const isMobile = window.matchMedia('(max-width: 700px)').matches;
      mobileFeatureGrid.style.setProperty('grid-template-columns', isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', 'important');
      mobileFeatureGrid.style.setProperty('gap', isMobile ? '14px' : '1px', 'important');
      mobileFeatureGrid.querySelectorAll('.feature-box').forEach((box) => {
        box.style.setProperty('display', 'flex', 'important');
        box.style.setProperty('flex-direction', 'column', 'important');
        box.style.setProperty('grid-template-columns', 'none', 'important');
        box.style.setProperty('width', '100%', 'important');
        box.style.setProperty('min-height', isMobile ? '0' : '360px', 'important');
      });
    };
    applyFinalMobileFeatureLayout();
    window.addEventListener('resize', applyFinalMobileFeatureLayout);
  }
});
