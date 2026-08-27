/**
 * Dr. Shalini Reddy - Portfolio & Shalini Eye Hospital Interactive Script
 * Author: Antigravity AI
 * Description: Implements high-performance scroll animations, responsive navigation interactions,
 *              interactive 40-services master-detail portal, flatpickr date picker,
 *              clinical photo lightbox, and dynamic multi-branch appointment scheduler.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ---------------------------------------------------------
  // 1. Initialize Lucide Icons
  // ---------------------------------------------------------
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Show the charitable hospital announcement after the initial page paint.
  const charitableHospitalPopup = document.getElementById('charitable-hospital-popup');
  const charitableHospitalClose = charitableHospitalPopup?.querySelector('.charitable-hospital-close');
  const closeCharitableHospitalPopup = () => {
    charitableHospitalPopup?.classList.remove('active');
  };

  if (charitableHospitalPopup) {
    setTimeout(() => {
      charitableHospitalPopup.classList.add('active');
    }, 700);

    charitableHospitalClose?.addEventListener('click', closeCharitableHospitalPopup);
    charitableHospitalPopup.addEventListener('click', (event) => {
      if (event.target === charitableHospitalPopup) {
        closeCharitableHospitalPopup();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeCharitableHospitalPopup();
      }
    });
  }

  // ---------------------------------------------------------
  // 1a. Fast Hero Title Typewriter & Smooth Counting Stats
  // ---------------------------------------------------------
  const heroTypewriter = document.getElementById('hero-typewriter');
  if (heroTypewriter) {
    const heroPrefix = 'Precision Eye Care with ';
    const heroGradient = 'Clarity & Compassion';
    let currentIndex = 0;
    const fullLength = heroPrefix.length + heroGradient.length;
    const typingSpeed = 16; // Fast & snappy 16ms per character (~550ms total)

    heroTypewriter.innerHTML = '<span class="typewriter-cursor">|</span>';

    const typeFast = () => {
      currentIndex += 1;
      if (currentIndex <= heroPrefix.length) {
        heroTypewriter.innerHTML = `${heroPrefix.slice(0, currentIndex)}<span class="typewriter-cursor">|</span>`;
      } else {
        const gradientProgress = currentIndex - heroPrefix.length;
        heroTypewriter.innerHTML = `${heroPrefix}<span class="gradient-text">${heroGradient.slice(0, gradientProgress)}</span><span class="typewriter-cursor">|</span>`;
      }

      if (currentIndex < fullLength) {
        setTimeout(typeFast, typingSpeed);
      } else {
        // Typing finished: render clean gradient title without cursor
        heroTypewriter.innerHTML = `${heroPrefix}<span class="gradient-text">${heroGradient}</span>`;

        // Smoothly reveal hero description immediately after typewriter
        const heroDesc = document.querySelector('.hero-desc');
        if (heroDesc) {
          heroDesc.classList.add('visible');
        }
      }
    };

    setTimeout(typeFast, 50);
  } else {
    // Fallback if typewriter is absent
    const heroDesc = document.querySelector('.hero-desc');
    if (heroDesc) {
      heroDesc.classList.add('visible');
    }
  }

  // Smooth Numeric Counting Engine
  const animateCounter = (el) => {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const isComma = el.getAttribute('data-format') === 'comma';
    const duration = 1600; // ms
    let startTime = null;

    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth quartic deceleration curve
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.floor(easeProgress * target);

      const displayVal = isComma ? currentVal.toLocaleString('en-IN') : currentVal;
      el.textContent = `${prefix}${displayVal}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        const finalVal = isComma ? target.toLocaleString('en-IN') : target;
        el.textContent = `${prefix}${finalVal}${suffix}`;
      }
    };

    requestAnimationFrame(updateCount);
  };

  // Trigger Hero counters immediately on load
  const heroCounters = document.querySelectorAll('.hero-quick-stats .counter-anim');
  heroCounters.forEach(counter => {
    animateCounter(counter);
  });

  // Intersection Observer for other counters on the page
  const sectionCounters = document.querySelectorAll('.counter-anim:not(.hero-quick-stats .counter-anim)');
  if (sectionCounters.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    sectionCounters.forEach(counter => counterObserver.observe(counter));
  } else {
    sectionCounters.forEach(counter => animateCounter(counter));
  }
  // ---------------------------------------------------------
  // 1b. Grand Launch Ellipse Pop-Up on Scroll
  // ---------------------------------------------------------
  const openingEllipse = document.querySelector('.hospital-opening-ellipse');
  if (openingEllipse && 'IntersectionObserver' in window) {
    const ellipseObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('ellipse-popped');
          ellipseObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });
    ellipseObserver.observe(openingEllipse);
  } else if (openingEllipse) {
    openingEllipse.classList.add('ellipse-popped');
  }

  // ---------------------------------------------------------
  // 1c. Randomized Dynamic Sliding for Motto, Vision & Mission Cards on Scroll
  // ---------------------------------------------------------
  const slideVariants = [
    'slide-variant-left',
    'slide-variant-right',
    'slide-variant-bottom-left',
    'slide-variant-bottom-right',
    'slide-variant-top-left',
    'slide-variant-top-right',
    'slide-variant-bottom'
  ];

  const randomSlideCards = Array.from(document.querySelectorAll('.random-slide-card'));
  const shuffledVariants = [...slideVariants].sort(() => Math.random() - 0.5);

  randomSlideCards.forEach((card, index) => {
    const variantClass = shuffledVariants[index % shuffledVariants.length];
    card.classList.add(variantClass);
  });

  if (randomSlideCards.length > 0 && 'IntersectionObserver' in window) {
    const slideCardsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('slide-active');
          }, idx * 80);
          slideCardsObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px 60px 0px'
    });

    randomSlideCards.forEach(card => slideCardsObserver.observe(card));
  } else {
    randomSlideCards.forEach(card => card.classList.add('slide-active'));
  }

  // ---------------------------------------------------------
  // 1d. Signature Treatment Pills Randomized Left/Right Sliding on Scroll
  // ---------------------------------------------------------
  const signaturePills = Array.from(document.querySelectorAll('.signature-floating-pill'));

  // Assign randomized left vs right sliding variants with rich dynamic angles
  signaturePills.forEach((pill, index) => {
    const isLeft = index % 2 === 0;
    const isFar = Math.random() > 0.45;
    const isVerticalTilt = Math.random() > 0.7;
    let variant;

    if (isLeft) {
      variant = isVerticalTilt ? 'pill-slide-top-left' : (isFar ? 'pill-slide-far-left' : 'pill-slide-left');
    } else {
      variant = isVerticalTilt ? 'pill-slide-top-right' : (isFar ? 'pill-slide-far-right' : 'pill-slide-right');
    }
    pill.classList.add(variant);
  });

  const signatureCloud = document.querySelector('.signature-pill-cloud');
  if (signatureCloud && 'IntersectionObserver' in window) {
    const signatureObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          signaturePills.forEach((pill, idx) => {
            setTimeout(() => {
              pill.classList.add('pill-revealed');
            }, idx * 75 + Math.floor(Math.random() * 40));
          });
          signatureObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    signatureObserver.observe(signatureCloud);
  } else {
    signaturePills.forEach(pill => pill.classList.add('pill-revealed'));
  }

  // ---------------------------------------------------------
  // 1b. Word Reveal Animation for About Section
  // ---------------------------------------------------------
  const wordRevealElements = document.querySelectorAll(
    '.section-title, .bio-lead, .bio-paragraphs p, .comprehensive-scope-text, .practice-philosophy-text, .mission-statement-text, .specialized-care-text, .specialized-care-text-2'
  );

  const wrapWordsInSpans = (element) => {
    const text = element.textContent;
    const words = text.split(' ');
    element.innerHTML = '';

    words.forEach((word, index) => {
      const span = document.createElement('span');
      span.className = `word-reveal delay-word-${index % 50}`;
      span.textContent = word;
      element.appendChild(span);

      if (index < words.length - 1) {
        element.appendChild(document.createTextNode(' '));
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const aboutSection = document.querySelector('.about-bio');
    const comprehensiveBox = document.querySelector('.comprehensive-scope-box');
    const practicePhilosophyBox = document.querySelector('.practice-philosophy-box');

    if (aboutSection) {
      const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            wordRevealElements.forEach(el => {
              if (el.closest('.about-bio')) {
                wrapWordsInSpans(el);
              }
            });
            aboutObserver.unobserve(aboutSection);
          }
        });
      }, {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
      });

      aboutObserver.observe(aboutSection);
    }

    if (comprehensiveBox) {
      const scopeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const scopeText = entry.target.querySelector('.comprehensive-scope-text');
            if (scopeText) {
              wrapWordsInSpans(scopeText);
            }
            scopeObserver.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
      });

      scopeObserver.observe(comprehensiveBox);
    }

    if (practicePhilosophyBox) {
      const philosophyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const philosophyText = entry.target.querySelector('.practice-philosophy-text');
            if (philosophyText) {
              wrapWordsInSpans(philosophyText);
            }
            philosophyObserver.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
      });

      philosophyObserver.observe(practicePhilosophyBox);
    }

    const specializedCareBox = document.querySelector('.specialized-care-box');
    if (specializedCareBox) {
      const specializedObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const careTexts = entry.target.querySelectorAll('.specialized-care-text, .specialized-care-text-2');
            careTexts.forEach(careText => {
              wrapWordsInSpans(careText);
            });
            specializedObserver.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.15
      });

      specializedObserver.observe(specializedCareBox);
    }
  }

  // ---------------------------------------------------------
  // 2. Dynamic Navbar Scroll Effect
  // ---------------------------------------------------------
  const navbar = document.getElementById('main-navbar');

  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  handleScroll();
  window.addEventListener('scroll', handleScroll);

  // ---------------------------------------------------------
  // 3. Mobile Menu Drawer Toggle
  // ---------------------------------------------------------
  const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-menu-drawer');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  const toggleMobileMenu = () => {
    const isOpen = mobileDrawer.classList.contains('open');

    if (isOpen) {
      mobileDrawer.classList.remove('open');
      iconClose.classList.add('hidden');
      iconMenu.classList.remove('hidden');
      document.body.style.overflow = '';
    } else {
      mobileDrawer.classList.add('open');
      iconMenu.classList.add('hidden');
      iconClose.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  };

  if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener('click', toggleMobileMenu);
  }

  const drawerLinks = document.querySelectorAll('.drawer-link, .btn-appointment-mobile');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      iconClose.classList.add('hidden');
      iconMenu.classList.remove('hidden');
      document.body.style.overflow = '';
    });
  });

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  // ---------------------------------------------------------
  // 3a. Specialized Section Card Elements
  // ---------------------------------------------------------
  const surgicalCards = Array.from(document.querySelectorAll('.expertise-section .surgical-card, .surgical-card, .surgical-card-lux, .expertise-card'));
  const iolCards = Array.from(document.querySelectorAll('.iol-clean-card'));
  const phacoStepCards = Array.from(document.querySelectorAll('.phaco-step-card'));
  const aboutPillarCards = Array.from(document.querySelectorAll('.about-pillar-card'));
  const galleryCards = Array.from(document.querySelectorAll('.clinical-gallery-card'));
  const reelCards = Array.from(document.querySelectorAll('.insta-reel-card'));
  const locationCards = Array.from(document.querySelectorAll('.location-card-free'));
  const faqCards = Array.from(document.querySelectorAll('.faq-accordion-item'));
  const publicationCards = Array.from(document.querySelectorAll('.publication-item-card, .book-card'));

  // Assign directional slide classes for Areas of Expertise
  surgicalCards.forEach((card, index) => {
    const isLeft = index % 2 === 0;
    const isFar = Math.random() > 0.5;
    const variant = isLeft
      ? (isFar ? 'expertise-slide-far-left' : 'expertise-slide-left')
      : (isFar ? 'expertise-slide-far-right' : 'expertise-slide-right');
    card.classList.add(variant);
  });

  phacoStepCards.forEach((card, index) => {
    const isLeft = index % 2 === 0;
    card.classList.add(isLeft ? 'step-slide-left' : 'step-slide-right');
  });

  iolCards.forEach((card, index) => {
    const isLeft = index % 2 === 0;
    card.classList.add(isLeft ? 'service-slide-left' : 'service-slide-right');
  });

  galleryCards.forEach((card, index) => {
    card.classList.add(index % 2 === 0 ? 'training-slide-left' : 'training-slide-right');
  });

  reelCards.forEach((card, index) => {
    card.classList.add(index % 2 === 0 ? 'reel-slide-left' : 'reel-slide-right');
  });

  locationCards.forEach((card, index) => {
    const isLeft = index % 2 === 0;
    card.classList.add(isLeft ? 'location-slide-left' : 'location-slide-right');
  });

  faqCards.forEach((card, index) => {
    const isLeft = index % 2 === 0;
    const variant = isLeft ? 'faq-slide-left' : 'faq-slide-right';
    card.classList.add(variant);
  });

  const allProcedureChips = Array.from(document.querySelectorAll('.surgical-metric-badge, .phaco-floating-badge, .surgical-highlight-item, .iol-clean-list li, .clinical-gallery-pill, .surgical-category-tag'));
  allProcedureChips.forEach((chip, index) => {
    const isLeft = index % 2 === 0;
    const isFar = Math.random() > 0.5;
    const variant = isLeft
      ? (isFar ? 'chip-slide-far-left' : 'chip-slide-left')
      : (isFar ? 'chip-slide-far-right' : 'chip-slide-right');
    chip.classList.add(variant);
  });

  const triggerCardContentPopup = (card) => {
    const chips = Array.from(card.querySelectorAll('.surgical-metric-badge, .phaco-floating-badge, .surgical-highlight-item, .iol-clean-list li, .clinical-gallery-pill, .surgical-category-tag'));
    card.classList.add('content-popped');

    chips.forEach((chip, index) => {
      setTimeout(() => {
        chip.classList.add('chip-popped');
      }, 400 + index * 45);
    });
  };

  // ---------------------------------------------------------
  // 3b. Staggered Section Reveal Sequences
  // ---------------------------------------------------------
  const revealSurgicalCards = async () => {
    const shuffledCards = [...surgicalCards].sort(() => Math.random() - 0.5);
    await wait(140);
    for (let i = 0; i < shuffledCards.length; i++) {
      const card = shuffledCards[i];
      card.classList.add('revealed', 'active', 'is-visible', 'card-slide-revealed');
      triggerCardContentPopup(card);
      await wait(Math.floor(Math.random() * 80) + 140);
    }
  };

  const revealPhacoSteps = async () => {
    await wait(120);
    for (let i = 0; i < phacoStepCards.length; i++) {
      const card = phacoStepCards[i];
      card.classList.add('revealed', 'active', 'is-visible', 'card-slide-revealed');
      await wait(140);
    }
  };

  const revealIolCards = async () => {
    await wait(120);
    for (let i = 0; i < iolCards.length; i++) {
      const card = iolCards[i];
      card.classList.add('revealed', 'active', 'is-visible', 'card-slide-revealed');
      triggerCardContentPopup(card);
      await wait(130);
    }
  };

  const revealGalleryCards = async () => {
    await wait(120);
    for (let i = 0; i < galleryCards.length; i++) {
      const card = galleryCards[i];
      card.classList.add('revealed', 'active', 'is-visible', 'card-slide-revealed');
      triggerCardContentPopup(card);
      await wait(140);
    }
  };

  const revealReelCards = async () => {
    await wait(120);
    for (let i = 0; i < reelCards.length; i++) {
      const card = reelCards[i];
      card.classList.add('revealed', 'active', 'is-visible', 'card-slide-revealed');
      await wait(150);
    }
  };

  const revealLocationCards = async () => {
    await wait(120);
    for (let i = 0; i < locationCards.length; i++) {
      const card = locationCards[i];
      card.classList.add('revealed', 'active', 'is-visible', 'card-slide-revealed');
      await wait(140);
    }
  };

  const revealPublicationCards = async () => {
    await wait(120);
    for (let i = 0; i < publicationCards.length; i++) {
      const card = publicationCards[i];
      card.classList.add('revealed', 'active', 'is-visible', 'card-slide-revealed');
      await wait(140);
    }
  };

  // ---------------------------------------------------------
  // 3c. Philosophy Words Sequential Word Reveal
  // ---------------------------------------------------------
  const revealPhilosophyWords = async () => {
    const philosophyWords = Array.from(document.querySelectorAll('.philosophy-word'));
    await wait(180);
    for (let i = 0; i < philosophyWords.length; i += 1) {
      philosophyWords[i].classList.add('revealed');
      await wait(55);
    }
  };

  // ---------------------------------------------------------
  // 3d. Word-by-Word Slide Reveal for Editorial Bio, Scope, Quotes & Paragraphs
  // ---------------------------------------------------------
  const bioParagraphs = document.querySelectorAll(
    '.about-editorial-p, .about-editorial-lead, .about-motto-text, .about-vm-text, .philosophy-text, .section-subtitle, .phaco-hero-lead, .phaco-showcase-desc, .about-pillar-desc, .publication-desc, .book-desc, .testimonial-quote'
  );
  bioParagraphs.forEach(paragraph => {
    const quoteMark = paragraph.querySelector('.quote-mark');
    const quoteHTML = quoteMark ? quoteMark.outerHTML : '';
    const textWithoutQuote = paragraph.textContent.replace('“', '').replace('”', '').trim();
    const words = textWithoutQuote.split(/\s+/);

    if (words.length > 2) {
      paragraph.innerHTML = quoteHTML + words.map(word => `<span class="bio-word">${word}</span>`).join(' ');
    }
  });

  const revealBioWords = async (container) => {
    const words = Array.from(container.querySelectorAll('.bio-word'));
    if (!words.length) return;

    await wait(120);
    for (let i = 0; i < words.length; i += 1) {
      words[i].classList.add('word-revealed');
      await wait(16);
    }
  };

  const bioContainers = document.querySelectorAll(
    '.about-editorial-p, .about-editorial-lead, .about-motto-text, .about-vm-text, .philosophy-text, .section-subtitle, .phaco-hero-lead, .phaco-showcase-desc, .about-pillar-desc, .publication-desc, .book-desc, .testimonial-quote'
  );
  if ('IntersectionObserver' in window) {
    const bioObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealBioWords(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -30px 0px', threshold: 0.12 });

    bioContainers.forEach(container => bioObserver.observe(container));
  } else {
    bioContainers.forEach(container => {
      revealBioWords(container);
    });
  }

  setTimeout(() => {
    bioContainers.forEach(container => {
      revealBioWords(container);
    });
  }, 900);





  // ---------------------------------------------------------
  // 5b. Timeline Section Sequential Animation (Academic Milestones)
  // ---------------------------------------------------------
  const timelineSection = document.querySelector('.about-timeline');
  if (timelineSection) {
    const timelineWrapper = timelineSection.querySelector('.timeline-wrapper');
    const timelineItems = Array.from(timelineSection.querySelectorAll('.timeline-item'));

    const getDotCenterOffset = marker => {
      const wrapperRect = timelineWrapper.getBoundingClientRect();
      const markerRect = marker.getBoundingClientRect();
      return markerRect.top + markerRect.height / 2 - wrapperRect.top;
    };

    const animateTimeline = async () => {
      timelineSection.classList.add('timeline-animation-start');
      timelineSection.classList.add('revealed');
      timelineSection.classList.add('active');
      await wait(500);

      if (timelineItems.length > 0 && timelineWrapper) {
        const firstMarker = timelineItems[0].querySelector('.timeline-marker');
        if (firstMarker) {
          const startOffset = getDotCenterOffset(firstMarker);
          timelineWrapper.style.setProperty('--timeline-line-top', `${startOffset}px`);
          timelineWrapper.style.setProperty('--timeline-progress-height', '0px');

          for (let index = 0; index < timelineItems.length; index += 1) {
            const item = timelineItems[index];
            item.classList.add('active');
            item.classList.add('line-grown');
            await wait(250);

            await wait(450);
            if (index < timelineItems.length - 1) {
              const nextMarker = timelineItems[index + 1].querySelector('.timeline-marker');
              if (nextMarker) {
                const nextDotOffset = getDotCenterOffset(nextMarker);
                const progressHeight = nextDotOffset - startOffset;
                timelineWrapper.style.setProperty('--timeline-progress-height', `${progressHeight}px`);
                await wait(400);
              }
            }
          }
        }
      }
    };

    if ('IntersectionObserver' in window) {
      const timelineObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateTimeline();
            observer.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        threshold: 0.15
      });

      timelineObserver.observe(timelineSection);
    } else {
      animateTimeline();
    }
  }

  // ---------------------------------------------------------
  // 6. Section Specific Scroll Observers
  // ---------------------------------------------------------
  const expertiseSection = document.querySelector('#expertise, .expertise-section');
  if (expertiseSection && 'IntersectionObserver' in window) {
    const expObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealSurgicalCards();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    expObs.observe(expertiseSection);
  }

  const phacoStepsGrid = document.querySelector('.phaco-steps-grid, .phaco-roadmap-wrapper');
  if (phacoStepsGrid && 'IntersectionObserver' in window) {
    const stepObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealPhacoSteps();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    stepObs.observe(phacoStepsGrid);
  }

  const iolCleanGrid = document.querySelector('.iol-clean-grid, .phaco-iol-section');
  if (iolCleanGrid && 'IntersectionObserver' in window) {
    const iolObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealIolCards();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    iolObs.observe(iolCleanGrid);
  }

  const galleryGrid = document.querySelector('.clinical-gallery-grid, #procedures');
  if (galleryGrid && 'IntersectionObserver' in window) {
    const galObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealGalleryCards();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    galObs.observe(galleryGrid);
  }

  const reelsGrid = document.querySelector('.insta-reels-grid, #testimonials');
  if (reelsGrid && 'IntersectionObserver' in window) {
    const reelObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealReelCards();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reelObs.observe(reelsGrid);
  }

  const locationsGrid = document.querySelector('.locations-free-grid, #locations');
  if (locationsGrid && 'IntersectionObserver' in window) {
    const locObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealLocationCards();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    locObs.observe(locationsGrid);
  }

  const achievementsSection = document.querySelector('#achievements, .research-impact-section');
  if (achievementsSection && 'IntersectionObserver' in window) {
    const achObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealPublicationCards();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    achObs.observe(achievementsSection);
  }

  // ---------------------------------------------------------
  // 7. General Scroll Reveal Observer
  // ---------------------------------------------------------
  const revealElements = document.querySelectorAll(
    '.scroll-reveal, .reveal-left, .reveal-right, .reveal-bottom, .reveal-top, .reveal-slide-bottom, .services-section, #services, .signature-treatments-section, #signature-treatments, .phaco-section, #phacoemulsification, .gallery-section, #procedures, .testimonials-section, #testimonials, .faq-section, #faq-section, .locations-section, #locations, .booking-section, #contact, .about-editorial-box, .phaco-hero-showcase, .phaco-matrix-card, .phaco-cta-lux, .booking-card, .map-card-lux'
  );
  const individualCards = document.querySelectorAll(
    '.surgical-card-lux, .phaco-pillar-box, .phaco-step-card, .iol-clean-card, .about-pillar-card, .award-card, .clinical-gallery-card, .insta-reel-card, .location-card-free, .faq-accordion-item, .signature-floating-pill, .publication-item-card, .book-card, .contact-quick-card'
  );

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          if (!entry.target.classList.contains('faq-accordion-item')) {
            entry.target.classList.add('active');
          }
          if (entry.target.matches('.philosophy-container')) {
            revealPhilosophyWords();
          }
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    const perCardObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = entry.target;
          card.classList.add('revealed');
          if (!card.classList.contains('faq-accordion-item')) {
            card.classList.add('active');
          }
          card.classList.add('is-visible');
          card.classList.add('pill-revealed');
          card.classList.add('award-card-popped');

          triggerCardContentPopup(card);
          observer.unobserve(card);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    window.globalPerCardObserver = perCardObserver;
    individualCards.forEach(card => perCardObserver.observe(card));
  } else {
    revealElements.forEach(el => {
      el.classList.add('revealed');
      el.classList.add('active');
    });
    individualCards.forEach(card => {
      card.classList.add('revealed');
      if (!card.classList.contains('faq-accordion-item')) {
        card.classList.add('active');
      }
      card.classList.add('is-visible');
      card.classList.add('pill-revealed');
      card.classList.add('award-card-popped');
      triggerCardContentPopup(card);
    });
  }

  // ---------------------------------------------------------
  // 8. Universal Card High-Motion Slide-In Observer for ALL Cards
  // ---------------------------------------------------------
  const cardSelectors = [
    '.surgical-card-lux',
    '.phaco-pillar-box',
    '.phaco-step-card',
    '.iol-clean-card',
    '.about-pillar-card',
    '.award-card',
    '.clinical-gallery-card',
    '.insta-reel-card',
    '.location-card-free',
    '.publication-item-card',
    '.book-card',
    '.contact-quick-card',
    '.booking-card',
    '.map-card-lux',
    '.stat-card'
  ];

  const globalMotionVariants = [
    'global-card-motion-1',
    'global-card-motion-2',
    'global-card-motion-3',
    'global-card-motion-4',
    'global-card-motion-5',
    'global-card-motion-6',
    'global-card-motion-7',
    'global-card-motion-8'
  ];

  const allPageCards = Array.from(document.querySelectorAll(cardSelectors.join(', ')));

  allPageCards.forEach(card => {
    const randomVar = globalMotionVariants[Math.floor(Math.random() * globalMotionVariants.length)];
    card.classList.add(randomVar);
  });

  if ('IntersectionObserver' in window) {
    const universalCardObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const randomDelay = Math.floor(Math.random() * 100);
          setTimeout(() => {
            card.classList.add('card-slide-revealed');
          }, randomDelay);
          observer.unobserve(card);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.08
    });

    allPageCards.forEach(card => universalCardObserver.observe(card));
  } else {
    allPageCards.forEach(card => card.classList.add('card-slide-revealed'));
  }

  // ---------------------------------------------------------
  // 6b. Multi-Branch Schedule & Time Slots Selector
  // ---------------------------------------------------------
  const appointForm = document.querySelector('form[data-appointment-form]');
  if (appointForm) {
    const hospitalSelect = appointForm.querySelector('select[name="hospital"]');
    const dateInput = appointForm.querySelector('input[name="appointmentDate"]');
    const timeSelect = appointForm.querySelector('select[name="appointmentTime"]');

    const scheduleData = {
      'Shamshabad': {
        name: 'Shalini Eye Hospital - Shamshabad (Main OPD)',
        slots: ['10:30 AM', '11:30 AM', '12:30 PM', '02:00 PM', '04:30 PM', '06:00 PM', '07:30 PM', '08:30 PM'],
        note: 'Mon - Sat: 10:30 AM - 8:30 PM | Sun: 11:30 AM - 1:30 PM'
      },
      'Bandlaguda': {
        name: 'Shalini Eye Hospital - Sun City / Bandlaguda Jagir',
        slots: ['10:30 AM', '12:00 PM', '02:30 PM', '04:00 PM', '05:30 PM', '07:00 PM', '08:00 PM'],
        note: 'Mon - Sat: 10:30 AM - 8:00 PM'
      },
      'Tukkuguda': {
        name: 'Shalini Eye Hospital - Tukkuguda Branch',
        slots: ['11:00 AM', '01:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'],
        note: 'Mon - Sat: 10:30 AM - 8:30 PM (Consultations by Appointment)'
      }
    };

    const updateTimeSlots = () => {
      const hospitalVal = hospitalSelect ? hospitalSelect.value : 'Shamshabad';
      const dateVal = dateInput ? dateInput.value : '';

      timeSelect.innerHTML = '<option value="">Select Time</option>';

      const existingNote = appointForm.querySelector('.schedule-note-message');
      if (existingNote) {
        existingNote.remove();
      }

      if (!hospitalVal) return;

      const hospitalInfo = scheduleData[hospitalVal] || scheduleData['Shamshabad'];
      if (!hospitalInfo) return;

      if (!dateVal) {
        showScheduleNote(hospitalInfo.note);
        hospitalInfo.slots.forEach(slot => {
          const opt = document.createElement('option');
          opt.value = slot;
          opt.textContent = slot;
          timeSelect.appendChild(opt);
        });
        return;
      }

      const selectedDate = new Date(dateVal);
      const dayOfWeek = selectedDate.getDay(); // 0 = Sunday

      if (dayOfWeek === 0) {
        if (hospitalVal === 'Shamshabad') {
          showScheduleNote('Sunday Timings: 11:30 AM - 1:30 PM only.');
          ['11:30 AM', '12:30 PM', '01:00 PM'].forEach(slot => {
            const opt = document.createElement('option');
            opt.value = slot;
            opt.textContent = `${slot} (Sunday Clinic)`;
            timeSelect.appendChild(opt);
          });
        } else {
          showScheduleNote(`Closed on Sundays at ${hospitalVal}. Shamshabad branch is open 11:30 AM - 1:30 PM.`, 'error');
          timeSelect.innerHTML = '<option value="">Closed on Sundays at this branch</option>';
        }
      } else {
        showScheduleNote(`Branch Hours: ${hospitalInfo.note}`);
        hospitalInfo.slots.forEach(slot => {
          const opt = document.createElement('option');
          opt.value = slot;
          opt.textContent = slot;
          timeSelect.appendChild(opt);
        });
      }
    };

    const showScheduleNote = (message, type = 'info') => {
      let noteDiv = appointForm.querySelector('.schedule-note-message');
      if (!noteDiv) {
        noteDiv = document.createElement('div');
        noteDiv.className = 'schedule-note-message';
        const statusDiv = appointForm.querySelector('.appointment-status');
        if (statusDiv) {
          appointForm.insertBefore(noteDiv, statusDiv);
        } else {
          const submitBtn = appointForm.querySelector('button[type="submit"]');
          if (submitBtn) {
            appointForm.insertBefore(noteDiv, submitBtn);
          } else {
            appointForm.appendChild(noteDiv);
          }
        }
      }

      noteDiv.style.gridColumn = '1 / -1';
      noteDiv.style.margin = '0.35rem 0 0.15rem 0';
      noteDiv.style.fontSize = '0.82rem';
      noteDiv.style.fontWeight = '500';
      noteDiv.style.padding = '0.55rem 0.85rem';
      noteDiv.style.borderRadius = '0.55rem';
      noteDiv.style.width = '100%';
      noteDiv.style.display = 'flex';
      noteDiv.style.alignItems = 'center';
      noteDiv.style.gap = '0.55rem';
      noteDiv.style.boxSizing = 'border-box';

      if (type === 'error') {
        noteDiv.style.backgroundColor = 'rgba(239, 68, 68, 0.18)';
        noteDiv.style.color = '#fecaca';
        noteDiv.style.border = '1px solid rgba(239, 68, 68, 0.35)';
        noteDiv.innerHTML = `<i class="fa-solid fa-circle-exclamation" style="color: #f87171; font-size: 0.95rem; flex-shrink: 0;"></i> <span>${message}</span>`;
      } else {
        noteDiv.style.backgroundColor = 'rgba(0, 0, 0, 0.2)';
        noteDiv.style.color = 'rgba(255, 255, 255, 0.92)';
        noteDiv.style.border = '1px solid rgba(255, 255, 255, 0.18)';
        noteDiv.innerHTML = `<i class="fa-solid fa-clock" style="color: #d4af37; font-size: 0.95rem; flex-shrink: 0;"></i> <span>${message}</span>`;
      }
    };

    if (hospitalSelect) hospitalSelect.addEventListener('change', updateTimeSlots);
    if (dateInput) dateInput.addEventListener('change', updateTimeSlots);
    updateTimeSlots();

    window.selectBranchInForm = function (branchName) {
      if (hospitalSelect) {
        hospitalSelect.value = branchName;
        updateTimeSlots();
      }
      const bookingCard = document.getElementById('appointment-booking-lounge');
      if (bookingCard) {
        bookingCard.scrollIntoView({ behavior: 'smooth' });
      }
    };
  }

  // ---------------------------------------------------------
  // 7. Footer Auto Year Update
  // ---------------------------------------------------------
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // ---------------------------------------------------------
  // 8. Flatpickr Date Picker
  // ---------------------------------------------------------
  const appointmentDateInputs = document.querySelectorAll('input[name="appointmentDate"]');
  if (appointmentDateInputs.length > 0 && typeof flatpickr !== 'undefined') {
    appointmentDateInputs.forEach(dateInputEl => {
      flatpickr(dateInputEl, {
        minDate: 'today',
        dateFormat: 'Y-m-d',
        altInput: true,
        altFormat: 'F j, Y',
        altInputClass: 'theme-form-input flatpickr-custom-alt',
        disableMobile: true,
        animate: true
      });
    });
  }

  // Initialize Interactive Services
  renderMasterList();
  renderDetailPanel(1);
});

// ==========================================================================
// FAQ TOGGLE FUNCTION
// ==========================================================================
window.toggleFaqItem = function (button) {
  const item = button.closest('.faq-accordion-item');
  if (!item) return;
  const isOpen = item.classList.contains('active');

  // Close all other FAQs
  document.querySelectorAll('.faq-accordion-item').forEach(el => {
    if (el !== item) el.classList.remove('active');
  });

  if (isOpen) {
    item.classList.remove('active');
  } else {
    item.classList.add('active');
  }
};

// ==========================================================================
// CLINICAL PHOTO LIGHTBOX
// ==========================================================================
window.openImageLightbox = function (src, title, desc) {
  const modal = document.getElementById('image-lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const descEl = document.getElementById('lightbox-desc');
  if (modal && img && titleEl && descEl) {
    img.src = src;
    titleEl.textContent = title;
    descEl.textContent = desc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
};

window.closeImageLightbox = function (e) {
  if (e && e.target !== e.currentTarget && !e.target.classList.contains('image-lightbox-close')) return;
  const modal = document.getElementById('image-lightbox-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// ==========================================================================
// OPHTHALMIC SERVICES DATASET & INTERACTIVE TWO-MODE UI CONTROLLER
// (Authentic Specialized Services from Shalini Eye Hospital Website)
// ==========================================================================

const allServicesData = [
  {
    id: 1,
    title: "Phacoemulsification (Micro-Incision Cataract Surgery - MICS)",
    category: "cataract",
    categoryName: "Cataract & Lens Surgery",
    icon: "fa-solid fa-eye",
    overview: "State-of-the-art ultrasound cataract surgery performed through a tiny 1.8mm – 2.2mm micro-incision. The clouded natural lens is gently dissolved and replaced with a customized foldable intraocular lens (IOL), ensuring stitchless, painless, and rapid visual recovery.",
    options: ["Topical No-Injection Anesthesia", "Foldable Monofocal, Toric & Multifocal IOLs", "Same-Day Daycare Discharge", "High-Precision Optical Biometry"],
    symptoms: ["Cloudy, foggy, or blurred vision", "Sensitivity to glare & night light halos", "Colors appearing dull or yellowish", "Frequent changes in eyeglass prescription"],
    benefits: ["Stitchless, bladeless & virtually painless", "Sharp, clear vision restored within 24–48 hours", "Minimal surgical downtime & quick return to routine", "Safe for patients with diabetes or hypertension"],
    duration: "15 – 20 mins",
    recovery: "24 – 48 hours",
    painLevel: "Painless (Topical Drops)"
  },
  {
    id: 2,
    title: "Bladeless LASIK & Laser Vision Correction",
    category: "refractive",
    categoryName: "Laser Vision Correction",
    icon: "fa-solid fa-wand-magic-sparkles",
    overview: "Advanced excimer and femtosecond laser corneal reshaping designed to permanently correct myopia (nearsightedness), hyperopia (farsightedness), and astigmatism, freeing you from glasses and contact lenses.",
    options: ["Custom Wavefront-Guided LASIK", "PRK Surface Ablation for Thin Corneas", "Pre-LASIK 3D Corneal Topography", "ICL (Implantable Collamer Lens) for High Powers"],
    symptoms: ["High dependency on spectacles or contact lenses", "Blurry distant or near vision", "Difficulty with sports or active lifestyles with glasses"],
    benefits: ["20/20 clarity achieved within 24 hours", "Completely stitchless & painless", "Permanent freedom from spectacles", "High precision computer-guided lasers"],
    duration: "10 – 15 mins",
    recovery: "24 – 48 hours",
    painLevel: "Painless (Topical Anesthetic)"
  },
  {
    id: 3,
    title: "Glaucoma Evaluation & Trabeculectomy Filtration",
    category: "glaucoma",
    categoryName: "Glaucoma & Eye Pressure",
    icon: "fa-solid fa-shield-halved",
    overview: "Comprehensive screening, intraocular pressure monitoring, and microsurgical trabeculectomy / YAG laser iridotomy to protect the optic nerve from irreversible visual field damage.",
    options: ["Humphrey Automated Visual Field Perimetry", "RNFL Optical Coherence Tomography (OCT)", "Nd:YAG Laser Peripheral Iridotomy (LPI)", "Surgical Trabeculectomy Filtration Bleb"],
    symptoms: ["Gradual loss of peripheral side vision", "Eye pain or redness with elevated pressure", "Halos around lights at night", "Family history of glaucoma"],
    benefits: ["Prevents irreversible optic nerve damage", "Effectively stabilizes intraocular pressure", "Preserves lifelong visual field", "Personalized long-term medical & surgical management"],
    duration: "20 – 30 mins",
    recovery: "2 – 4 days",
    painLevel: "Minimal (Local Numbing)"
  },
  {
    id: 4,
    title: "Medical Retina & Diabetic Retinopathy Care",
    category: "retina",
    categoryName: "Retina & Vitreous",
    icon: "fa-solid fa-circle-dot",
    overview: "Specialized diagnostics, green laser photocoagulation, and intravitreal anti-VEGF injections to treat diabetic macular edema, retinal vein occlusions (CRVO/BRVO), and age-related macular degeneration.",
    options: ["Digital Fundus Fluorescein Angiography", "High-Resolution Macular OCT Scanning", "Green Laser Pan-Retinal Photocoagulation (PRP)", "Intravitreal Anti-VEGF Micro-Injections"],
    symptoms: ["Floating spots (floaters) or cobwebs in vision", "Dark, blurry patches or distorted central vision", "Sudden unexplained loss of vision in one eye", "Fluctuating vision in diabetic patients"],
    benefits: ["Halts progressive diabetic vision loss", "Reduces macular swelling and edema", "Targeted, non-surgical laser precision", "Protects central reading & driving vision"],
    duration: "15 – 25 mins",
    recovery: "Same day (Immediate)",
    painLevel: "Painless (Topical Drops)"
  },
  {
    id: 5,
    title: "Squint Evaluation & Muscle Realignment (Strabismus)",
    category: "pediatric",
    categoryName: "Squint & Binocular Vision",
    icon: "fa-solid fa-arrows-split-up-and-left",
    overview: "Comprehensive evaluation and micro-surgical extraocular muscle resection/recession to align crossed or misaligned eyes in children and adults, restoring binocular single vision and 3D depth perception.",
    options: ["Prism Adaptation & Eyeglass Alignment", "Orthoptic Vision Therapy Exercises", "Precision Muscle Recession & Resection Surgery", "Cosmetic & Functional Alignment"],
    symptoms: ["Eyes pointing in different directions", "Double vision (diplopia)", "Frequent head tilting or closing one eye in bright sunlight", "Poor depth perception"],
    benefits: ["Restores binocular 3D depth perception", "Eliminates double vision and eye fatigue", "Enhances cosmetic appearance & self-confidence", "Customized for both children and adults"],
    duration: "30 – 45 mins",
    recovery: "3 – 5 days",
    painLevel: "Mild (Managed with Drops)"
  },
  {
    id: 6,
    title: "Children Eye Care & Pediatric Amblyopia Therapy",
    category: "pediatric",
    categoryName: "Pediatric Ophthalmology",
    icon: "fa-solid fa-child-reaching",
    overview: "Gentle, child-friendly eye examinations, refractive error correction, and structured occlusion (patching) therapy to treat Amblyopia (Lazy Eye) during critical childhood visual development.",
    options: ["Cycloplegic Pediatric Refraction", "Custom Amblyopia Occlusion (Patching) Protocols", "Visual Acuity Training for Toddlers", "Congenital Cataract & Nasolacrimal Duct Care"],
    symptoms: ["Holding books or screens very close to face", "Frequent eye rubbing, squinting, or blinking", "One eye wandering or not focusing", "Difficulty reading or learning delays"],
    benefits: ["Prevents permanent lifetime lazy eye", "Stimulates healthy brain-eye neural pathways", "Gentle, stress-free clinical environment", "Early intervention ensures normal school performance"],
    duration: "20 – 30 mins",
    recovery: "Non-invasive (Outpatient)",
    painLevel: "Completely Painless"
  },
  {
    id: 7,
    title: "Comprehensive Eye Examination & Digital Diagnostics",
    category: "general",
    categoryName: "Diagnostic Suite",
    icon: "fa-solid fa-stethoscope",
    overview: "In-depth clinical eye examinations utilizing digital slit-lamp biomicroscopy, non-contact tonometry, and optical biometry for micron-level pathology detection, refractive assessment, and preventative eye health.",
    options: ["Digital Slit-Lamp Anterior & Posterior Segment Exam", "Non-Contact Intraocular Pressure Tonometry", "Computerized Auto-Refraction & Prescription", "Dry Eye Tear Film Breakup Analysis"],
    symptoms: ["Eye strain, headaches, or blurred vision", "Dry, gritty, burning, or red eyes", "Routine annual vision checkup", "Screen fatigue from computer work"],
    benefits: ["Detects hidden ocular disorders early", "Precise eyeglass & contact lens prescription", "Preventive care against silent eye diseases", "Tailored guidance for computer eye strain"],
    duration: "20 – 30 mins",
    recovery: "Immediate",
    painLevel: "Completely Painless"
  },
  {
    id: 8,
    title: "Cornea Care, Pterygium Excision & Dry Eye Relief",
    category: "cornea",
    categoryName: "Cornea & Ocular Surface",
    icon: "fa-solid fa-droplet",
    overview: "Specialized ocular surface treatments including sutureless pterygium excision with conjunctival autograft using biological tissue glue (fibrin glue) for zero recurrence, alongside advanced dry eye management.",
    options: ["Sutureless Pterygium Excision with Fibrin Glue", "Conjunctival Autografting Technique", "Punctal Plugs & Lubricant Protocols for Dry Eye", "Corneal Abrasion & Foreign Body Removal"],
    symptoms: ["Fleshy pink growth on the white of the eye (Pterygium)", "Chronic redness, foreign body sensation, or itching", "Dryness, burning, and stinging in eyes", "Corneal irritation from dust or trauma"],
    benefits: ["Virtually zero pterygium recurrence with fibrin glue", "Stitchless procedure ensures smooth, fast healing", "Immediate relief from chronic dry eye discomfort", "Restores cosmetic appearance and clear cornea"],
    duration: "20 – 25 mins",
    recovery: "2 – 3 days",
    painLevel: "Painless (Topical Anesthesia)"
  }
];

let activeSelectedServiceId = 1;
let activeCategoryFilter = "all";

const categoriesData = [
  { id: "all", name: "All Services (8)" },
  { id: "cataract", name: "Cataract & Lens" },
  { id: "refractive", name: "LASIK & Vision" },
  { id: "glaucoma", name: "Glaucoma Care" },
  { id: "retina", name: "Medical Retina" },
  { id: "pediatric", name: "Pediatric & Squint" },
  { id: "general", name: "Diagnostics & Cornea" }
];

window.switchServicesMode = function (mode) {
  const btn1 = document.getElementById('btn-mode-1');
  const btn2 = document.getElementById('btn-mode-2');
  const mode1Container = document.getElementById('services-ui-mode-1');
  const mode2Container = document.getElementById('services-ui-mode-2');

  if (!mode1Container || !mode2Container) return;

  if (mode === 'mode1') {
    btn1?.classList.add('active');
    btn2?.classList.remove('active');
    mode1Container.style.display = 'block';
    mode2Container.style.display = 'none';
  } else {
    btn2?.classList.add('active');
    btn1?.classList.remove('active');
    mode2Container.style.display = 'block';
    mode1Container.style.display = 'none';
    renderCategoryCards(activeCategoryFilter);
  }
};

window.filterMasterList = function () {
  const query = (document.getElementById('master-search-input')?.value || '').toLowerCase().trim();
  const filtered = allServicesData.filter(s => s.title.toLowerCase().includes(query) || s.categoryName.toLowerCase().includes(query));
  renderMasterList(filtered);
};

function renderMasterList(items = allServicesData) {
  const container = document.getElementById('master-service-list');
  if (!container) return;

  container.innerHTML = '';
  if (items.length === 0) {
    container.innerHTML = `<div style="padding: 1.5rem; text-align: center; color: #94a3b8;">No matching treatments found</div>`;
    return;
  }

  items.forEach((item, index) => {
    const isActive = item.id === activeSelectedServiceId;
    const row = document.createElement('div');
    const isLeft = index % 2 === 0;
    const slideClass = isLeft ? 'slide-row-left' : 'slide-row-right';
    row.className = `master-item-row ${isActive ? 'active' : ''}`;
    row.onclick = () => selectMasterService(item.id);
    row.innerHTML = `
      <span class="item-num-badge">${item.id}</span>
      <span class="item-title-text">${item.title}</span>
      <i class="fa-solid fa-chevron-right item-chevron"></i>
    `;
    container.appendChild(row);

    setTimeout(() => {
      row.classList.add(slideClass);
    }, Math.min(index * 20, 380));
  });

  setTimeout(() => window.syncSidebarHeight(), 100);
}

window.selectMasterService = function (id) {
  activeSelectedServiceId = id;
  renderMasterList(allServicesData);
  renderDetailPanel(id);
};

function renderDetailPanel(id) {
  const container = document.getElementById('detail-panel');
  if (!container) return;

  container.scrollTop = 0;
  container.classList.remove('slide-in-detail');
  void container.offsetWidth; // Trigger CSS reflow to re-trigger slide animation on click
  container.classList.add('slide-in-detail');

  const item = allServicesData.find(s => s.id === id) || allServicesData[0];

  const optionsHtml = item.options.map((opt, idx) => `
    <div class="detail-check-item slide-chip-${idx % 2 === 0 ? 'left' : 'right'}" style="animation-delay: ${0.12 + idx * 0.05}s;">
      <i class="fa-solid fa-circle-check"></i> <span>${opt}</span>
    </div>
  `).join('');

  const benefitsHtml = item.benefits.map((b, idx) => `
    <div class="detail-bullet-item" style="animation-delay: ${0.18 + idx * 0.05}s;">
      <i class="fa-solid fa-circle"></i> <span>${b}</span>
    </div>
  `).join('');

  const symptomsHtml = item.symptoms && item.symptoms.length > 0 ? `
    <div class="detail-section-block block-slide-in" style="animation-delay: 0.22s;">
      <h4 class="detail-block-heading"><i class="fa-solid fa-triangle-exclamation"></i> Common Symptoms Addressed</h4>
      <div class="detail-check-grid">
        ${item.symptoms.map((sym, idx) => `
          <div class="detail-check-item symptom-chip slide-chip-${idx % 2 === 0 ? 'left' : 'right'}" style="animation-delay: ${0.25 + idx * 0.05}s;">
            <i class="fa-solid fa-circle-dot"></i> <span>${sym}</span>
          </div>
        `).join('')}
      </div>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="detail-hero-banner banner-slide-in">
      <div class="detail-banner-info">
        <span class="detail-banner-tag">
          <i class="fa-solid fa-hashtag"></i> Service #${item.id} &bull; ${item.categoryName}
        </span>
        <h3 class="detail-banner-title">${item.title}</h3>
      </div>
      <div class="detail-banner-icon">
        <i class="${item.icon}"></i>
      </div>
    </div>

    <div class="detail-quick-metrics">
      <div class="quick-metric-pill pill-slide-in" style="animation-delay: 0.08s;">
        <i class="fa-regular fa-clock"></i>
        <span>Duration: <strong>${item.duration}</strong></span>
      </div>
      <div class="quick-metric-pill pill-slide-in" style="animation-delay: 0.14s;">
        <i class="fa-solid fa-notes-medical"></i>
        <span>Recovery: <strong>${item.recovery}</strong></span>
      </div>
      <div class="quick-metric-pill pill-slide-in" style="animation-delay: 0.20s;">
        <i class="fa-solid fa-heart-pulse"></i>
        <span>Comfort: <strong>${item.painLevel}</strong></span>
      </div>
    </div>

    <div class="detail-section-block block-slide-in" style="animation-delay: 0.14s;">
      <h4 class="detail-block-heading"><i class="fa-solid fa-stethoscope"></i> Treatment Overview</h4>
      <p class="detail-overview-text">${item.overview}</p>
    </div>

    <div class="detail-section-block block-slide-in" style="animation-delay: 0.18s;">
      <h4 class="detail-block-heading"><i class="fa-solid fa-list-check"></i> Included Options & Clinical Steps</h4>
      <div class="detail-check-grid">
        ${optionsHtml}
      </div>
    </div>

    ${symptomsHtml}

    <div class="detail-section-block block-slide-in" style="animation-delay: 0.26s;">
      <h4 class="detail-block-heading"><i class="fa-solid fa-star"></i> Key Patient Benefits</h4>
      <div class="detail-bullet-list">
        ${benefitsHtml}
      </div>
    </div>

    <div class="detail-action-bar btn-slide-in" style="animation-delay: 0.32s;">
      <button class="btn-detail-book" onclick="bookTreatmentFor('${item.title}')">
        <i class="fa-solid fa-calendar-check"></i> Book Consultation for ${item.title}
      </button>
    </div>
  `;

  setTimeout(() => {
    window.syncSidebarHeight();
  }, 40);
}

window.syncSidebarHeight = function () {
  const sidebar = document.querySelector('.master-sidebar-card');
  const detailPanel = document.querySelector('.detail-panel-card');
  if (sidebar && detailPanel) {
    if (window.innerWidth > 992) {
      sidebar.style.height = '730px';
      detailPanel.style.height = '730px';
    } else {
      sidebar.style.height = 'auto';
      detailPanel.style.height = 'auto';
    }
  }
};

window.addEventListener('resize', window.syncSidebarHeight);

window.bookTreatmentFor = function (treatmentName) {
  const contactSection = document.getElementById('contact');
  const symptomsInput = document.querySelector('input[name="symptoms"]');
  if (symptomsInput) {
    symptomsInput.value = `Consultation for ${treatmentName}`;
  }
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
};

// Initialize Services Interactive Portal on page load
const initServicesPortal = () => {
  if (typeof allServicesData !== 'undefined') {
    renderMasterList(allServicesData);
    renderDetailPanel(activeSelectedServiceId || 1);
  }
  const servicesSec = document.getElementById('services');
  if (servicesSec) {
    servicesSec.classList.add('services-revealed');
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initServicesPortal);
} else {
  initServicesPortal();
}

/* ==========================================================================
   REAL INSTAGRAM REELS CAROUSEL — Navigation, Drag, Dots & Thumbnails
   ========================================================================== */

(function initReelsCarousel() {
  const track = document.getElementById('reelsTrack');
  const prevBtn = document.getElementById('reelsPrev');
  const nextBtn = document.getElementById('reelsNext');
  const dotsWrap = document.getElementById('reelsDots');

  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.insta-reel-card-v2'));
  if (!cards.length) return;

  const CARDS_PER_PAGE = Math.max(1, Math.round(track.clientWidth / (200 + 16)));
  const PAGE_COUNT = Math.ceil(cards.length / CARDS_PER_PAGE);

  /* ---- Dots ---- */
  if (dotsWrap) {
    dotsWrap.innerHTML = '';
    for (let i = 0; i < PAGE_COUNT; i++) {
      const dot = document.createElement('button');
      dot.className = 'reels-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to page ${i + 1}`);
      dot.addEventListener('click', () => scrollToPage(i));
      dotsWrap.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsWrap) return;
    const scrollRatio = track.scrollLeft / (track.scrollWidth - track.clientWidth || 1);
    const activePage = Math.round(scrollRatio * (PAGE_COUNT - 1));
    dotsWrap.querySelectorAll('.reels-dot').forEach((d, i) => {
      d.classList.toggle('active', i === activePage);
    });
  }

  function scrollToPage(pageIndex) {
    const cardWidth = cards[0].offsetWidth + 16; /* card + gap */
    const targetScroll = pageIndex * CARDS_PER_PAGE * cardWidth;
    track.scrollTo({ left: targetScroll, behavior: 'smooth' });
  }

  /* ---- Nav Buttons ---- */
  function scrollByPage(dir) {
    const cardWidth = cards[0].offsetWidth + 16;
    const amount = CARDS_PER_PAGE * cardWidth * dir;
    track.scrollBy({ left: amount, behavior: 'smooth' });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => scrollByPage(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollByPage(1));

  function updateNavBtns() {
    if (prevBtn) prevBtn.classList.toggle('hidden', track.scrollLeft <= 4);
    if (nextBtn) nextBtn.classList.toggle('hidden', track.scrollLeft >= track.scrollWidth - track.clientWidth - 4);
  }

  track.addEventListener('scroll', () => { updateDots(); updateNavBtns(); }, { passive: true });
  updateNavBtns();

  // Mark all images with valid pre-set src as loaded
  cards.forEach(card => {
    const img = card.querySelector('.reel-thumb-img');
    if (img && img.src) {
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('loaded');
      } else {
        img.addEventListener('load', () => img.classList.add('loaded'));
      }
    }
  });

  /* ---- Drag to scroll ---- */
  let isDown = false, startX = 0, scrollStart = 0;
  track.addEventListener('mousedown', e => {
    isDown = true; startX = e.pageX; scrollStart = track.scrollLeft;
    track.classList.add('dragging');
    e.preventDefault();
  });
  document.addEventListener('mouseup', () => { isDown = false; track.classList.remove('dragging'); });
  document.addEventListener('mousemove', e => { if (!isDown) return; track.scrollLeft = scrollStart - (e.pageX - startX); });

  /* ---- Auto Scroll for Instagram Reels ---- */
  let reelsAutoScrollTimer = null;
  function startReelsAutoScroll() {
    stopReelsAutoScroll();
    reelsAutoScrollTimer = setInterval(() => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= maxScroll - 10) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const cardWidth = cards[0].offsetWidth + 16;
        track.scrollBy({ left: CARDS_PER_PAGE * cardWidth, behavior: 'smooth' });
      }
    }, 3500);
  }
  function stopReelsAutoScroll() {
    if (reelsAutoScrollTimer) { clearInterval(reelsAutoScrollTimer); reelsAutoScrollTimer = null; }
  }
  startReelsAutoScroll();
  track.addEventListener('mouseenter', stopReelsAutoScroll);
  track.addEventListener('mouseleave', startReelsAutoScroll);
  track.addEventListener('touchstart', stopReelsAutoScroll, { passive: true });
  track.addEventListener('touchend', () => setTimeout(startReelsAutoScroll, 2000), { passive: true });

  /* ---- Load real thumbnails — cached in localStorage ---- */
  const CACHE_NS = 'shalini_reel_v1';
  const CACHE_TTL = 20 * 60 * 60 * 1000; // 20 hours

  function cacheGet(code) {
    try {
      const store = JSON.parse(localStorage.getItem(CACHE_NS) || '{}');
      const entry = store[code];
      if (entry && (Date.now() - entry.ts) < CACHE_TTL) return entry.url;
    } catch (_) { }
    return null;
  }

  function cacheSet(code, url) {
    try {
      const store = JSON.parse(localStorage.getItem(CACHE_NS) || '{}');
      store[code] = { url, ts: Date.now() };
      localStorage.setItem(CACHE_NS, JSON.stringify(store));
    } catch (_) { }
  }

  function fetchWithTimeout(url, ms) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    return fetch(url, { signal: ctrl.signal }).finally(() => clearTimeout(timer));
  }

  function applyThumb(img, url) {
    img.onload = () => img.classList.add('loaded');
    img.onerror = () => { };
    if (url && img.src !== url) {
      img.src = url;
    }
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add('loaded');
    }
  }

  function parseOgImage(html) {
    const patterns = [
      /property=["']og:image["']\s+content=["']([^"']+)["']/i,
      /content=["']([^"']+)["']\s+property=["']og:image["']/i,
    ];
    for (const re of patterns) {
      const m = html.match(re);
      if (m && m[1]) return m[1].replace(/&amp;/g, '&').replace(/\\u0026/g, '&').replace(/\\\//g, '/');
    }
    return null;
  }

  async function fetchThumb(card, timeoutMs) {
    const code = card.dataset.code;
    if (!code) return 'ok';
    const img = card.querySelector('.reel-thumb-img');
    if (!img || img.classList.contains('loaded')) return 'ok';

    const cached = cacheGet(code);
    if (cached) { applyThumb(img, cached); return 'ok'; }

    const localPath = `images/reel-thumbs/${code}.jpg`;
    const localResult = await new Promise(resolve => {
      const t = new Image();
      t.onload = () => resolve(true);
      t.onerror = () => resolve(false);
      t.src = localPath;
    });
    if (localResult) {
      cacheSet(code, localPath);
      applyThumb(img, localPath);
      return 'ok';
    }

    const directIgUrl = `https://www.instagram.com/p/${code}/media/?size=l`;
    const directResult = await new Promise(resolve => {
      const t = new Image();
      t.onload = () => resolve(true);
      t.onerror = () => resolve(false);
      t.src = directIgUrl;
    });
    if (directResult) {
      cacheSet(code, directIgUrl);
      applyThumb(img, directIgUrl);
      return 'ok';
    }

    const reelUrl = `https://www.instagram.com/reel/${code}/`;

    try {
      const resp = await fetchWithTimeout(
        `https://api.microlink.io/?url=${encodeURIComponent(reelUrl)}&meta=true`, timeoutMs
      );
      if (resp.status === 429) return 'retry';
      if (resp.ok) {
        const json = await resp.json();
        const url = json?.data?.image?.url;
        if (url && url.startsWith('http')) {
          cacheSet(code, url);
          applyThumb(img, url);
          return 'ok';
        }
      }
    } catch (_) { }

    try {
      const resp = await fetchWithTimeout(
        `https://api.allorigins.win/raw?url=${encodeURIComponent(reelUrl)}`, timeoutMs
      );
      if (resp.ok) {
        const url = parseOgImage(await resp.text());
        if (url) {
          cacheSet(code, url);
          applyThumb(img, url);
          return 'ok';
        }
      }
    } catch (_) { }

    return 'fail';
  }

  const pass2 = [];
  cards.forEach((card, i) => {
    setTimeout(async () => {
      const result = await fetchThumb(card, 9000);
      if (result !== 'ok') pass2.push(card);
    }, i * 80);
  });

  setTimeout(() => {
    const pass3 = [];
    pass2.forEach((card, i) => {
      setTimeout(async () => {
        const result = await fetchThumb(card, 12000);
        if (result !== 'ok') pass3.push(card);
      }, i * 300);
    });

    setTimeout(() => {
      pass3.forEach((card, i) => {
        setTimeout(() => fetchThumb(card, 15000), i * 500);
      });
    }, 15000);
  }, 6000);
})();

