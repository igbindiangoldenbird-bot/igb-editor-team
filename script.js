/* ==========================================================================
   IGB EDITOR TEAM — Interactive Scripts
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Header Scroll Elevation */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (window.scrollY > 36) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 2. Mobile Navigation Drawer */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const closeMobileMenu = () => {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* 3. Services Accordion */
  const serviceRows = document.querySelectorAll('.service-row');

  const syncPanelHeight = (row) => {
    const panel = row.querySelector('.service-panel');
    if (row.classList.contains('open')) {
      panel.style.maxHeight = panel.scrollHeight + 'px';
    } else {
      panel.style.maxHeight = '0px';
    }
  };

  serviceRows.forEach((row) => {
    syncPanelHeight(row);
    const trigger = row.querySelector('.service-trigger');
    trigger.addEventListener('click', () => {
      const wasOpen = row.classList.contains('open');
      serviceRows.forEach((r) => {
        r.classList.remove('open');
        r.querySelector('.service-trigger').setAttribute('aria-expanded', 'false');
        syncPanelHeight(r);
      });
      if (!wasOpen) {
        row.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
        syncPanelHeight(row);
      }
    });
  });

  window.addEventListener('resize', () => {
    serviceRows.forEach(syncPanelHeight);
  });

  /* 4. Portfolio Category Filter */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      workCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* 5. Project Showcase Modal */
  const projectData = {
    chronograph: {
      category: 'Commercial Ad',
      title: 'Chronograph Product Film',
      img: 'assets/commercial-ad.jpg',
      alt: 'Luxury Chronograph Product Commercial Edit',
      deliverables: '60s Hero Film + 15s/30s Ad Cuts',
      tools: 'Premiere Pro, After Effects, DaVinci Resolve',
      tat: '48 Hours',
      serviceValue: 'Commercial Ads & Motion Graphics',
      desc: 'Precision beat-synced cuts, micro speed ramps, layered foley & atmospheric sound design, and a clean warm-tungsten commercial color grade built for luxury product launches and paid social ads.'
    },
    sneaker: {
      category: 'Short-Form & Paid Ads',
      title: 'Athletic Campaign Reel Batch',
      img: 'assets/reels-motion.jpg',
      alt: 'High-Energy Sneaker Performance Ad & Reels Cut',
      deliverables: '20 Vertical Reels (9:16) + 3 Hook Variants',
      tools: 'Premiere Pro, After Effects, Audition',
      tat: '24 Hours / Batch',
      serviceValue: 'Reels, Shorts & UGC Ads',
      desc: 'Built to maximize 3-second hold rate and conversion on Instagram Reels, YouTube Shorts, and Meta Ads. Includes kinetic callouts, rhythmic transitions, crisp captions, and A/B opening hooks.'
    },
    podcast: {
      category: 'YouTube & Podcast',
      title: 'Founder Studio Podcast',
      img: 'assets/podcast-youtube.jpg',
      alt: 'Multi-Cam Studio Podcast & YouTube Post-Production',
      deliverables: 'Full 45-min Episode + 15 Viral Clips',
      tools: 'Premiere Pro, Audition, DaVinci Resolve',
      tat: '24–48 Hours',
      serviceValue: 'Multi-Cam Podcasts',
      desc: 'Smooth 3-camera switching, broadcast-level noise cleanup & vocal EQ, matched skin tones across cameras, retention teaser intro, and vertical highlight clips formatted for every platform.'
    },
    wedding: {
      category: 'Wedding & Events',
      title: 'Twilight Courtyard Wedding',
      img: 'assets/wedding-cinema.jpg',
      alt: 'Destination Wedding Cinematic Highlight Film',
      deliverables: '60s Teaser + 6-min Highlight + Full Film',
      tools: 'Premiere Pro, DaVinci Resolve, Lightroom',
      tat: '3–5 Business Days',
      serviceValue: 'Wedding Films & Events',
      desc: 'Overflow editing designed for busy wedding studios. Emotional story arc built around speeches and vows, clean licensed music transitions, and consistent cinematic warm film emulation.'
    },
    villa: {
      category: 'Real Estate & Architecture',
      title: 'Horizon Villa Showcase',
      img: 'assets/realestate-villa.jpg',
      alt: 'Luxury Villa Twilight Real Estate Film Edit',
      deliverables: '90s Walkthrough + Drone Teaser Reel',
      tools: 'Premiere Pro, After Effects, DaVinci Resolve',
      tat: '36–48 Hours',
      serviceValue: 'Commercial Ads & Motion Graphics',
      desc: 'Ultra-smooth speed ramping across gimbal and drone shots, balanced daylight-to-twilight color grade, subtle tracked property callouts, and refined ambient soundscapes.'
    },
    suite: {
      category: 'White-Label Finishing',
      title: 'Agency Finishing & Color Suite',
      img: 'assets/hero-suite.jpg',
      alt: 'Color Grading & Finishing Pipeline for Agencies',
      deliverables: 'Bulk Monthly Retainer (60–200+ Assets)',
      tools: 'DaVinci Resolve, Premiere Pro, Frame.io',
      tat: '24–48 Hours',
      serviceValue: 'All-In-One White-Label Team',
      desc: 'Dedicated post-production pod embedded silently behind your agency brand. Includes account management, multi-stage QC, custom LUT adherence, and strict NDA confidentiality.'
    }
  };

  const modal = document.getElementById('project-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCat = document.getElementById('modal-cat');
  const modalTitle = document.getElementById('modal-title');
  const modalDeliverables = document.getElementById('modal-deliverables');
  const modalTools = document.getElementById('modal-tools');
  const modalTat = document.getElementById('modal-tat');
  const modalDesc = document.getElementById('modal-desc');
  const modalCta = document.getElementById('modal-cta');
  const serviceSelect = document.getElementById('service-needed');
  const volumeInput = document.getElementById('monthly-volume');

  let activeProject = null;

  const openModal = (key) => {
    const item = projectData[key];
    if (!item) return;
    activeProject = item;
    modalImg.src = item.img;
    modalImg.alt = item.alt;
    modalCat.textContent = item.category;
    modalTitle.textContent = item.title;
    modalDeliverables.textContent = item.deliverables;
    modalTools.textContent = item.tools;
    modalTat.textContent = item.tat;
    modalDesc.textContent = item.desc;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  workCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-dismiss').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  modalCta.addEventListener('click', () => {
    if (activeProject && serviceSelect) {
      serviceSelect.value = activeProject.serviceValue;
    }
    closeModal();
  });

  /* 6. Currency Toggle (USD / INR) */
  const currencyBtns = document.querySelectorAll('.currency-btn');
  const priceEls = document.querySelectorAll('.plan-price');

  currencyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const currency = btn.dataset.currency;
      currencyBtns.forEach((b) => b.classList.toggle('active', b === btn));
      priceEls.forEach((el) => {
        el.textContent = currency === 'INR' ? el.dataset.inr : el.dataset.usd;
      });
    });
  });

  /* 7. Plan Selection Pre-fill */
  document.querySelectorAll('.select-plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (volumeInput) {
        volumeInput.value = 'Interested in: ' + btn.dataset.plan;
      }
    });
  });

  /* 8. Inquiry Form Validation + Copyable Summary */
  const form = document.getElementById('inquiry-form');
  const formError = document.getElementById('form-error');
  const formSuccess = document.getElementById('form-success');
  const summaryBox = document.getElementById('summary-box');
  const copyBtn = document.getElementById('copy-summary-btn');
  const resetBtn = document.getElementById('reset-form-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('client-name').value.trim();
    const contact = document.getElementById('client-contact').value.trim();
    const type = document.getElementById('client-type').value;
    const service = document.getElementById('service-needed').value;
    const volume = volumeInput.value.trim() || 'To be discussed';
    const brief = document.getElementById('project-brief').value.trim() || 'Free test edit / portfolio review';

    if (!name || !contact) {
      formError.textContent = 'Please enter your name and email or WhatsApp number.';
      return;
    }

    formError.textContent = '';

    const summaryText = [
      'NEW INQUIRY — IGB EDITOR TEAM',
      '--------------------------------',
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Client Type: ${type}`,
      `Service Needed: ${service}`,
      `Volume / Plan: ${volume}`,
      `Details / Link: ${brief}`
    ].join('\n');

    summaryBox.textContent = summaryText;
    form.style.display = 'none';
    formSuccess.classList.add('visible');
  });

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(summaryBox.textContent);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = 'Copy Summary';
      }, 2200);
    } catch {
      copyBtn.textContent = 'Select & Copy Manually';
    }
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    formSuccess.classList.remove('visible');
    form.style.display = '';
  });

  /* 9. Subtle Scroll Reveal */
  const revealItems = document.querySelectorAll('.reveal');
  const revealVisibleInOrAboveViewport = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealItems.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 80) {
        el.classList.add('visible');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
    revealVisibleInOrAboveViewport();
    window.addEventListener('scroll', revealVisibleInOrAboveViewport, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(revealVisibleInOrAboveViewport, 60));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }
})();
