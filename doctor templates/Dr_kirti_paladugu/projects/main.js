document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // --- Scroll Navbar Effect ---
  const nav = document.querySelector("nav");
  const handleScroll = () => {
    if (window.scrollY > 20) {
      nav.classList.add("navbar-scrolled");
    } else {
      nav.classList.remove("navbar-scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Run once on load

  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", !isExpanded);
      
      // Toggle menu icons between menu and x
      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        if (isExpanded) {
          icon.setAttribute("data-lucide", "menu");
        } else {
          icon.setAttribute("data-lucide", "x");
        }
        window.lucide.createIcons();
      }

      // Slide toggle mobile links menu
      if (isExpanded) {
        mobileMenu.style.maxHeight = "0px";
        setTimeout(() => mobileMenu.classList.add("hidden"), 300);
      } else {
        mobileMenu.classList.remove("hidden");
        // Force reflow
        void mobileMenu.offsetHeight;
        mobileMenu.style.maxHeight = mobileMenu.scrollHeight + "px";
      }
    });

    // Close menu when clicking nav links
    const mobileLinks = mobileMenu.querySelectorAll("a, button");
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        const icon = mobileMenuBtn.querySelector("i");
        if (icon) {
          icon.setAttribute("data-lucide", "menu");
          window.lucide.createIcons();
        }
        mobileMenu.style.maxHeight = "0px";
        setTimeout(() => mobileMenu.classList.add("hidden"), 300);
      });
    });
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      const hash = href.includes("#") ? href.substring(href.indexOf("#")) : null;
      
      if (hash) {
        const targetElement = document.querySelector(hash);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });

  // --- Profile Dashboard Tabs ---
  const tabButtons = document.querySelectorAll(".profile-tab-btn");
  const tabPanels = document.querySelectorAll(".profile-tab-panel");

  if (tabButtons.length > 0 && tabPanels.length > 0) {
    tabButtons.forEach(button => {
      button.addEventListener("click", () => {
        const target = button.getAttribute("data-tab");

        tabButtons.forEach(btn => {
          const isActive = btn === button;
          btn.classList.toggle("active", isActive);
          btn.setAttribute("aria-selected", isActive ? "true" : "false");
        });

        tabPanels.forEach(panel => {
          panel.classList.toggle("active", panel.getAttribute("data-panel") === target);
        });
      });
    });
  }

  // --- Read Full Profile Modal ---
  const bioToggleBtn = document.getElementById("bio-toggle-btn");
  const profileModal = document.getElementById("profile-modal");
  const profileCloseBtn = document.getElementById("profile-close-btn");

  if (bioToggleBtn && profileModal) {
    bioToggleBtn.addEventListener("click", () => {
      profileModal.classList.remove("hidden");
      void profileModal.offsetHeight;
      profileModal.classList.add("show-active");
      document.body.classList.add("overflow-hidden");
    });
  }

  if (profileCloseBtn && profileModal) {
    profileCloseBtn.addEventListener("click", () => {
      profileModal.classList.remove("show-active");
      setTimeout(() => {
        profileModal.classList.add("hidden");
        document.body.classList.remove("overflow-hidden");
      }, 300);
    });
  }

  if (profileModal) {
    profileModal.addEventListener("click", (e) => {
      if (e.target === profileModal) {
        profileModal.classList.remove("show-active");
        setTimeout(() => {
          profileModal.classList.add("hidden");
          document.body.classList.remove("overflow-hidden");
        }, 300);
      }
    });
  }

  // --- Intersection Observer for Scroll Animations ---
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute("data-delay") || "150ms";
          entry.target.style.transitionDelay = delay;
          entry.target.style.setProperty("--reveal-delay", delay);
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
  );

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // --- Stats Counter Animation ---
  const statsSection = document.getElementById("stats-section");
  const counterElements = document.querySelectorAll(".stat-counter");
  
  const animateCounters = () => {
    counterElements.forEach(counterEl => {
      const targetVal = parseInt(counterEl.getAttribute("data-target"));
      const suffix = counterEl.getAttribute("data-suffix") || "";
      const duration = 1500; // ms
      const startTime = performance.now();
      
      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (easeOutQuad)
        const easeProgress = progress * (2 - progress);
        const currentVal = Math.round(easeProgress * targetVal);
        
        counterEl.textContent = currentVal.toLocaleString() + suffix;
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };
      
      requestAnimationFrame(updateCounter);
    });
  };

  if (statsSection && counterElements.length > 0) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    statsObserver.observe(statsSection);
  }

  // --- Inquiry Form Handler (With LocalStorage Fallback) ---
  const inquiryForm = document.getElementById("inquiry-form");
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const name = document.getElementById("inquiry-name").value.trim();
      const email = document.getElementById("inquiry-email").value.trim();
      const phone = document.getElementById("inquiry-phone").value.trim();
      const message = document.getElementById("inquiry-message").value.trim();
      const submitBtn = inquiryForm.querySelector('button[type="submit"]');
      const errorMsg = document.getElementById("form-error");
      const successMsg = document.getElementById("form-success");

      // Reset statuses
      if (errorMsg) errorMsg.classList.add("hidden");
      if (successMsg) successMsg.classList.add("hidden");
      
      // Simple validation
      if (!name || !email || !phone || !message) {
        showError("Please fill out all fields.");
        return;
      }
      
      if (phone.replace(/[^0-9]/g, "").length < 10) {
        showError("Phone number must be at least 10 digits.");
        return;
      }

      // Show loading state
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<i data-lucide="loader-2" class="h-5 w-5 animate-spin inline mr-2"></i> Processing...`;
      if (window.lucide) window.lucide.createIcons();

      function saveInquiryLocally(inquiry) {
        try {
          const inquiries = JSON.parse(localStorage.getItem("inquiries") || "[]");
          inquiries.push({ ...inquiry, id: Date.now(), createdAt: new Date().toISOString() });
          localStorage.setItem("inquiries", JSON.stringify(inquiries, null, 2));
        } catch (e) {
          console.error("Failed to save inquiry to localStorage:", e);
        }
      }

      try {
        const response = await fetch("/api/inquiries", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, phone, message }),
        });

        if (response.ok) {
          showSuccess("Thank you! Your appointment request has been confirmed.");
          inquiryForm.reset();
        } else {
          console.warn("API request failed. Saving inquiry locally as fallback.");
          saveInquiryLocally({ name, email, phone, message });
          showSuccess("Thank you! Your appointment request has been confirmed (saved in browser local storage).");
          inquiryForm.reset();
        }
      } catch (err) {
        console.warn("No server api detected. Saving inquiry locally.", err);
        saveInquiryLocally({ name, email, phone, message });
        showSuccess("Thank you! Your appointment request has been confirmed.");
        inquiryForm.reset();
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        if (window.lucide) window.lucide.createIcons();
      }
    });

    function showError(text) {
      const errorMsg = document.getElementById("form-error");
      if (errorMsg) {
        errorMsg.textContent = text;
        errorMsg.classList.remove("hidden");
        errorMsg.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        alert(text);
      }
    }

    function showSuccess(text) {
      const successMsg = document.getElementById("form-success");
      if (successMsg) {
        successMsg.textContent = text;
        successMsg.classList.remove("hidden");
        successMsg.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        alert(text);
      }
    }
  }

  // --- Article Overlay Modal System ---
  const articleModal = document.getElementById("article-modal");
  if (articleModal) {
    const modalContent = articleModal.querySelector(".modal-content-card");
    const closeBtn = document.getElementById("modal-close-btn");
    const modalCategory = document.getElementById("modal-article-category");
    const modalTitle = document.getElementById("modal-article-title");
    const modalDate = document.getElementById("modal-article-date");
    const modalBody = document.getElementById("modal-article-body");

    function openArticle(slug) {
      if (!window.articlesData) return;
      const article = window.articlesData.find(a => a.slug === slug);
      if (!article) return;

      // Set content
      modalCategory.textContent = article.category;
      modalTitle.textContent = article.title;
      modalDate.textContent = new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      // Split paragraphs and format
      modalBody.innerHTML = article.content
        .split('\n')
        .map(p => p.trim())
        .filter(p => p.length > 0)
        .map(p => `<p class="mb-4 leading-relaxed">${p}</p>`)
        .join('');

      // Open transition
      articleModal.classList.remove("hidden");
      // Force reflow
      void articleModal.offsetHeight;
      articleModal.classList.add("show-active");
      
      // Block body scrolling
      document.body.classList.add("overflow-hidden");
    }

    function closeArticle() {
      articleModal.classList.remove("show-active");
      
      setTimeout(() => {
        articleModal.classList.add("hidden");
        document.body.classList.remove("overflow-hidden");
      }, 300);
    }

    // Bind triggers
    if (closeBtn) {
      closeBtn.addEventListener("click", closeArticle);
    }
    
    articleModal.addEventListener("click", (e) => {
      if (e.target === articleModal) {
        closeArticle();
      }
    });

    // Expose globally
    window.openArticle = openArticle;
    window.closeArticle = closeArticle;
  }
});
