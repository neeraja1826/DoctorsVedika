/**
 * Dr. V. V. S. Chandrasekharam - Static Site Script
 * Author: Antigravity AI
 * Description: Implements high-performance scroll animations, responsive navigation interactions,
 *              and automatic icon initialization.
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
    const heroPrefix = 'Healing Little Lives with ';
    const heroGradient = 'Precision';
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
  const expertiseCards = Array.from(document.querySelectorAll('.expertise-section .expertise-card'));
  const revealExpertiseCards = async () => {
    await wait(280);
    for (let i = 0; i < expertiseCards.length; i += 1) {
      expertiseCards[i].classList.add('revealed');
      await wait(120);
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
  // 6. Scroll Reveal Animations (Intersection Observer)
  // ---------------------------------------------------------
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          if (entry.target.matches('.expertise-section .text-center-wrapper')) {
            revealExpertiseCards();
          }
          if (entry.target.matches('.philosophy-container')) {
            revealPhilosophyWords();
          }
          // Once revealed, we don't need to observe it anymore
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null, // Viewport
      rootMargin: '0px 0px -60px 0px', // Triggers slightly before element enters viewport
      threshold: 0.1 // Triggers when 10% of the element is visible
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('revealed'));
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
  // 7. Footer Auto Year Update
  // ---------------------------------------------------------
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
