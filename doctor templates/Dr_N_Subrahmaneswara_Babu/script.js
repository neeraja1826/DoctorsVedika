/**
 * Dr. N Subrahmaneswara Babu - Static Site Script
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
  // 2. Hero Title Typewriter Effect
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
    const heroPrefix = 'Healing Digestive Lives with ';
    const heroGradient = 'Precision Care';
    let currentIndex = 0;
    const fullLength = heroPrefix.length + heroGradient.length;
    const typingSpeed = 40;

    const revealHeroContent = () => {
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
        setTimeout(revealHeroContent, 180);
      }
    };

    typeNextCharacter();
  }

  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  const setupPhilosophyQuoteWords = () => {
    const quote = document.querySelector('.philosophy-text');
    if (!quote || quote.dataset.wordsPrepared) return;

    const wrapTextNodes = node => {
      node.childNodes.forEach(child => {
        if (child.nodeType === Node.TEXT_NODE) {
          const tokens = child.textContent.split(/(\s+)/);
          const fragment = document.createDocumentFragment();

          tokens.forEach(token => {
            if (!token) return;
            if (/^\s+$/.test(token)) {
              fragment.appendChild(document.createTextNode(token));
            } else {
              const span = document.createElement('span');
              span.className = 'word-slide';
              span.textContent = token;
              fragment.appendChild(span);
            }
          });

          child.replaceWith(fragment);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          wrapTextNodes(child);
        }
      });
    };

    wrapTextNodes(quote);
    quote.dataset.wordsPrepared = 'true';
  };

  const animatePhilosophyText = async () => {
    const container = document.querySelector('.philosophy-container');
    if (!container || container.classList.contains('philosophy-animated')) return;
    container.classList.add('philosophy-animated');

    const words = Array.from(container.querySelectorAll('.philosophy-text .word-slide'));
    words.forEach((word, index) => {
      word.style.transitionDelay = `${index * 0.04}s`;
    });

    requestAnimationFrame(() => {
      words.forEach(word => word.classList.add('visible'));
    });

    const metrics = Array.from(container.querySelectorAll('.philosophy-metrics .metric-item'));
    metrics.forEach((metric, index) => {
      setTimeout(() => {
        metric.classList.add('visible');
      }, 260 + index * 120);
    });
  };

  const revealTimelineSequence = async () => {
    const timelineSection = document.querySelector('.about-timeline.timeline-sequence');
    if (!timelineSection || timelineSection.classList.contains('timeline-sequence-done')) return;
    timelineSection.classList.add('timeline-sequence-done');

    const heading = timelineSection.querySelector('.timeline-heading');
    const wrapper = timelineSection.querySelector('.timeline-wrapper');
    const items = Array.from(timelineSection.querySelectorAll('.timeline-item'));

    let lineFill = null;
    let baseLineTop = 0;
    let markerCenters = [];

    if (wrapper) {
      lineFill = wrapper;
      const wrapperRect = wrapper.getBoundingClientRect();
      markerCenters = items.map(item => {
        const marker = item.querySelector('.timeline-marker');
        if (!marker) return null;
        const markerRect = marker.getBoundingClientRect();
        return markerRect.top - wrapperRect.top + markerRect.height / 2;
      }).filter(value => value !== null);

      if (markerCenters.length > 0) {
        baseLineTop = markerCenters[0];
        wrapper.style.setProperty('--timeline-line-top', `${baseLineTop}px`);
        wrapper.style.setProperty('--timeline-fill-height', '0px');
        wrapper.classList.add('line-fill-active');
      }
    }

    if (heading) {
      heading.classList.add('visible');
      await wait(220);
    }

    for (let i = 0; i < items.length; i += 1) {
      const marker = items[i].querySelector('.timeline-marker');
      const content = items[i].querySelector('.timeline-content-card');

      if (marker) {
        marker.classList.add('active');
        await wait(160);
      }
      if (content) {
        content.classList.add('visible');
        await wait(260);
      }

      if (lineFill && markerCenters[i + 1] != null) {
        const nextHeight = markerCenters[i + 1] - baseLineTop;
        wrapper.style.setProperty('--timeline-fill-height', `${nextHeight}px`);
        await wait(360);
      }
    }
  };

  setupPhilosophyQuoteWords();

  // ---------------------------------------------------------
  // 3. Dynamic Navbar Scroll Effect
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

  // ---------------------------------------------------------
  // 4. Scroll Reveal Animations (Intersection Observer)
  // ---------------------------------------------------------
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          if (entry.target.matches('.about-timeline.timeline-sequence')) {
            revealTimelineSequence();
          }
          if (entry.target.matches('.philosophy-container')) {
            animatePhilosophyText();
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
  // 5. Footer Auto Year Update
  // ---------------------------------------------------------
  const currentYearSpan = document.getElementById('current-year');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
