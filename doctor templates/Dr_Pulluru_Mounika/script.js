/**
 * Dr. Pulluru Mounika - Pediatric Dentist & Airway Specialist Portfolio
 * Author: Antigravity AI
 * Description: Implements high-performance scroll animations, responsive navigation interactions,
 *              interactive modals, and automatic icon initialization.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ---------------------------------------------------------
  // 1. Initialize Lucide Icons
  // ---------------------------------------------------------
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ---------------------------------------------------------
  // 1a. Hero Title Typewriter Effect
  // ---------------------------------------------------------
  const heroTypewriter = document.getElementById('hero-typewriter');
  const heroDesc = document.querySelector('.hero-desc');
  const heroButtons = document.querySelector('.hero-buttons');
  const heroStats = document.querySelector('.hero-quick-stats');
  if (heroDesc) {
    heroDesc.classList.add('fade-in-after-type');
  }
  if (heroButtons) {
    heroButtons.classList.add('fade-in-after-type');
  }
  if (heroStats) {
    heroStats.classList.add('fade-in-after-type');
  }

  if (heroTypewriter) {
    const heroPrefix = 'Nurturing Healthy Smiles with ';
    const heroGradient = 'Gentle Care & Expertise';
    let currentIndex = 0;
    const fullLength = heroPrefix.length + heroGradient.length;
    const typingSpeed = 40;

    const revealHeroDescription = () => {
      if (heroDesc) {
        heroDesc.classList.add('visible');
      }
      heroTypewriter.classList.add('typing-done');

      if (heroButtons) {
        setTimeout(() => heroButtons.classList.add('visible'), 220);
      }
      if (heroStats) {
        setTimeout(() => heroStats.classList.add('visible'), 420);
      }
    };

    const typeNextCharacter = () => {
      if (currentIndex <= heroPrefix.length) {
        heroTypewriter.textContent = heroPrefix.slice(0, currentIndex);
      } else {
        const gradientProgress = currentIndex - heroPrefix.length;
        heroTypewriter.innerHTML = `${heroPrefix}<span class="gradient-text">${heroGradient.slice(0, gradientProgress)}</span>`;
      }

      currentIndex += 1;

      if (currentIndex <= fullLength) {
        setTimeout(typeNextCharacter, typingSpeed);
      } else {
        setTimeout(revealHeroDescription, 180);
      }
    };

    typeNextCharacter();
  }

  // ---------------------------------------------------------
  // 1b. Word Reveal Animation for About Section (Slide Up from Below)
  // ---------------------------------------------------------
  const wordRevealElements = document.querySelectorAll('.section-title, .bio-lead, .bio-paragraphs p, .comprehensive-scope-text, .practice-philosophy-text, .mission-statement-text, .specialized-care-text, .specialized-care-text-2');

  const wrapWordsInSpans = (element) => {
    const text = element.textContent;
    const words = text.split(' ');
    element.innerHTML = '';

    words.forEach((word, index) => {
      const span = document.createElement('span');
      span.className = `word-reveal delay-word-${index % 50}`; // Cycle through delay classes
      span.textContent = word;
      element.appendChild(span);

      // Add space after word (except for last word)
      if (index < words.length - 1) {
        element.appendChild(document.createTextNode(' '));
      }
    });
  };

  // Only wrap words if we're observing with IntersectionObserver
  if ('IntersectionObserver' in window) {
    const aboutSection = document.querySelector('.about-bio');
    const comprehensiveBox = document.querySelector('.comprehensive-scope-box');
    const practicePhilosophyBox = document.querySelector('.practice-philosophy-box');

    if (aboutSection) {
      const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Apply word reveal to section title and bio paragraphs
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

    // Separate observer for the comprehensive scope box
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

    // Separate observer for the practice philosophy box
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

    // Separate observer for the specialized care box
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

  // Run on load and add scroll listener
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
      // Close mobile drawer
      mobileDrawer.classList.remove('open');
      iconClose.classList.add('hidden');
      iconMenu.classList.remove('hidden');
      document.body.style.overflow = ''; // Enable scrolling
    } else {
      // Open mobile drawer
      mobileDrawer.classList.add('open');
      iconMenu.classList.add('hidden');
      iconClose.classList.remove('hidden');
      document.body.style.overflow = 'hidden'; // Lock scrolling
    }
  };

  mobileToggleBtn.addEventListener('click', toggleMobileMenu);

  // Close drawer when clicking mobile links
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
  const expertiseCards = Array.from(document.querySelectorAll('.expertise-section .expertise-category-block, .expertise-category-block, .expertise-section .expertise-card, .expertise-card'));
  const serviceCards = Array.from(document.querySelectorAll('.services-section .service-category-card, #services-offered .service-category-card, .service-category-card'));
  const trainingCards = Array.from(document.querySelectorAll('.training-section .training-card, .training-card'));

  expertiseCards.forEach((card, index) => {
    const isLeft = index % 2 === 0;
    const isFar = Math.random() > 0.5;
    const variant = isLeft
      ? (isFar ? 'expertise-slide-far-left' : 'expertise-slide-left')
      : (isFar ? 'expertise-slide-far-right' : 'expertise-slide-right');
    card.classList.add(variant);
  });

  serviceCards.forEach((card, index) => {
    const isLeft = index % 2 === 0;
    const isFar = Math.random() > 0.5;
    const variant = isLeft
      ? (isFar ? 'service-slide-far-left' : 'service-slide-left')
      : (isFar ? 'service-slide-far-right' : 'service-slide-right');
    card.classList.add(variant);
  });

  trainingCards.forEach((card, index) => {
    const isLeft = index % 2 === 0;
    const isFar = Math.random() > 0.5;
    const variant = isLeft
      ? (isFar ? 'training-slide-far-left' : 'training-slide-left')
      : (isFar ? 'training-slide-far-right' : 'training-slide-right');
    card.classList.add(variant);
  });

  const faqCards = Array.from(document.querySelectorAll('.faq-accordion-item'));
  faqCards.forEach((card, index) => {
    const isLeft = index % 2 === 0;
    const variant = isLeft ? 'faq-slide-left' : 'faq-slide-right';
    card.classList.add(variant);
  });

  // Assign random left/right slide variants to all procedure chips & small cards
  const allProcedureChips = Array.from(document.querySelectorAll('.service-chip, .treatment-pill, .expertise-bullet-pill, .training-badge-pill'));
  allProcedureChips.forEach((chip, index) => {
    const isLeft = index % 2 === 0;
    const isFar = Math.random() > 0.5;
    const variant = isLeft
      ? (isFar ? 'chip-slide-far-left' : 'chip-slide-left')
      : (isFar ? 'chip-slide-far-right' : 'chip-slide-right');
    chip.classList.add(variant);
  });

  const triggerCardContentPopup = (card) => {
    const chips = Array.from(card.querySelectorAll('.service-chip, .treatment-pill, .expertise-bullet-pill, .training-badge-pill'));
    card.classList.add('content-popped');

    chips.forEach((chip, index) => {
      setTimeout(() => {
        chip.classList.add('chip-popped');
      }, 450 + index * 50); // Start popping ONLY AFTER card slide (450ms) completes!
    });
  };

  const revealExpertiseCards = async () => {
    const shuffledCards = [...expertiseCards].sort(() => Math.random() - 0.5);

    await wait(140);
    for (let i = 0; i < shuffledCards.length; i += 1) {
      const card = shuffledCards[i];
      card.classList.add('revealed');
      card.classList.add('active');
      card.classList.add('is-visible');
      triggerCardContentPopup(card);
      await wait(Math.floor(Math.random() * 80) + 140);
    }
  };

  const revealServiceCards = async () => {
    const shuffledCards = [...serviceCards].sort(() => Math.random() - 0.5);

    await wait(140);
    for (let i = 0; i < shuffledCards.length; i += 1) {
      const card = shuffledCards[i];
      card.classList.add('revealed');
      card.classList.add('active');
      card.classList.add('is-visible');
      triggerCardContentPopup(card);
      await wait(Math.floor(Math.random() * 80) + 160);
    }
  };

  const revealTrainingCards = async () => {
    const shuffledCards = [...trainingCards].sort(() => Math.random() - 0.5);

    await wait(140);
    for (let i = 0; i < shuffledCards.length; i += 1) {
      const card = shuffledCards[i];
      card.classList.add('revealed');
      card.classList.add('active');
      card.classList.add('is-visible');
      triggerCardContentPopup(card);
      await wait(Math.floor(Math.random() * 80) + 150);
    }
  };

  // ---------------------------------------------------------
  // 3b. Philosophy Words Sequential Word-by-Word Reveal
  // ---------------------------------------------------------
  const philosophyContainer = document.querySelector('.philosophy-container');
  const revealPhilosophyWords = async () => {
    const philosophyWords = Array.from(document.querySelectorAll('.philosophy-word'));
    await wait(180);
    for (let i = 0; i < philosophyWords.length; i += 1) {
      philosophyWords[i].classList.add('revealed');
      await wait(60);
    }
  };

  // ---------------------------------------------------------
  // 3c. Why Patients Trust Cards Word-by-Word Slide Reveal
  // ---------------------------------------------------------
  const trustCardTexts = document.querySelectorAll('.trust-card-text');
  trustCardTexts.forEach(cardText => {
    const textStr = cardText.textContent.trim();
    const words = textStr.split(/\s+/);
    cardText.innerHTML = words.map(word => `<span class="trust-word">${word}&nbsp;</span>`).join('');
  });

  const revealTrustWords = async () => {
    const trustContainer = document.querySelector('.why-patients-trust-container');
    if (!trustContainer) return;
    const allTrustWords = Array.from(trustContainer.querySelectorAll('.trust-word'));
    await wait(150);
    for (let i = 0; i < allTrustWords.length; i += 1) {
      allTrustWords[i].classList.add('revealed');
      await wait(65); // 65ms per word for high motion word-by-word sliding
    }
  };

  // ---------------------------------------------------------
  // Word-by-Word Slide-from-Bottom Reveal for Bio & Scope Texts
  // ---------------------------------------------------------
  const bioParagraphs = document.querySelectorAll('.bio-paragraphs p, .comprehensive-scope-text, .bio-lead, .showcase-desc');
  bioParagraphs.forEach(paragraph => {
    const quoteMark = paragraph.querySelector('.quote-mark');
    const quoteHTML = quoteMark ? quoteMark.outerHTML : '';
    const textWithoutQuote = paragraph.textContent.replace('“', '').trim();
    const words = textWithoutQuote.split(/\s+/);

    paragraph.innerHTML = quoteHTML + words.map(word => `<span class="bio-word">${word}</span>`).join(' ');
  });

  const revealBioWords = async (container) => {
    const words = Array.from(container.querySelectorAll('.bio-word'));
    if (!words.length) return;

    await wait(180);
    for (let i = 0; i < words.length; i += 1) {
      words[i].classList.add('word-revealed');
      await wait(20); // 80ms per word for a slower slide-from-bottom reveal
    }
  };

  const bioContainers = document.querySelectorAll('.bio-paragraphs p, .comprehensive-scope-text, .bio-lead, .showcase-desc');
  if ('IntersectionObserver' in window) {
    const bioObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          revealBioWords(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -30px 0px', threshold: 0.15 });

    bioContainers.forEach(container => bioObserver.observe(container));
  } else {
    bioContainers.forEach(container => {
      revealBioWords(container);
    });
  }

  // Safety fallback: Ensure text is revealed even if viewport observer missed it
  setTimeout(() => {
    bioContainers.forEach(container => {
      revealBioWords(container);
    });
  }, 900);

  // ---------------------------------------------------------
  // Signature Floating Pills Dynamic Random Slide Entrance
  // ---------------------------------------------------------
  const signaturePills = Array.from(document.querySelectorAll('.signature-floating-pill'));
  const leftVariants = ['pill-slide-left', 'pill-slide-top-left', 'pill-slide-bottom-left', 'pill-slide-far-left'];
  const rightVariants = ['pill-slide-right', 'pill-slide-top-right', 'pill-slide-bottom-right', 'pill-slide-far-right'];

  signaturePills.forEach((pill) => {
    const useLeft = Math.random() < 0.5;
    const variants = useLeft ? leftVariants : rightVariants;
    const randomVar = variants[Math.floor(Math.random() * variants.length)];
    pill.classList.add(randomVar);
  });

  const revealSignaturePills = () => {
    signaturePills.forEach((pill, index) => {
      setTimeout(() => {
        pill.classList.add('pill-revealed');
        pill.classList.add('revealed');
        pill.classList.add('active');
      }, index * 65); // Smooth orderly 65ms slide-in delay
    });
  };

  const signatureSection = document.querySelector('#signature-treatments, .signature-treatments-section, .signature-pill-cloud');
  if (signatureSection) {
    if ('IntersectionObserver' in window) {
      const sigObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            revealSignaturePills();
            obs.unobserve(entry.target);
          }
        });
      }, { root: null, rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

      sigObserver.observe(signatureSection);
    } else {
      revealSignaturePills();
    }
  }

  // ---------------------------------------------------------
  // 4. Timeline Section Sequential Animation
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
      await wait(700);

      const startOffset = getDotCenterOffset(timelineItems[0].querySelector('.timeline-marker'));
      timelineWrapper.style.setProperty('--timeline-line-top', `${startOffset}px`);
      timelineWrapper.style.setProperty('--timeline-progress-height', '0px');

      for (let index = 0; index < timelineItems.length; index += 1) {
        const item = timelineItems[index];
        item.classList.add('active');
        await wait(300);

        await wait(800);
        if (index < timelineItems.length - 1) {
          const nextDotOffset = getDotCenterOffset(timelineItems[index + 1].querySelector('.timeline-marker'));
          const progressHeight = nextDotOffset - startOffset;
          timelineWrapper.style.setProperty('--timeline-progress-height', `${progressHeight}px`);
          await wait(500);
          await wait(150);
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
        threshold: 0.3
      });

      timelineObserver.observe(timelineSection);
    } else {
      animateTimeline();
    }
  }

  // ---------------------------------------------------------
  // 6. Scroll Reveal Animations & Individual Per-Card Scroll Observer
  // ---------------------------------------------------------
  const revealElements = document.querySelectorAll('.scroll-reveal, .reveal-left, .reveal-right, .reveal-bottom, .reveal-top, .reveal-slide-bottom, .services-section .text-center-wrapper, #services-offered .text-center-wrapper, .services-section, #services-offered, .signature-treatments-section, #signature-treatments, .training-section, #advanced-training');
  const individualCards = document.querySelectorAll('.training-card, .service-category-card, .cat-service-card, .faq-accordion-item, .expertise-category-block, .expertise-card, .signature-floating-pill, .award-card');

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
          if (entry.target.matches('.why-patients-trust-container')) {
            revealTrustWords();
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

    // Individual per-card observer: Each card reveals ONLY when user scrolls down to that specific card!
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

          // Trigger inner contents (chips/pills) for THIS specific card
          triggerCardContentPopup(card);

          observer.unobserve(card);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px', // Triggers as soon as card enters viewport
      threshold: 0.1 // Triggers when card enters view
    });

    window.globalPerCardObserver = perCardObserver;
    individualCards.forEach(card => perCardObserver.observe(card));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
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
  // 6c. Universal Card Random High-Motion Slide-In Observer for ALL Cards
  // ---------------------------------------------------------
  const cardSelectors = [
    '.expertise-card',
    '.stat-card',
    '.book-card',
    '.publication-item-card',
    '.trust-card',
    '.contact-quick-card',
    '.location-item-card',
    '.booking-card',
    '.floating-badge-card'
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

  // Assign random initial off-screen motion variants to every single card
  allPageCards.forEach(card => {
    const randomVar = globalMotionVariants[Math.floor(Math.random() * globalMotionVariants.length)];
    card.classList.add(randomVar);
  });

  if ('IntersectionObserver' in window) {
    const universalCardObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const card = entry.target;
          const randomDelay = Math.floor(Math.random() * 120);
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
  // 6b. Dynamic Hospital Schedule and Time Slots Selector
  // ---------------------------------------------------------
  const appointForm = document.querySelector('form[data-appointment-form]');
  if (appointForm) {
    const hospitalSelect = appointForm.querySelector('select[name="hospital"]');
    const dateInput = appointForm.querySelector('input[name="appointmentDate"]');
    const timeSelect = appointForm.querySelector('select[name="appointmentTime"]');

    const scheduleData = {
      'Banjara Hills': {
        name: 'Ankura Hospital - Banjara Hills',
        slots: ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'],
        note: 'Monday - Saturday: 10:00 AM - 4:00 PM'
      },
      'Kukatpally': {
        name: 'Ankura Hospital - Kukatpally',
        slots: ['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'],
        note: 'Monday - Saturday: Evening Clinics (5:00 PM - 8:00 PM)'
      },
      'Madinaguda': {
        name: 'Ankura Hospital - Madinaguda',
        slots: ['10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'],
        note: 'Monday - Saturday: By Appointment Only'
      }
    };

    const updateTimeSlots = () => {
      const hospitalVal = hospitalSelect.value;
      const dateVal = dateInput.value;

      // Clear existing options
      timeSelect.innerHTML = '<option value="">Select Time</option>';

      // Remove any existing dynamic status/note messages
      const existingNote = appointForm.querySelector('.schedule-note-message');
      if (existingNote) {
        existingNote.remove();
      }

      if (!hospitalVal) {
        return;
      }

      const hospitalInfo = scheduleData[hospitalVal];
      if (!hospitalInfo) return;

      if (!dateVal) {
        // Just show info note if hospital is chosen but no date yet
        showScheduleNote(hospitalInfo.note);
        return;
      }

      // Check if Sunday
      const selectedDate = new Date(dateVal);
      const dayOfWeek = selectedDate.getDay(); // 0 = Sunday, 1 = Monday, ...

      if (dayOfWeek === 0) {
        // Sunday
        if (hospitalVal === 'Madinaguda') {
          showScheduleNote('Note: Sunday consultations at Madinaguda are strictly by appointment only.');
          hospitalInfo.slots.forEach(slot => {
            const opt = document.createElement('option');
            opt.value = slot;
            opt.textContent = `${slot} (By Appointment)`;
            timeSelect.appendChild(opt);
          });
        } else {
          showScheduleNote(`Closed on Sundays at ${hospitalVal}. Please choose a Monday to Saturday date.`, 'error');
          timeSelect.innerHTML = '<option value="">Closed on Sundays</option>';
        }
      } else {
        // Mon - Sat
        showScheduleNote(`Schedule: ${hospitalInfo.note}`);
        hospitalInfo.slots.forEach(slot => {
          const opt = document.createElement('option');
          opt.value = slot;
          opt.textContent = slot;
          timeSelect.appendChild(opt);
        });
      }
    };

    const showScheduleNote = (message, type = 'info') => {
      const existingNote = appointForm.querySelector('.schedule-note-message');
      if (existingNote) {
        existingNote.remove();
      }

      const noteDiv = document.createElement('div');
      noteDiv.className = 'schedule-note-message';
      noteDiv.style.marginTop = '0.5rem';
      noteDiv.style.fontSize = '0.85rem';
      noteDiv.style.fontWeight = '600';
      noteDiv.style.padding = '0.5rem 0.75rem';
      noteDiv.style.borderRadius = '0.6rem';
      noteDiv.style.width = '100%';

      if (type === 'error') {
        noteDiv.style.backgroundColor = 'rgba(239, 68, 68, 0.12)';
        noteDiv.style.color = '#f87171';
        noteDiv.style.border = '1px solid rgba(239, 68, 68, 0.2)';
      } else {
        noteDiv.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
        noteDiv.style.color = 'var(--color-sage)';
        noteDiv.style.border = '1px solid rgba(255, 255, 255, 0.1)';
      }

      noteDiv.textContent = message;
      // Insert note after time select container
      const timeContainer = timeSelect.parentElement;
      timeContainer.appendChild(noteDiv);
    };

    hospitalSelect.addEventListener('change', updateTimeSlots);
    dateInput.addEventListener('change', updateTimeSlots);
  }

  // ---------------------------------------------------------
  // 7. Service Chip Interactive Description
  // ---------------------------------------------------------
  const serviceDescriptions = {
    'Laser Gum Surgery': 'Laser gum surgery is a minimally invasive soft-tissue procedure that uses precise dental laser light to remove diseased gum tissue and bacteria with minimal bleeding, no sutures, and rapid recovery.',
    'Gum Disease Treatment': 'Comprehensive diagnosis and treatment for gingivitis and periodontitis to eliminate infection, reduce pocket depths, and save natural teeth.',
    'Scaling & Polishing': 'Professional deep cleaning to remove plaque, tartar, and surface stains, keeping your gums healthy and your smile fresh.',
    'Flap Surgery': 'A specialized periodontal procedure that gently lifts the gum tissue to clean deep bacterial pockets and repair bone defects.',
    'Gum Grafting': 'A cosmetic and protective surgical procedure to restore receded gums, cover exposed tooth roots, and reduce sensitivity.',
    'Crown Lengthening': 'Surgical recontouring of gum and bone tissue to expose more of the natural tooth structure for crowns or smile enhancement.',
    'Single Tooth Implants': 'A permanent titanium tooth root replacement topped with a custom porcelain crown that looks, feels, and functions just like a natural tooth.',
    'Multiple Teeth Implants': 'Implant-supported bridges or individual implants designed to replace multiple missing teeth seamlessly.',
    'Full Mouth Dental Implants': 'Full-arch restoration (such as All-on-4 or All-on-6) providing a complete set of fixed, durable new teeth.',
    'Immediate (Same-Day) Dental Implants': 'Placement of a dental implant immediately following tooth extraction, often with a temporary crown on the same day.',
    'All-on-4 & All-on-6 Implant Rehabilitation': 'Full-arch implant protocols designed to support a fixed prosthesis using four or six implants.',
    'Bone Grafting': 'Procedure using advanced graft materials to rebuild lost jawbone width and height, creating a stable foundation for implants.',
    'Guided Bone Regeneration': 'Regenerative technique using specialized barrier membranes to encourage target bone growth in deficient areas.',
    'Implant-Supported Bridges': 'Fixed bridges anchored securely to dental implants, replacing consecutive missing teeth without affecting adjacent natural teeth.',
    'Implant-Supported Dentures': 'Removable or fixed dentures that snap securely onto dental implants, eliminating slipping and improving chewing power.',
    'Ridge Augmentation': 'Surgical rebuilding of the natural contour of the jaw ridge following tooth loss or trauma.',
    'Socket Preservation': 'Placement of graft material immediately after tooth extraction to preserve bone volume for future implant placement.',
    'Open & Closed Sinus Lift Surgery': 'Surgical elevation of the maxillary sinus floor to add bone volume in the upper back jaw for secure implant placement.',
    'Zygomatic Implants': 'Specialized long implants anchored directly into the cheekbone (zygoma) for patients with reduced upper jawbone volume.',
    'Pterygoid Implants': 'Implants placed in the pterygomaxillary region to support full-arch restorations without extensive bone grafting.',
    'Revision & Failed Implant Management': 'Expert diagnostic and surgical correction of previously placed or failing dental implants.',
    'Wisdom Tooth Removal': 'Safe, painless surgical extraction of impacted or troublesome third molars to prevent pain, crowding, and infection.',
    'Impacted Tooth Surgery': 'Surgical exposure or extraction of teeth trapped beneath the gum or jawbone.',
    'Surgical Tooth Extractions': 'Gentle surgical removal of severely broken, decayed, or complex teeth.',
    'Jaw Cyst Removal': 'Precise surgical removal of benign cysts or lesions from the jawbone to protect surrounding teeth and bone.',
    'Oral Biopsy': 'Microscopic examination of soft tissue samples for early detection and diagnosis of oral lesions.',
    'Minor Oral Surgical Procedures': 'Routine minor surgical care including frenectomy, operculectomy, and tissue biopsies.',
    'Maxillofacial Trauma Management': 'Specialized emergency care and surgical fixation for facial fractures, jaw injuries, and soft tissue trauma.',
    'TMJ Disorder Management': 'Comprehensive therapy for jaw joint pain, clicking, muscle spasms, and bite misalignment.',
    'Pre-Prosthetic Surgery': 'Surgical preparation of the gums and jawbone to ensure comfortable fitting of dentures or implants.',
    'Periodontal (Gum) Treatments': 'Specialized medical and surgical treatments dedicated to restoring gum health and supporting teeth.',
    'Root Canal Treatments': 'Painless therapy to remove infected pulp from inside a damaged tooth, saving it from extraction.',
    'Restorative Dentistry': 'High-quality tooth restoration including fillings, crowns, and inlays to restore function and aesthetics.',
    'Cosmetic Dentistry': 'Aesthetic treatments designed to enhance your smile, including tooth whitening, veneers, and alignment.',
    'Crowns & Bridges': 'Custom-crafted ceramic crowns and fixed bridges to reinforce damaged teeth or replace missing ones.',
    'Clear Aligners & Orthodontics': 'Discreet, removable clear aligner systems (such as Invisalign) to straighten crooked teeth comfortably.',
    'Pediatric Dentistry': 'Gentle, child-friendly dental care tailored to nurture young smiles in a stress-free environment.',
    'Preventive Dentistry': 'Regular check-ups, cleanings, and protective sealants to prevent cavities and maintain lifelong oral health.',
    'Prosthodontics': 'Expert design and fitting of artificial replacements for teeth and oral structures.',
    'Emergency Dental Care': 'Immediate care for acute toothaches, dental trauma, knocked-out teeth, and severe swelling.',
    'Oral Medicine': 'Specialized diagnosis and non-surgical management of chronic oral mucosal conditions and systemic disease manifestations.',
    'Special Care Dentistry': 'Tailored dental care for patients with complex medical conditions, physical disabilities, or special healthcare needs.',
    'Smile Designing': 'Comprehensive aesthetic planning analyzing facial proportions to design your ideal smile.',
    'Smile Makeovers': 'Multi-treatment aesthetic transformations combining whitening, veneers, and gum recontouring.',
    'Teeth Whitening': 'Professional clinical bleaching treatments to dramatically brighten discolored teeth safely.',
    'Composite Bonding': 'Artistic application of tooth-colored resin to repair chips, gaps, and surface imperfections.',
    'Gummy Smile Correction': 'Reshaping excess gum tissue to reveal more of your teeth for a balanced smile.',
    'Digital Smile Design': '3D digital simulation allowing you to preview your new smile before treatment begins.',
    'Invisalign® Clear Aligners': 'Virtually invisible, removable aligner trays that gradually shift your teeth into perfect alignment.',
    'Clear Aligner Therapy': 'Customized aligner treatment for smooth, comfortable orthodontic correction without metal wires.',
    'Retainers': 'Custom oral appliances worn after orthodontic treatment to maintain your new straight smile.',
    'Dental Check-ups': 'Thorough examinations using digital X-rays and oral screening to detect issues early.',
    'Oral Hygiene Education': 'Personalized guidance on proper brushing, flossing, and preventive home care habits.',
    'Preventive Programs': 'Structured oral healthcare routines tailored for long-term dental disease prevention.',
    'Fluoride Therapy': 'Application of concentrated fluoride to strengthen tooth enamel and prevent decay.',
    'Metal-Free Ceramic Crowns': 'Biocompatible all-ceramic crowns matching the natural translucency of tooth enamel.',
    'Fixed Dental Bridges': 'Durable porcelain bridges anchored on adjacent teeth to replace missing teeth.',
    'Temporary Crowns': 'Protective interim crowns worn while your final custom restoration is crafted.',
    'Toothache Management': 'Rapid relief for severe dental pain and underlying tooth pulp inflammation.',
    'Abscess Treatment': 'Emergency drainage and infection control for dental and gum abscesses.',
    'Broken Tooth Care': 'Urgent repair and protection for cracked, fractured, or broken teeth.',
    'Urgent Dental Support': 'Fast-response clinical assistance for acute dental injuries, swelling, or severe discomfort.'
  };

  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.service-chip');
    if (!chip) return;
    e.preventDefault();

    const serviceName = chip.textContent.trim();

    // Find or create description element right after this chip
    let descEl = chip.nextElementSibling;
    if (!descEl || !descEl.classList.contains('service-chip-description')) {
      descEl = document.createElement('div');
      descEl.className = 'service-chip-description';
      const text = serviceDescriptions[serviceName] || `Specialized clinical care for ${serviceName}.`;
      descEl.textContent = text;
      chip.after(descEl);
    }

    const isOpen = descEl.getAttribute('data-open') === 'true';

    // Close all open descriptions first
    document.querySelectorAll('.service-chip-description').forEach(d => {
      d.style.display = 'none';
      d.setAttribute('data-open', 'false');
    });
    document.querySelectorAll('.service-chip').forEach(c => c.classList.remove('active'));

    // If it was closed, open it
    if (!isOpen) {
      descEl.style.display = 'block';
      descEl.setAttribute('data-open', 'true');
      chip.classList.add('active');
    }
  });

  // ---------------------------------------------------------
  // 7. Footer Auto Year Update
  // ---------------------------------------------------------
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // ---------------------------------------------------------
  // 8. Custom Premium Flatpickr Date Picker Initialization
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
});

// ==========================================================================
// 40 SERVICES DATASET & INTERACTIVE TWO-MODE UI CONTROLLER
// ==========================================================================

const allServicesData = [
  {
    id: 1,
    title: "Laser gum treatments",
    category: "periodontal",
    categoryName: "Periodontal & Laser Surgeries",
    icon: "fa-solid fa-wand-magic-sparkles",
    overview: "Advanced soft-tissue laser therapy designed to eliminate bacterial infections deep within periodontal gum pockets without scalpels or sutures.",
    options: ["Laser Pocket Decontamination", "Subgingival Biofilm Disinfection", "Biostimulation & Accelerated Healing"],
    symptoms: ["Bleeding gums upon brushing", "Persistent bad breath (halitosis)", "Swollen or tender gum tissue"],
    benefits: ["Minimally invasive & painless", "Minimal bleeding & fast healing", "Preserves healthy gum architecture"],
    duration: "30 – 45 mins",
    recovery: "1 – 2 days",
    painLevel: "Painless"
  },
  {
    id: 2,
    title: "Periodontal flap surgery",
    category: "periodontal",
    categoryName: "Periodontal & Laser Surgeries",
    icon: "fa-solid fa-layer-group",
    overview: "Surgical access procedure allowing direct visualization and thorough root planing of deep bone defects to halt progressive periodontitis.",
    options: ["Open Flap Debridement", "Osseous Resective Surgery", "Periodontal Pocket Reduction"],
    symptoms: ["Deep gum pockets (> 5mm)", "Mobile or loose teeth", "Gum recession & bone loss"],
    benefits: ["Eliminates deep bacterial reservoirs", "Restores periodontal attachment", "Prevents tooth loss"],
    duration: "60 – 90 mins",
    recovery: "3 – 5 days",
    painLevel: "Local Anesthesia"
  },
  {
    id: 3,
    title: "Dental Implants",
    category: "implants",
    categoryName: "Dental Implants & Bone Surgery",
    icon: "fa-solid fa-tooth",
    overview: "Dental implants are permanent tooth replacement solutions using biocompatible titanium posts that look, feel, and function like natural teeth.",
    options: ["Single Tooth Implant", "Multiple Implants", "Full Mouth Rehabilitation", "All-on-4 & All-on-6", "Zygoma & Pterygoid Implants"],
    symptoms: ["Missing one or multiple teeth", "Difficulty chewing food", "Unstable removable dentures"],
    benefits: ["Natural aesthetic appearance", "Restores full chewing efficiency", "Prevents jawbone loss & sagging", "Permanent & long lasting"],
    duration: "60 – 90 mins",
    recovery: "2 – 5 days",
    painLevel: "Painless with local anesthesia"
  },
  {
    id: 4,
    title: "Root canal treatments",
    category: "rootcanal",
    categoryName: "Root Canal & Endodontics",
    icon: "fa-solid fa-vial-circle-check",
    overview: "Specialized endodontic therapy to remove infected nerve tissue from inside the root canal system, saving the natural tooth from extraction.",
    options: ["Anterior Tooth RCT", "Premolar & Molar RCT", "Endodontic Re-treatment"],
    symptoms: ["Severe throbbing toothache", "Sensitivity to hot & cold", "Dental abscess or gum swelling"],
    benefits: ["Relieves acute dental pain", "Saves natural tooth structure", "Restores full bite function"],
    duration: "45 – 60 mins",
    recovery: "1 – 2 days",
    painLevel: "Painless"
  },
  {
    id: 5,
    title: "Laser Root canal treatment",
    category: "rootcanal",
    categoryName: "Root Canal & Endodontics",
    icon: "fa-solid fa-bolt-lightning",
    overview: "High-precision root canal disinfection utilizing soft-tissue lasers to vaporize micro-organisms in complex lateral canals.",
    options: ["Laser Canal Sterilization", "Smear Layer Removal", "Deep Biofilm Disinfection"],
    symptoms: ["Persistent endodontic infections", "Complex root canal anatomy"],
    benefits: ["99.9% bacterial destruction", "Enhanced sealing success rate", "Minimal post-treatment soreness"],
    duration: "45 – 60 mins",
    recovery: "1 day",
    painLevel: "Painless"
  },
  {
    id: 6,
    title: "Single sitting - same day root canal treatment",
    category: "rootcanal",
    categoryName: "Root Canal & Endodontics",
    icon: "fa-solid fa-clock-rotate-left",
    overview: "Complete root canal shaping, disinfection, and obturation completed in a single efficient visit using rotary endodontics.",
    options: ["Single-Visit Endodontics", "Rotary Instrumentation", "Immediate Restoration Option"],
    symptoms: ["Acute toothache needing immediate resolution", "Busy schedule preferring single visit"],
    benefits: ["Saves multiple appointments", "Instant pain relief", "High clinical precision"],
    duration: "60 – 75 mins",
    recovery: "1 – 2 days",
    painLevel: "Painless"
  },
  {
    id: 7,
    title: "Painless wisdom tooth surgery",
    category: "surgery",
    categoryName: "Oral & Maxillofacial Surgery",
    icon: "fa-solid fa-hospital-user",
    overview: "Surgical removal of impacted, tilted, or infected third molars using atraumatic micro-instruments and local anesthesia.",
    options: ["Impacted Wisdom Extraction", "Surgical Bone Release", "Atraumatic Extraction"],
    symptoms: ["Jaw stiffness & swelling at back", "Pain radiating to ear or head", "Food impaction behind molars"],
    benefits: ["Prevents crowding & decay", "Eliminates recurrent infection", "Fast atraumatic recovery"],
    duration: "30 – 60 mins",
    recovery: "2 – 4 days",
    painLevel: "Painless"
  },
  {
    id: 8,
    title: "Single day smile makeover",
    category: "cosmetic",
    categoryName: "Cosmetic Dentistry & Smile Design",
    icon: "fa-solid fa-wand-magic-sparkles",
    overview: "Express aesthetic smile transformation combining direct composite veneers, laser gum shaping, and teeth whitening in one appointment.",
    options: ["Composite Veneer Artistry", "Laser Gum Recontouring", "Express Teeth Whitening"],
    symptoms: ["Chipped or discolored front teeth", "Gaps between front teeth", "Upcoming event needing fast makeover"],
    benefits: ["Immediate visual results", "Non-invasive procedure", "Custom shade & shape design"],
    duration: "2 – 3 hours",
    recovery: "Immediate",
    painLevel: "Painless"
  },
  {
    id: 9,
    title: "Cosmetic dental treatments",
    category: "cosmetic",
    categoryName: "Cosmetic Dentistry & Smile Design",
    icon: "fa-solid fa-sparkles",
    overview: "Comprehensive suite of aesthetic procedures tailored to perfect tooth shade, symmetry, proportion, and smile alignment.",
    options: ["Composite Bonding", "Diastema Closure", "Porcelain Veneers", "Tooth Contour Re-shaping"],
    symptoms: ["Irregular tooth shapes", "Dark spots or fluorosis stains", "Uneven tooth edges"],
    benefits: ["Harmonious smile aesthetics", "Long-lasting shade retention", "Boosts self-confidence"],
    duration: "45 – 90 mins",
    recovery: "Immediate",
    painLevel: "Painless"
  },
  {
    id: 10,
    title: "Teeth whitening",
    category: "cosmetic",
    categoryName: "Cosmetic Dentistry & Smile Design",
    icon: "fa-solid fa-sun",
    overview: "Professional clinical dental bleaching safely whitening deep enamel stains caused by coffee, tea, smoking, or aging.",
    options: ["In-Office Laser Whitening", "Professional Bleaching Gel", "Custom Home Care Trays"],
    symptoms: ["Yellowing or discolored teeth", "Stains from coffee, tea, or food pigments"],
    benefits: ["Up to 8 shades whiter", "Safe for tooth enamel", "Long-lasting radiant shine"],
    duration: "45 – 60 mins",
    recovery: "Immediate",
    painLevel: "Painless"
  },
  {
    id: 11,
    title: "Gum plastic surgery",
    category: "periodontal",
    categoryName: "Periodontal & Laser Surgeries",
    icon: "fa-solid fa-child-reaching",
    overview: "Periodontal plastic surgery to repair receded gums, cover exposed root surfaces, and correct uneven gum margins.",
    options: ["Connective Tissue Graft", "Free Gingival Graft", "Pinhole Gum Rejuvenation"],
    symptoms: ["Exposed tooth roots", "Tooth sensitivity to cold", "Long-looking teeth"],
    benefits: ["Reduces root sensitivity", "Prevents root caries", "Restores healthy pink gum frame"],
    duration: "60 – 90 mins",
    recovery: "3 – 7 days",
    painLevel: "Gentle Care"
  },
  {
    id: 12,
    title: "Trauma & facial bone fractures management",
    category: "surgery",
    categoryName: "Oral & Maxillofacial Surgery",
    icon: "fa-solid fa-kit-medical",
    overview: "Emergency maxillofacial trauma management to fix facial bone fractures, stabilize loose teeth, and repair oral soft tissue injuries.",
    options: ["Tooth Re-implantation & Splinting", "Alveolar Bone Reduction", "Facial Soft Tissue Repair"],
    symptoms: ["Accidental facial injury", "Knocked-out or loose teeth", "Jaw pain after trauma"],
    benefits: ["Restores facial anatomy", "Saves injured natural teeth", "Prevents jaw deformity"],
    duration: "Variable",
    recovery: "1 – 3 weeks",
    painLevel: "Surgically Managed"
  },
  {
    id: 13,
    title: "Full mouth/arch rehabilitation",
    category: "implants",
    categoryName: "Dental Implants & Bone Surgery",
    icon: "fa-solid fa-tooth",
    overview: "Full-mouth reconstructive therapy combining implants, crowns, and bridges to restore complete dental function and aesthetics.",
    options: ["Implant-Supported Full Arch Bridges", "Full Mouth Crown Restoration", "Occlusal Bite Correction"],
    symptoms: ["Multiple missing or broken teeth", "Collapsed bite height", "Severe dental wear"],
    benefits: ["Restores full chewing power", "Youthful facial support", "Permanent functional solution"],
    duration: "Phased treatment",
    recovery: "3 – 7 days per phase",
    painLevel: "Painless"
  },
  {
    id: 14,
    title: "Removable partial denture",
    category: "prosthodontics",
    categoryName: "Prosthodontics & Restorations",
    icon: "fa-solid fa-boxes-stacked",
    overview: "Custom-made removable appliances designed to replace multiple missing teeth while preserving remaining natural teeth.",
    options: ["Cast Partial Denture (CPD)", "Flexible Valplast Denture", "Acrylic Partial Denture"],
    symptoms: ["Gaps from missing teeth", "Budget-conscious replacement need"],
    benefits: ["Cost-effective replacement", "Easy to clean & maintain", "Restores basic chewing"],
    duration: "30 – 45 mins per fitting",
    recovery: "Immediate",
    painLevel: "Painless"
  },
  {
    id: 15,
    title: "Fixed partial dentures",
    category: "prosthodontics",
    categoryName: "Prosthodontics & Restorations",
    icon: "fa-solid fa-bridge",
    overview: "Fixed dental bridges permanently cemented onto adjacent anchor teeth to fill gaps seamless without removable parts.",
    options: ["Zirconia Fixed Bridge", "Porcelain Fused to Metal (PFM) Bridge", "Cantilever Bridge"],
    symptoms: ["Missing 1 to 3 adjacent teeth", "Desire for fixed non-removable solution"],
    benefits: ["Fixed non-removable fit", "Natural tooth color match", "Restores chewing balance"],
    duration: "2 visits (45 mins each)",
    recovery: "1 – 2 days",
    painLevel: "Painless"
  },
  {
    id: 16,
    title: "Crowns - metal, zirconia, metal ceramic",
    category: "prosthodontics",
    categoryName: "Prosthodontics & Restorations",
    icon: "fa-solid fa-crown",
    overview: "Custom dental crowns designed to encapsulate and protect weakened, root-canal treated, or fractured teeth.",
    options: ["Zirconia Full Ceramic Crown", "PFM (Metal Ceramic) Crown", "Precious Metal Crown"],
    symptoms: ["Root canal treated tooth", "Large broken filling", "Cracked tooth structure"],
    benefits: ["High structural durability", "Natural tooth color match", "Prevents tooth fracture"],
    duration: "2 visits",
    recovery: "Immediate",
    painLevel: "Painless"
  },
  {
    id: 17,
    title: "Complete dentures",
    category: "prosthodontics",
    categoryName: "Prosthodontics & Restorations",
    icon: "fa-solid fa-user-doctor",
    overview: "Full-arch prosthetic replacements tailored to restore smile, speech, and mastication for fully edentulous jaws.",
    options: ["High-Impact Acrylic Dentures", "BPS Precision Dentures", "Implant-Retained Overdentures"],
    symptoms: ["Total loss of upper or lower teeth", "Sunken lip & cheek profile"],
    benefits: ["Restores facial fullness", "Enhances speech clarity", "Customized shade & fit"],
    duration: "4 – 5 fitting visits",
    recovery: "1 – 2 weeks adjustment",
    painLevel: "Painless"
  },
  {
    id: 18,
    title: "Orthodontic braces treatment",
    category: "orthodontics",
    categoryName: "Orthodontics & TMJ Management",
    icon: "fa-solid fa-teeth-open",
    overview: "Precision orthodontic bracket systems designed to straighten misaligned teeth, correct malocclusion, and align bites.",
    options: ["Traditional Metal Braces", "Aesthetic Ceramic Braces", "Self-Ligating Braces"],
    symptoms: ["Crooked or crowded teeth", "Gaps between teeth", "Overbite / Underbite"],
    benefits: ["Corrects complex bite issues", "Long-term dental alignment", "Improves oral hygiene access"],
    duration: "12 – 24 months",
    recovery: "2 – 3 days per adjustment",
    painLevel: "Mild Pressure"
  },
  {
    id: 19,
    title: "Invisalign aligners",
    category: "orthodontics",
    categoryName: "Orthodontics & TMJ Management",
    icon: "fa-solid fa-shield",
    overview: "Clear, custom-molded removable aligner trays that gradually shift teeth into position discreetly without metal wires.",
    options: ["Invisalign Comprehensive", "Invisalign Lite", "Invisalign Teen"],
    symptoms: ["Mild to moderate teeth crowding", "Desire for invisible orthodontic treatment"],
    benefits: ["100% Virtually invisible", "Removable while eating & brushing", "No sharp wires or emergency visits"],
    duration: "6 – 18 months",
    recovery: "1 – 2 days per tray set",
    painLevel: "Comfortable"
  },
  {
    id: 20,
    title: "Complete kids dental treatments",
    category: "pediatric",
    categoryName: "Pediatric Dentistry (Kids Care)",
    icon: "fa-solid fa-child",
    overview: "Specialized, compassionate pediatric dental care focusing on preventive treatments, cavity repair, and child habit counseling.",
    options: ["Cleaning of teeth", "Fillings", "Fluoride varnish", "Pulpectomy", "Teeth removal", "Surgical treatment of abscess & cysts", "Trauma management", "Diet counseling & diet charts"],
    symptoms: ["Child toothache or decay", "Black spots on milk teeth", "Thumb sucking habit"],
    benefits: ["Child-friendly painless environment", "Preserves space for permanent teeth", "Prevents dental phobias"],
    duration: "30 – 45 mins",
    recovery: "1 day",
    painLevel: "Painless & Gentle"
  },
  {
    id: 21,
    title: "Dental fillings",
    category: "prosthodontics",
    categoryName: "Prosthodontics & Restorations",
    icon: "fa-solid fa-fill",
    overview: "Direct dental restorations to remove bacterial decay and seal cavity preparations with durable tooth-colored materials.",
    options: ["Composite Tooth-Colored Filling", "Glass Ionomer Cement (GIC)", "Protective Pulp Capping"],
    symptoms: ["Food catch between teeth", "Brown or black cavity spot", "Mild sensitivity to sweets"],
    benefits: ["Stops cavity progression", "Matches natural tooth shade", "Completed in single visit"],
    duration: "30 mins",
    recovery: "Immediate",
    painLevel: "Painless"
  },
  {
    id: 22,
    title: "Tooth colored Resin light cure fillings",
    category: "prosthodontics",
    categoryName: "Prosthodontics & Restorations",
    icon: "fa-solid fa-lightbulb",
    overview: "High-density nanofill composite resin placed layer-by-layer and hardened instantly with specialized blue LED light.",
    options: ["Nanofill Cosmetic Composite", "Layered Aesthetic Filling", "UV Light Polymerization"],
    symptoms: ["Front tooth cavity or chip", "Desire for completely invisible filling"],
    benefits: ["Seamless cosmetic match", "Strong chemical enamel bond", "Immediate chewing functionality"],
    duration: "30 – 45 mins",
    recovery: "Immediate",
    painLevel: "Painless"
  },
  {
    id: 23,
    title: "Periapical surgery / Apicoectomy",
    category: "rootcanal",
    categoryName: "Root Canal & Endodontics",
    icon: "fa-solid fa-scissors",
    overview: "Micro-surgical removal of infected root tips and surrounding cyst tissue when conventional root canal therapy cannot resolve the infection.",
    options: ["Apicoectomy & Retrograde Filling", "Periapical Cyst Removal", "Root End Resection"],
    symptoms: ["Persistent infection after root canal", "Pimple or swelling on gum near root tip"],
    benefits: ["Saves natural tooth from extraction", "Eradicates deep bone infection", "High success rate"],
    duration: "45 – 60 mins",
    recovery: "3 – 5 days",
    painLevel: "Local Anesthesia"
  },
  {
    id: 24,
    title: "Painless tooth extractions",
    category: "surgery",
    categoryName: "Oral & Maxillofacial Surgery",
    icon: "fa-solid fa-hand-holding-medical",
    overview: "Gentle removal of non-restorable or severely decayed teeth using specialized luxators to preserve surrounding jawbone.",
    options: ["Simple Extraction", "Atraumatic Luxation", "Socket Preservation Option"],
    symptoms: ["Irreparable tooth fracture", "Severe mobility from periodontitis"],
    benefits: ["Immediate pain relief", "Minimal post-operative swelling", "Preserves bone for future implant"],
    duration: "20 – 30 mins",
    recovery: "1 – 2 days",
    painLevel: "Painless"
  },
  {
    id: 25,
    title: "Surgical tooth extractions",
    category: "surgery",
    categoryName: "Oral & Maxillofacial Surgery",
    icon: "fa-solid fa-notes-medical",
    overview: "Complex surgical extraction for severely broken, multi-rooted, or submerged teeth requiring precise bone access.",
    options: ["Sectioned Tooth Extraction", "Deep Broken Root Retrieval", "Bone Access Extraction"],
    symptoms: ["Tooth broken down to root level", "Curved or ankylosed roots"],
    benefits: ["Safe removal without jaw trauma", "Prevents root tip retention"],
    duration: "35 – 50 mins",
    recovery: "2 – 4 days",
    painLevel: "Painless"
  },
  {
    id: 26,
    title: "TMJ/TMD disorders management",
    category: "orthodontics",
    categoryName: "Orthodontics & TMJ Management",
    icon: "fa-solid fa-face-flushed",
    overview: "Comprehensive diagnostic and therapeutic management for jaw joint clicking, locking, facial muscle pain, and bite imbalance.",
    options: ["Occlusal Splint Therapy", "Joint Decompression Splint", "Trigger Point Muscle Therapy"],
    symptoms: ["Clicking or popping in jaw joint", "Pain while chewing", "Inability to open mouth wide"],
    benefits: ["Relieves jaw & facial pain", "Stops joint clicking", "Prevents joint damage"],
    duration: "45 mins consultation",
    recovery: "Progressive relief",
    painLevel: "Non-Invasive"
  },
  {
    id: 27,
    title: "Bite guards & Night guards",
    category: "orthodontics",
    categoryName: "Orthodontics & TMJ Management",
    icon: "fa-solid fa-shield-halved",
    overview: "Custom-crafted protective dental guards worn during sleep to cushion teeth against bruxism (clenching & grinding).",
    options: ["Bruxism Hard/Soft Night Guard", "Sports Custom Mouthguard", "Deprogramming Splint"],
    symptoms: ["Waking up with sore jaw muscles", "Flattened or chipped teeth edges", "Morning headaches"],
    benefits: ["Protects tooth enamel from wear", "Reduces jaw muscle fatigue", "Prevents tooth fractures"],
    duration: "2 short visits",
    recovery: "Immediate",
    painLevel: "Comfortable"
  },
  {
    id: 28,
    title: "Teeth reshaping",
    category: "cosmetic",
    categoryName: "Cosmetic Dentistry & Smile Design",
    icon: "fa-solid fa-sliders",
    overview: "Enameloplasty procedure to gently re-contour sharp, irregular, or uneven tooth edges for an instant cosmetic improvement.",
    options: ["Enameloplasty / Contouring", "Edge Smoothing", "Bite Balance Adjusting"],
    symptoms: ["Chipped or sharp tooth edges", "Slightly uneven tooth lengths"],
    benefits: ["Instant cosmetic improvement", "100% Painless & non-invasive", "Requires no anesthesia"],
    duration: "20 – 30 mins",
    recovery: "Immediate",
    painLevel: "Painless"
  },
  {
    id: 29,
    title: "Scaling & polishing",
    category: "preventive",
    categoryName: "Preventive & Oral Pathology",
    icon: "fa-solid fa-pump-soap",
    overview: "Ultrasonic cleaning procedure to remove hardened tartar calculus, plaque, and dark surface stains from teeth and gums.",
    options: ["Ultrasonic Scaling", "Air Polishing Stain Removal", "Fluoride Finish Polish"],
    symptoms: ["Yellowish tartar build-up near gums", "Bad breath", "Bleeding gums"],
    benefits: ["Prevents gum disease & bone loss", "Freshens breath", "Leaves teeth feeling smooth & clean"],
    duration: "30 – 45 mins",
    recovery: "Immediate",
    painLevel: "Gentle"
  },
  {
    id: 30,
    title: "Oral cancer screening & biopsies",
    category: "preventive",
    categoryName: "Preventive & Oral Pathology",
    icon: "fa-solid fa-microscope",
    overview: "Vital clinical examination and diagnostic biopsy for early identification of precancerous or suspicious oral mucosal lesions.",
    options: ["Visual Mucosal Screening", "Tissue Brush Biopsy", "Surgical Punch/Excisional Biopsy"],
    symptoms: ["Non-healing ulcer (> 2 weeks)", "Red or white patches in mouth", "Unexplained oral lump"],
    benefits: ["Early life-saving diagnosis", "Quick biopsy evaluation", "Provides absolute diagnostic clarity"],
    duration: "15 – 30 mins",
    recovery: "1 day",
    painLevel: "Painless screening"
  },
  {
    id: 31,
    title: "Noncancerous soft tissue lesions treatment",
    category: "preventive",
    categoryName: "Preventive & Oral Pathology",
    icon: "fa-solid fa-circle-nodes",
    overview: "Laser or surgical excision of benign oral soft tissue growths such as fibromas, mucoceles, papillomas, and cheek bites.",
    options: ["Laser Mucocele Excision", "Fibroma Removal", "Soft Tissue Cautery Excision"],
    symptoms: ["Bumps on lip or cheek", "Persistent fluid-filled swelling on lip"],
    benefits: ["Quick laser excision", "Suture-free healing", "Prevents lesion regrowth"],
    duration: "30 mins",
    recovery: "2 – 3 days",
    painLevel: "Painless"
  },
  {
    id: 32,
    title: "Smile designing",
    category: "cosmetic",
    categoryName: "Cosmetic Dentistry & Smile Design",
    icon: "fa-solid fa-palette",
    overview: "Comprehensive Digital Smile Design (DSD) using facial photography and 3D mock-ups to design your ideal aesthetic smile.",
    options: ["Digital Smile Design (DSD)", "In-Mouth Mock-up Trial", "Proportional Smile Planning"],
    symptoms: ["Desire for a complete smile upgrade", "Asymmetrical smile line"],
    benefits: ["Preview your smile before treatment", "Customized to facial proportions", "Predictable gorgeous results"],
    duration: "45 – 60 mins diagnostic",
    recovery: "Immediate",
    painLevel: "Non-Invasive"
  },
  {
    id: 33,
    title: "Laser gingival depigmentation",
    category: "periodontal",
    categoryName: "Periodontal & Laser Surgeries",
    icon: "fa-solid fa-feather-pointed",
    overview: "Diode laser procedure to gently peel away dark melanin pigments on gums, revealing bright, uniform pink gum tissue.",
    options: ["Laser Gum Bleaching", "Melanin Pigment Ablation", "Pink Gum Esthetic Resurfacing"],
    symptoms: ["Dark brown or black patches on gums"],
    benefits: ["Painless & suture-free", "Permanent pink gum results", "Completed in single session"],
    duration: "30 – 45 mins",
    recovery: "2 – 3 days",
    painLevel: "Painless"
  },
  {
    id: 34,
    title: "Frenectomy - Surgical & Laser",
    category: "periodontal",
    categoryName: "Periodontal & Laser Surgeries",
    icon: "fa-solid fa-link-slash",
    overview: "Laser release of tight labial or sublingual frenum tissue to treat tongue-ties, lip-ties, and gap-causing tissue attachments.",
    options: ["Laser Sublingual Frenectomy", "Labial Frenectomy for Gap Closure", "Infant Tongue-Tie Release"],
    symptoms: ["Tongue-tie affecting speech or swallowing", "Tight lip frenum causing front gap"],
    benefits: ["Zero bleeding with laser", "No sutures required", "Instant mobility improvement"],
    duration: "15 – 20 mins",
    recovery: "1 – 2 days",
    painLevel: "Painless"
  },
  {
    id: 35,
    title: "Gingivectomy & Gingivoplasty",
    category: "periodontal",
    categoryName: "Periodontal & Laser Surgeries",
    icon: "fa-solid fa-scissors",
    overview: "Laser or surgical re-contouring of overgrown gum tissue to reduce gummy smiles and balance the gum contour.",
    options: ["Gummy Smile Laser Correction", "Gum Enlargement Reduction", "Gingival Margin Sculpting"],
    symptoms: ["Excessive gum display when smiling", "Overgrown swollen gums covering teeth"],
    benefits: ["Eliminates gummy smile", "Lengthens short-looking teeth", "Fast comfortable healing"],
    duration: "30 – 45 mins",
    recovery: "2 – 4 days",
    painLevel: "Painless"
  },
  {
    id: 36,
    title: "Operculectomy - Surgical & Laser",
    category: "periodontal",
    categoryName: "Periodontal & Laser Surgeries",
    icon: "fa-solid fa-shield-virus",
    overview: "Excision of the painful, inflamed gum flap (operculum) covering partially erupted wisdom teeth to treat pericoronitis.",
    options: ["Laser Operculectomy", "Surgical Gum Flap Excision", "Antiseptic Pocket Flush"],
    symptoms: ["Severe pain & swelling at back wisdom tooth", "Difficulty opening mouth or swallowing"],
    benefits: ["Instant pericoronitis pain relief", "Saves wisdom tooth if erupting straight", "Quick laser recovery"],
    duration: "15 – 20 mins",
    recovery: "1 – 2 days",
    painLevel: "Painless"
  },
  {
    id: 37,
    title: "Crown lengthening - Esthetic & Restorative",
    category: "periodontal",
    categoryName: "Periodontal & Laser Surgeries",
    icon: "fa-solid fa-ruler-vertical",
    overview: "Surgical adjustment of gum and underlying bone level to expose more tooth height for secure crown placement.",
    options: ["Restorative Crown Lengthening", "Esthetic Crown Lengthening", "Osseous Recontouring"],
    symptoms: ["Tooth broken below gumline", "Crown keeps popping off due to short tooth"],
    benefits: ["Enables crown placement on short teeth", "Prevents chronic gum inflammation", "Stable long-term result"],
    duration: "45 – 60 mins",
    recovery: "3 – 5 days",
    painLevel: "Painless"
  },
  {
    id: 38,
    title: "Vestibuloplasty",
    category: "periodontal",
    categoryName: "Periodontal & Laser Surgeries",
    icon: "fa-solid fa-border-all",
    overview: "Surgical deepening of the oral vestibule to increase attached gum height and provide a stable foundation for dentures.",
    options: ["Submucosal Vestibuloplasty", "Mucosal Grafting", "Ridge Extension"],
    symptoms: ["Loose denture due to shallow gum ridge", "High muscle attachment pulling gums"],
    benefits: ["Dramatically improves denture stability", "Restores vestibular depth"],
    duration: "45 – 60 mins",
    recovery: "5 – 7 days",
    painLevel: "Local Anesthesia"
  },
  {
    id: 39,
    title: "Surgical management of periimplantitis",
    category: "implants",
    categoryName: "Dental Implants & Bone Surgery",
    icon: "fa-solid fa-virus-slash",
    overview: "Specialized surgical decontamination and bone grafting around infected dental implants to halt bone loss and save implants.",
    options: ["Implant Surface Laser Decontamination", "Regenerative Bone Grafting", "Open Flap Peri-Implant Surgery"],
    symptoms: ["Bleeding or pus around dental implant", "Pain or mobility in existing implant"],
    benefits: ["Saves failing dental implants", "Regenerates destroyed bone around implant", "Clears chronic implant infection"],
    duration: "60 – 90 mins",
    recovery: "3 – 5 days",
    painLevel: "Painless"
  },
  {
    id: 40,
    title: "Bone grafting, GTR, GBR",
    category: "implants",
    categoryName: "Dental Implants & Bone Surgery",
    icon: "fa-solid fa-bone",
    overview: "Advanced regenerative bone grafting (GBR) and Guided Tissue Regeneration (GTR) using bio-resorbable membranes and growth factors (PRP/PRF).",
    options: ["Guided Bone Regeneration (GBR)", "Guided Tissue Regeneration (GTR)", "Autologous Growth Factors (PRP/PRF/CGF)"],
    symptoms: ["Insufficient bone width for implants", "Deep bone defects around natural teeth"],
    benefits: ["Rebuilds lost jawbone structure", "Creates solid foundation for implants", "Uses natural blood growth factors"],
    duration: "60 – 90 mins",
    recovery: "3 – 7 days",
    painLevel: "Painless"
  }
];

const categoriesData = [
  { id: "all", name: "All (40)" },
  { id: "periodontal", name: "Periodontal & Laser (9)" },
  { id: "implants", name: "Dental Implants (4)" },
  { id: "rootcanal", name: "Root Canal (4)" },
  { id: "cosmetic", name: "Cosmetic & Smile (5)" },
  { id: "prosthodontics", name: "Prosthodontics (6)" },
  { id: "surgery", name: "Maxillofacial Surgery (4)" },
  { id: "orthodontics", name: "Orthodontics & TMJ (4)" },
  { id: "pediatric", name: "Kids Care (1)" },
  { id: "preventive", name: "Preventive (3)" }
];

let activeSelectedServiceId = 3; // Default: Dental Implants (#3)
let activeCategoryFilter = "all";

// Initialize UI
window.switchServicesMode = function (mode) {
  const btn1 = document.getElementById('btn-services-mode-1');
  const btn2 = document.getElementById('btn-services-mode-2');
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
      <span class="item-tooth-icon">🦷</span>
      <span class="item-title-text">${item.title}</span>
      <i class="fa-solid fa-chevron-right item-chevron"></i>
    `;
    container.appendChild(row);

    // Staggered clean slide reveal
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

  container.classList.remove('slide-in-detail');
  void container.offsetWidth; // Trigger reflow
  container.classList.add('slide-in-detail');

  const item = allServicesData.find(s => s.id === id) || allServicesData[0];

  const optionsHtml = item.options.map(opt => `
    <div class="detail-check-item">
      <i class="fa-solid fa-circle-check"></i> ${opt}
    </div>
  `).join('');

  const benefitsHtml = item.benefits.map(b => `
    <div class="detail-bullet-item">
      <i class="fa-solid fa-circle"></i> ${b}
    </div>
  `).join('');

  container.innerHTML = `
    <div class="detail-hero-banner">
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
      <div class="quick-metric-pill">
        <i class="fa-regular fa-clock"></i>
        <span>Duration: <strong>${item.duration}</strong></span>
      </div>
      <div class="quick-metric-pill">
        <i class="fa-solid fa-notes-medical"></i>
        <span>Recovery: <strong>${item.recovery}</strong></span>
      </div>
      <div class="quick-metric-pill">
        <i class="fa-solid fa-heart-pulse"></i>
        <span>Comfort: <strong>${item.painLevel}</strong></span>
      </div>
    </div>

    <div class="detail-section-block">
      <h4 class="detail-block-heading"><i class="fa-solid fa-stethoscope"></i> Treatment Overview</h4>
      <p class="detail-overview-text">${item.overview}</p>
    </div>

    <div class="detail-section-block">
      <h4 class="detail-block-heading"><i class="fa-solid fa-list-check"></i> Included Options & Procedures</h4>
      <div class="detail-check-grid">
        ${optionsHtml}
      </div>
    </div>

    <div class="detail-section-block">
      <h4 class="detail-block-heading"><i class="fa-solid fa-star"></i> Key Patient Benefits</h4>
      <div class="detail-bullet-list">
        ${benefitsHtml}
      </div>
    </div>

    <div class="detail-action-bar">
      <button class="btn-detail-book" onclick="bookTreatmentFor('${item.title}')">
        <i class="fa-solid fa-calendar-check"></i> Book Consultation for ${item.title}
      </button>
    </div>
  `;

  // Dynamically match left sidebar height to right detail panel without modifying right card height
  setTimeout(() => {
    window.syncSidebarHeight();
  }, 40);
}

window.syncSidebarHeight = function () {
  const sidebar = document.querySelector('.master-sidebar-card');
  const detailPanel = document.querySelector('.detail-panel-card');
  if (sidebar && detailPanel) {
    if (window.innerWidth > 992) {
      const rightHeight = detailPanel.offsetHeight;
      if (rightHeight > 300) {
        sidebar.style.height = `${rightHeight}px`;
      }
    } else {
      sidebar.style.height = 'auto';
    }
  }
};

window.addEventListener('resize', window.syncSidebarHeight);

function renderCategoryTabs() {
  const container = document.getElementById('category-tabs-bar');
  if (!container) return;

  container.innerHTML = '';
  categoriesData.forEach(cat => {
    const isActive = cat.id === activeCategoryFilter;
    const chip = document.createElement('button');
    chip.className = `cat-tab-chip ${isActive ? 'active' : ''}`;
    chip.innerText = cat.name;
    chip.onclick = () => selectCategoryTab(cat.id);
    container.appendChild(chip);
  });
}

window.selectCategoryTab = function (catId) {
  activeCategoryFilter = catId;
  renderCategoryTabs();
  renderCategoryCards(catId);
};

function renderCategoryCards(catId = "all") {
  const container = document.getElementById('category-cards-grid');
  if (!container) return;

  const filtered = catId === "all" ? allServicesData : allServicesData.filter(s => s.category === catId);
  container.innerHTML = '';

  const cardsList = [];

  filtered.forEach((item, index) => {
    const card = document.createElement('div');
    const isLeft = index % 2 === 0;
    const isFar = (index % 4 >= 2);
    const variant = isLeft
      ? (isFar ? 'cat-slide-far-left' : 'cat-slide-left')
      : (isFar ? 'cat-slide-far-right' : 'cat-slide-right');

    card.className = `cat-service-card ${variant}`;
    card.onclick = () => openServiceDetailModal(item.id);
    card.innerHTML = `
      <div class="cat-card-header">
        <span class="cat-card-num-badge">#${item.id}</span>
        <div class="cat-card-icon">
          <i class="${item.icon}"></i>
        </div>
      </div>
      <h4 class="cat-card-title">🦷 ${item.title}</h4>
      <p class="cat-card-desc">${item.overview}</p>
      <div class="cat-card-footer">
        <span style="font-size: 0.8rem; color: #64748b;"><i class="fa-regular fa-clock"></i> ${item.duration}</span>
        <span class="cat-card-btn">Details <i class="fa-solid fa-arrow-right"></i></span>
      </div>
    `;
    container.appendChild(card);
    cardsList.push(card);
  });

  // Register cards with perCardObserver so each card slides in as user scrolls down to it
  cardsList.forEach((card, idx) => {
    if (window.globalPerCardObserver) {
      window.globalPerCardObserver.observe(card);
    } else {
      setTimeout(() => {
        card.classList.add('revealed');
        card.classList.add('active');
        card.classList.add('is-visible');
      }, idx * 75);
    }
  });
}

window.openServiceDetailModal = function (id) {
  const modal = document.getElementById('service-detail-modal');
  const modalBody = document.getElementById('service-modal-body');
  if (!modal || !modalBody) return;

  const item = allServicesData.find(s => s.id === id) || allServicesData[0];

  const optionsHtml = item.options.map(opt => `
    <div class="detail-check-item">
      <i class="fa-solid fa-circle-check"></i> ${opt}
    </div>
  `).join('');

  const benefitsHtml = item.benefits.map(b => `
    <div class="detail-bullet-item">
      <i class="fa-solid fa-circle"></i> ${b}
    </div>
  `).join('');

  modalBody.innerHTML = `
    <div class="detail-hero-banner" style="margin-top: 1.85rem;">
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
      <div class="quick-metric-pill">
        <i class="fa-regular fa-clock"></i>
        <span>Duration: <strong>${item.duration}</strong></span>
      </div>
      <div class="quick-metric-pill">
        <i class="fa-solid fa-notes-medical"></i>
        <span>Recovery: <strong>${item.recovery}</strong></span>
      </div>
      <div class="quick-metric-pill">
        <i class="fa-solid fa-heart-pulse"></i>
        <span>Comfort: <strong>${item.painLevel}</strong></span>
      </div>
    </div>

    <div class="detail-section-block">
      <h4 class="detail-block-heading"><i class="fa-solid fa-stethoscope"></i> Treatment Overview</h4>
      <p class="detail-overview-text">${item.overview}</p>
    </div>

    <div class="detail-section-block">
      <h4 class="detail-block-heading"><i class="fa-solid fa-list-check"></i> Included Options & Procedures</h4>
      <div class="detail-check-grid">
        ${optionsHtml}
      </div>
    </div>

    <div class="detail-section-block">
      <h4 class="detail-block-heading"><i class="fa-solid fa-star"></i> Key Benefits</h4>
      <div class="detail-bullet-list">
        ${benefitsHtml}
      </div>
    </div>

    <div class="detail-action-bar">
      <button class="btn-detail-book" onclick="closeServiceModal(); bookTreatmentFor('${item.title}');">
        <i class="fa-solid fa-calendar-check"></i> Book Consultation
      </button>
    </div>
  `;

  modal.classList.add('active');
};

window.closeServiceModal = function (event) {
  const modal = document.getElementById('service-detail-modal');
  if (modal) {
    modal.classList.remove('active');
  }
};

window.bookTreatmentFor = function (title) {
  const contactSec = document.getElementById('contact');
  const symptomInput = document.querySelector('input[name="symptoms"]');
  if (symptomInput) {
    symptomInput.value = `Consultation for ${title}`;
  }
  if (contactSec) {
    contactSec.scrollIntoView({ behavior: 'smooth' });
  }
};

window.initServicesScrollReveal = function () {
  const servicesSection = document.getElementById('services');
  if (!servicesSection) return;

  const triggerReveal = () => {
    servicesSection.classList.add('services-revealed');

    // Staggered reveal for Mode 1 items
    const masterRows = document.querySelectorAll('.master-item-row');
    masterRows.forEach((row, idx) => {
      setTimeout(() => {
        row.classList.add('row-revealed');
      }, 250 + idx * 30);
    });

    // Staggered index setup for Mode 2 cards
    const catCards = document.querySelectorAll('.cat-service-card');
    catCards.forEach((card, idx) => {
      card.style.setProperty('--card-index', idx);
    });
  };

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          triggerReveal();
          revealObserver.unobserve(servicesSection);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.08
    });

    revealObserver.observe(servicesSection);
  } else {
    triggerReveal();
  }

  // Safety fallback delay reveal
  setTimeout(() => {
    triggerReveal();
  }, 1200);
};

// Initialize Services UI Controllers on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  renderMasterList();
  renderDetailPanel(activeSelectedServiceId);
  renderCategoryTabs();
  renderCategoryCards();
  initServicesScrollReveal();
});

// FAQ Accordion Toggle Controller
window.toggleFaqItem = function (button) {
  const item = button.closest('.faq-accordion-item');
  if (!item) return;
  const isActive = item.classList.contains('active');

  // Close all other open FAQ items
  document.querySelectorAll('.faq-accordion-item.active').forEach(openItem => {
    if (openItem !== item) {
      openItem.classList.remove('active');
    }
  });

  // Toggle clicked item
  if (isActive) {
    item.classList.remove('active');
  } else {
    item.classList.add('active');
  }
};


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
  for (let i = 0; i < PAGE_COUNT; i++) {
    const dot = document.createElement('button');
    dot.className = 'reels-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to page ${i + 1}`);
    dot.addEventListener('click', () => scrollToPage(i));
    dotsWrap.appendChild(dot);
  }

  function updateDots() {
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

  


  /* ---- Load real thumbnails — cached in localStorage (instant on repeat visits) ---- */

  const CACHE_NS = 'aadhya_reel_v1';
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

  // Attempt to fetch one card's thumbnail. Returns 'ok'|'retry'|'fail'
  async function fetchThumb(card, timeoutMs) {
    const code = card.dataset.code;
    if (!code) return 'ok';
    const img = card.querySelector('.reel-thumb-img');
    if (!img || img.classList.contains('loaded')) return 'ok';

    // 1️⃣ Check localStorage cache first (instant)
    const cached = cacheGet(code);
    if (cached) { applyThumb(img, cached); return 'ok'; }

    // 2️⃣ Try local file (instant, no API)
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

    // 3️⃣ Direct Instagram media endpoint (high reliability fallback)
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

    // 3️⃣ Microlink API (fallback for any files not yet downloaded)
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

    // 4️⃣ allorigins proxy fallback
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

  // ── Pass 1: Load ALL cards in parallel (80ms stagger, 9s timeout)
  const pass2 = [];
  cards.forEach((card, i) => {
    setTimeout(async () => {
      const result = await fetchThumb(card, 9000);
      if (result !== 'ok') pass2.push(card);
    }, i * 80);
  });

  // ── Pass 2: Retry failed cards after 6s (12s timeout, 300ms stagger)
  setTimeout(() => {
    const pass3 = [];
    pass2.forEach((card, i) => {
      setTimeout(async () => {
        const result = await fetchThumb(card, 12000);
        if (result !== 'ok') pass3.push(card);
      }, i * 300);
    });

    // ── Pass 3: Final retry after another 15s (15s timeout, 500ms stagger)
    setTimeout(() => {
      pass3.forEach((card, i) => {
        setTimeout(() => fetchThumb(card, 15000), i * 500);
      });
    }, 15000);
  }, 6000);
})();


/* ==========================================================================
/* ==========================================================================
   AUTHENTIC GOOGLE REVIEWS CAROUSEL & DYNAMIC PLACES API CONTROLLER
   Strict Rule: Only genuine Google Business reviews. Zero fabricated reviews.
   ========================================================================== */

const GOOGLE_REVIEWS_CONFIG = {
  profileUrl: "https://maps.app.goo.gl/94cP2K2mK9hxPXPU8?g_st=ac",
  placeId: "", // Google Place ID when API is configured
  apiKey: "",  // Google Places API Key when available
  apiEndpoint: "" // Optional proxy/serverless endpoint for live Places sync
};

function toggleReadMore(btn) {
  const fullTextSpan = btn.nextElementSibling;
  if (fullTextSpan) {
    if (fullTextSpan.style.display === 'none' || !fullTextSpan.style.display) {
      fullTextSpan.style.display = 'inline';
      btn.textContent = ' Show less';
    } else {
      fullTextSpan.style.display = 'none';
      btn.textContent = 'Read more';
    }
  }
}

// Global Google Reviews scroll handler for side buttons
window.scrollGoogleReviews = function(dir) {
  const track = document.getElementById('grTrack');
  if (!track) return;
  const cards = Array.from(track.querySelectorAll('.google-review-card'));
  if (!cards.length) return;
  
  const cardWidth = cards[0].offsetWidth || 310;
  const gap = 20; // 1.25rem gap
  const step = cardWidth + gap;
  const maxScroll = track.scrollWidth - track.clientWidth;

  if (dir > 0) {
    if (track.scrollLeft >= maxScroll - 25) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: step, behavior: 'smooth' });
    }
  } else {
    if (track.scrollLeft <= 25) {
      track.scrollTo({ left: maxScroll, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: -step, behavior: 'smooth' });
    }
  }
};

function initGoogleReviewsCarousel() {
  const track = document.getElementById('grTrack');
  const prevBtn = document.getElementById('grPrevBtn');
  const nextBtn = document.getElementById('grNextBtn');
  const dotsWrap = document.getElementById('grDots');

  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.google-review-card'));
  if (!cards.length) return;

  const getCardsPerPage = () => {
    const w = window.innerWidth;
    if (w >= 1200) return 4;
    if (w >= 900) return 3;
    if (w >= 600) return 2;
    return 1;
  };

  let cardsPerPage = getCardsPerPage();
  let pageCount = Math.ceil(cards.length / cardsPerPage);

  function renderDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    for (let i = 0; i < pageCount; i++) {
      const dot = document.createElement('button');
      dot.className = 'gr-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to page ${i + 1}`);
      dot.addEventListener('click', () => scrollToPage(i));
      dotsWrap.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsWrap) return;
    const maxScroll = track.scrollWidth - track.clientWidth || 1;
    const scrollRatio = Math.min(Math.max(track.scrollLeft / maxScroll, 0), 1);
    const activePage = Math.min(Math.round(scrollRatio * (pageCount - 1)), pageCount - 1);
    dotsWrap.querySelectorAll('.gr-dot').forEach((d, i) => {
      d.classList.toggle('active', i === activePage);
    });
  }

  function scrollToPage(pageIndex) {
    const cardWidth = (cards[0].offsetWidth || 310) + 20;
    const targetScroll = pageIndex * cardsPerPage * cardWidth;
    track.scrollTo({ left: targetScroll, behavior: 'smooth' });
  }

  // Attach button click listeners
  if (prevBtn) {
    prevBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      window.scrollGoogleReviews(-1);
    };
  }
  if (nextBtn) {
    nextBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      window.scrollGoogleReviews(1);
    };
  }

  track.addEventListener('scroll', updateDots, { passive: true });
  renderDots();

  window.addEventListener('resize', () => {
    cardsPerPage = getCardsPerPage();
    pageCount = Math.ceil(cards.length / cardsPerPage);
    renderDots();
  });

  // Drag to scroll
  let isDown = false, startX = 0, scrollStart = 0;
  track.addEventListener('mousedown', e => {
    isDown = true;
    startX = e.pageX;
    scrollStart = track.scrollLeft;
    track.classList.add('dragging');
  });
  document.addEventListener('mouseup', () => {
    if (isDown) {
      isDown = false;
      track.classList.remove('dragging');
    }
  });
  document.addEventListener('mousemove', e => {
    if (!isDown) return;
    track.scrollLeft = scrollStart - (e.pageX - startX);
  });

  /* ---- Auto Scroll for Google Reviews ---- */
  let grAutoScrollTimer = null;
  function startGrAutoScroll() {
    stopGrAutoScroll();
    grAutoScrollTimer = setInterval(() => {
      window.scrollGoogleReviews(1);
    }, 4500);
  }
  function stopGrAutoScroll() {
    if (grAutoScrollTimer) { clearInterval(grAutoScrollTimer); grAutoScrollTimer = null; }
  }
  startGrAutoScroll();
  track.addEventListener('mouseenter', stopGrAutoScroll);
  track.addEventListener('mouseleave', startGrAutoScroll);
  track.addEventListener('touchstart', stopGrAutoScroll, { passive: true });
  track.addEventListener('touchend', () => setTimeout(startGrAutoScroll, 3000), { passive: true });
}

// Dynamic Google Reviews Loader
(async function initGoogleReviewsDynamicLoader() {
  const track = document.getElementById('grTrack');
  const carouselWrap = document.getElementById('grCarouselWrap');
  const fallbackCard = document.getElementById('grFallbackCard');
  const avgRatingEl = document.getElementById('grAverageRating');
  const totalReviewsEl = document.getElementById('grTotalReviews');

  if (!track || !carouselWrap || !fallbackCard) return;

  function createDefaultAvatarSvg() {
    return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #94a3b8;"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
  }

  function renderStarsHtml(rating) {
    let stars = '';
    const num = Math.min(Math.max(Math.round(rating || 5), 1), 5);
    for (let i = 0; i < num; i++) {
      stars += `<i data-lucide="star" style="fill: #fbbc04; color: #fbbc04; width: 14px; height: 14px;"></i>`;
    }
    return stars;
  }

  function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function renderReviewCard(review) {
    const card = document.createElement('div');
    card.className = 'google-review-card';

    const authorName = review.author_name ? escapeHtml(review.author_name) : 'Google User';
    const photoUrl = review.profile_photo_url ? escapeHtml(review.profile_photo_url) : '';
    const rating = review.rating || 5;
    const reviewText = review.text ? escapeHtml(review.text) : '';
    const relativeTime = review.relative_time_description ? escapeHtml(review.relative_time_description) : '';
    const isLocalGuide = review.author_badge || false;

    const avatarContent = photoUrl 
      ? `<img src="${photoUrl}" alt="${authorName} Google profile photo" class="gr-avatar-img" onerror="this.parentElement.innerHTML='${createDefaultAvatarSvg()}';" />`
      : createDefaultAvatarSvg();

    card.innerHTML = `
      <div>
        <div class="gr-author-header">
          <div class="gr-avatar" style="background: #f1f5f9; display: flex; align-items: center; justify-content: center;">
            ${avatarContent}
          </div>
          <div class="gr-author-info">
            <div class="gr-author-name">
              <span>${authorName}</span>
              ${isLocalGuide ? '<span style="font-size: 0.68rem; background: #e0f2fe; color: #0284c7; padding: 0.1rem 0.4rem; border-radius: 4px; font-weight: 600;">Local Guide</span>' : ''}
            </div>
            <div class="gr-stars-date" style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.2rem;">
              <div class="gr-stars-flex" style="display: flex; gap: 2px;">
                ${renderStarsHtml(rating)}
              </div>
              <span class="gr-date" style="font-size: 0.75rem; color: #94a3b8;">${relativeTime}</span>
            </div>
          </div>
          <div style="margin-left: auto; color: #4285f4;" title="Verified Google Review">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
          </div>
        </div>
        <p class="gr-review-text" style="font-size: 0.88rem; color: #475569; line-height: 1.6; margin: 0;">
          ${reviewText}
        </p>
      </div>
    `;
    return card;
  }

  let liveReviews = [];
  try {
    if (GOOGLE_REVIEWS_CONFIG.apiEndpoint) {
      const res = await fetch(GOOGLE_REVIEWS_CONFIG.apiEndpoint);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.reviews) && data.reviews.length > 0) {
          liveReviews = data.reviews;
          if (data.rating && avgRatingEl) avgRatingEl.textContent = data.rating.toFixed(1);
          if (data.user_ratings_total && totalReviewsEl) totalReviewsEl.textContent = `Based on ${data.user_ratings_total}+ Google reviews`;
        }
      }
    } else if (typeof google !== 'undefined' && google.maps && google.maps.places && GOOGLE_REVIEWS_CONFIG.placeId) {
      const dummyDiv = document.createElement('div');
      const service = new google.maps.places.PlacesService(dummyDiv);
      await new Promise(resolve => {
        service.getDetails({
          placeId: GOOGLE_REVIEWS_CONFIG.placeId,
          fields: ['rating', 'user_ratings_total', 'reviews']
        }, (place, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && place && place.reviews) {
            liveReviews = place.reviews;
            if (place.rating && avgRatingEl) avgRatingEl.textContent = place.rating.toFixed(1);
            if (place.user_ratings_total && totalReviewsEl) totalReviewsEl.textContent = `Based on ${place.user_ratings_total}+ Google reviews`;
          }
          resolve();
        });
      });
    }
  } catch (err) {
    console.warn("Google Reviews live sync status:", err);
  }

  // If genuine review cards already exist in the HTML track, initialize the carousel immediately
  const existingCards = track.querySelectorAll('.google-review-card');
  if (existingCards.length > 0) {
    carouselWrap.style.display = 'block';
    if (fallbackCard) fallbackCard.style.display = 'none';
    if (typeof lucide !== 'undefined') lucide.createIcons();
    initGoogleReviewsCarousel();
    return;
  }

  // Strictly display genuine reviews if available from API; otherwise display the verified Google Business Profile card.
  if (liveReviews.length > 0) {
    track.innerHTML = '';
    liveReviews.forEach(rev => {
      track.appendChild(renderReviewCard(rev));
    });
    if (fallbackCard) fallbackCard.style.display = 'none';
    carouselWrap.style.display = 'block';
    if (typeof lucide !== 'undefined') lucide.createIcons();
    initGoogleReviewsCarousel();
  } else {
    if (carouselWrap) carouselWrap.style.display = 'none';
    if (fallbackCard) fallbackCard.style.display = 'block';
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
})();
