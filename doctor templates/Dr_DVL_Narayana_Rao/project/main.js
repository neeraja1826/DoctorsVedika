// Main JS functionality for Dr. D.V.L. Narayana Rao static website

// ===== APPOINTMENT BOOKING FUNCTIONALITY =====
document.addEventListener('DOMContentLoaded', function() {
  
  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Get form elements
  const appointmentForm = document.getElementById('appointmentForm');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  // Set minimum date to today for appointment date picker
  const dateInput = appointmentForm ? appointmentForm.querySelector('input[name="appointmentDate"]') : null;
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
    dateInput.setAttribute('required', 'true');
  }

  // Set minimum time input to available hours (10:00 AM - 5:00 PM)
  const timeInput = appointmentForm ? appointmentForm.querySelector('select[name="appointmentTime"]') : null;
  if (timeInput) {
    timeInput.setAttribute('required', 'true');
  }

  // Mobile menu toggle
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileNav.classList.toggle('active');
    });
  }

  // Close mobile menu when link is clicked
  document.querySelectorAll('.mobile-nav-link, .form-btn').forEach(link => {
    link.addEventListener('click', function() {
      mobileNav.classList.remove('active');
    });
  });

  // Form submission handler
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Get form values using FormData API
      const formData = new FormData(appointmentForm);
      const name = formData.get('name').trim();
      const phone = formData.get('phone').trim();
      const email = formData.get('email').trim();
      const appointmentDate = formData.get('appointmentDate');
      const appointmentTime = formData.get('appointmentTime');
      const symptoms = formData.get('symptoms').trim();

      // Validation
      if (!validateForm(name, phone, email, appointmentDate, appointmentTime, symptoms)) {
        return;
      }

      // Create appointment object
      const appointment = {
        id: Date.now(),
        name: name,
        phone: phone,
        email: email,
        appointmentDate: appointmentDate || 'Not specified',
        appointmentTime: appointmentTime || 'Not specified',
        symptoms: symptoms,
        bookedDate: new Date().toLocaleString(),
        status: 'Pending'
      };

      // Save to local storage
      saveAppointment(appointment);

      // Show success message
      showNotification('success', 'Appointment Requested!', `Your appointment request has been submitted. We'll contact you at ${phone} to confirm.`);

      // Reset form
      appointmentForm.reset();

      // Optionally send email (in production, use backend API)
      sendConfirmationEmail(appointment);
    });
  }

  // Form validation function
  function validateForm(name, phone, email, appointmentDate, appointmentTime, symptoms) {
    // Name validation
    if (!name || name.length < 2) {
      showNotification('error', 'Invalid Name', 'Please enter a valid name (at least 2 characters)');
      return false;
    }

    // Phone validation (Indian format)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phone || !phoneRegex.test(phone.replace(/\D/g, ''))) {
      showNotification('error', 'Invalid Phone', 'Please enter a valid 10-digit Indian phone number');
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      showNotification('error', 'Invalid Email', 'Please enter a valid email address');
      return false;
    }

    if (!appointmentDate) {
      showNotification('error', 'Select a Date', 'Please choose a preferred appointment date');
      return false;
    }

    if (!appointmentTime) {
      showNotification('error', 'Select a Time', 'Please choose a preferred appointment time');
      return false;
    }

    if (!symptoms || symptoms.length < 5) {
      showNotification('error', 'Symptoms Required', 'Please briefly describe your symptoms or concerns');
      return false;
    }

    return true;
  }

  // Save appointment to local storage
  function saveAppointment(appointment) {
    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    appointments.push(appointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }

  // Show notification toast
  function showNotification(type, title, message) {
    // Create toast container if it doesn't exist
    let toastContainer = document.getElementById('toastContainer');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toastContainer';
      toastContainer.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
        max-width: 400px;
      `;
      document.body.appendChild(toastContainer);
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.style.cssText = `
      background: ${type === 'success' ? '#10b981' : '#ef4444'};
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideIn 0.3s ease-out;
      font-weight: 500;
    `;

    toast.innerHTML = `
      <div style="display: flex; align-items: flex-start; gap: 10px;">
        <div style="flex-shrink: 0; margin-top: 2px;">
          ${type === 'success' ? '✓' : '✕'}
        </div>
        <div>
          <div style="font-weight: 600; margin-bottom: 4px;">${title}</div>
          <div style="font-size: 14px; opacity: 0.9;">${message}</div>
        </div>
      </div>
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `;
    if (!document.querySelector('style[data-toast]')) {
      style.setAttribute('data-toast', 'true');
      document.head.appendChild(style);
    }

    toastContainer.appendChild(toast);

    // Auto remove after 4 seconds
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // Send confirmation email (mock function - would call backend in production)
  function sendConfirmationEmail(appointment) {
    // In production, you would make an API call here
    console.log('Sending confirmation email to:', appointment.email);
    
    // Example of how you would call a backend API:
    // fetch('/api/send-confirmation', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(appointment)
    // })
  }

  // Smooth scroll to sections
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Reveal animations on scroll
  observeElements();
});

// Intersection Observer for scroll animations
function observeElements() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
}

// Get all booked appointments (for admin purposes)
function getAppointments() {
  return JSON.parse(localStorage.getItem('appointments')) || [];
}

// View appointments in console
window.viewAppointments = function() {
  const appointments = getAppointments();
  console.table(appointments);
  return appointments;
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- 1. Header Scroll Effect ---
  const header = document.querySelector("header");
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll);
  // Run on load in case page is refreshed already scrolled
  handleScroll();

  // --- 2. Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("active");
      
      // Toggle Lucide Menu/X icon
      const icon = mobileMenuBtn.querySelector("i");
      if (icon) {
        const currentIcon = icon.getAttribute("data-lucide");
        if (currentIcon === "menu") {
          icon.setAttribute("data-lucide", "x");
        } else {
          icon.setAttribute("data-lucide", "menu");
        }
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      }
    });

    // Close mobile nav when clicking on a link
    const mobileLinks = mobileNav.querySelectorAll(".mobile-nav-link");
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("active");
        const icon = mobileMenuBtn.querySelector("i");
        if (icon) {
          icon.setAttribute("data-lucide", "menu");
          if (typeof lucide !== 'undefined') {
            lucide.createIcons();
          }
        }
      });
    });
  }

  // --- 3. Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-zoom");
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-active");
        revealObserver.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // --- 4. Stats Counter Animation ---
  const statsSection = document.querySelector(".stats-section");
  const statNumbers = document.querySelectorAll(".stat-number");
  let countCompleted = false;

  const animateValue = (obj, start, end, duration, suffix = "") => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const val = Math.floor(progress * (end - start) + start);
      obj.innerHTML = val + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        obj.innerHTML = end + suffix;
      }
    };
    window.requestAnimationFrame(step);
  };

  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countCompleted) {
          countCompleted = true; // Run once
          statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute("data-target"), 10);
            const suffix = stat.getAttribute("data-suffix") || "";
            animateValue(stat, 0, target, 2000, suffix);
          });
          statsObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });
    
    statsObserver.observe(statsSection);
  }

  // --- 5. Interactive Media Modal ---
  const videoElements = document.querySelectorAll("[data-video-id]");
  const videoModal = document.getElementById("videoModal");
  const modalIframe = document.getElementById("modalIframe");
  const modalClose = document.getElementById("modalClose");

  if (videoModal && modalIframe && modalClose) {
    // Open modal on click
    videoElements.forEach(elem => {
      elem.addEventListener("click", () => {
        const videoId = elem.getAttribute("data-video-id");
        modalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
        videoModal.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent background scroll
      });
    });

    // Close modal functions
    const closeModal = () => {
      videoModal.classList.remove("active");
      modalIframe.src = "";
      document.body.style.overflow = ""; // Restore scroll
    };

    modalClose.addEventListener("click", closeModal);
    videoModal.addEventListener("click", (e) => {
      // Close only if clicking outside the modal content container
      if (e.target === videoModal) {
        closeModal();
      }
    });

    // Close on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && videoModal.classList.contains("active")) {
        closeModal();
      }
    });
  }

  // Appointment booking is handled in the main form submission logic above.

  // --- 7. SumanTV Awards Word splitting choreography ---
  const awardsTitle = document.querySelector(".awards-title");
  const awardsDesc = document.querySelector(".awards-desc");
  const awardsQuoteText = document.querySelector(".awards-quote-text");
  const awardsQuoteAuthor = document.querySelector(".awards-quote-author");

  if (awardsTitle && awardsDesc && awardsQuoteText && awardsQuoteAuthor) {
    let currentDelay = 0.9; // Starts exactly after the 0.8s card popup animation completes

    const splitWords = (element, startDelay, step) => {
      const text = element.textContent.trim();
      const words = text.split(/\s+/);
      element.innerHTML = "";
      
      words.forEach((word, index) => {
        const span = document.createElement("span");
        span.className = "reveal-word";
        span.textContent = word;
        span.style.transitionDelay = `${startDelay + index * step}s`;
        element.appendChild(span);
        if (index < words.length - 1) {
          element.appendChild(document.createTextNode(" "));
        }
      });
      return startDelay + words.length * step;
    };

    // Split title
    currentDelay = splitWords(awardsTitle, currentDelay, 0.05);
    currentDelay += 0.05;

    // Split description
    currentDelay = splitWords(awardsDesc, currentDelay, 0.03);
    currentDelay += 0.1;

    // Split quote text
    currentDelay = splitWords(awardsQuoteText, currentDelay, 0.03);
    currentDelay += 0.05;

    // Split quote author
    splitWords(awardsQuoteAuthor, currentDelay, 0.04);
  }
});
