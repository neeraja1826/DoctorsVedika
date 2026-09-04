const initDoctorsVedika = () => {
  // ===== 3D Cylindrical Rotating Cards Engine (Smooth 60FPS + Drag/Swipe) =====
  const cylinderViewport = document.getElementById("cylinder-viewport");
  const cylinderStage = document.getElementById("cylinder-stage");

  if (cylinderViewport && cylinderStage) {
    let rotationAngle = 0;
    let autoSpeed = 0.22; // Smooth continuous rotation speed
    let isDragging = false;
    let startX = 0;
    let lastX = 0;
    let dragDistance = 0;
    let dragVelocity = 0;
    let isHovered = false;
    let animationFrameId = null;

    // Mouse & Touch Drag Controls
    const onPointerDown = (e) => {
      isDragging = true;
      startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      lastX = startX;
      dragDistance = 0;
      dragVelocity = 0;
      cylinderViewport.style.cursor = "grabbing";
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
      const deltaX = currentX - lastX;
      lastX = currentX;
      dragDistance += Math.abs(deltaX);
      dragVelocity = deltaX * 0.45;
      rotationAngle += deltaX * 0.35;
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      cylinderViewport.style.cursor = "grab";
    };

    // Prevent accidental click trigger when dragging
    const cards = cylinderStage.querySelectorAll(".cylinder-card a");
    cards.forEach((cardLink) => {
      cardLink.addEventListener("click", (e) => {
        if (dragDistance > 8) {
          e.preventDefault();
          e.stopPropagation();
        }
      });
    });

    // Hover slowdown
    cylinderViewport.addEventListener("mouseenter", () => {
      isHovered = true;
    });

    cylinderViewport.addEventListener("mouseleave", () => {
      isHovered = false;
      if (isDragging) onPointerUp();
    });

    // Pointer events
    cylinderViewport.addEventListener("mousedown", onPointerDown);
    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("mouseup", onPointerUp);

    // Touch events for mobile/tablet
    cylinderViewport.addEventListener("touchstart", onPointerDown, { passive: true });
    window.addEventListener("touchmove", onPointerMove, { passive: true });
    window.addEventListener("touchend", onPointerUp);

    // 60FPS Render Loop with Physics & Depth Dynamics
    const cardElements = Array.from(cylinderStage.querySelectorAll(".cylinder-card"));
    const totalCards = cardElements.length;
    const stepAngle = 360 / totalCards;

    const renderLoop = () => {
      if (isDragging) {
        // Dragging directly controls rotationAngle
      } else {
        // Inertia damping
        if (Math.abs(dragVelocity) > 0.02) {
          rotationAngle += dragVelocity;
          dragVelocity *= 0.94; // Smooth decay
        } else {
          dragVelocity = 0;
          // Auto-rotate when not dragged
          const currentSpeed = isHovered ? 0.04 : autoSpeed;
          rotationAngle += currentSpeed;
        }
      }

      // Apply transform to cylinder stage
      cylinderStage.style.transform = `rotateY(${rotationAngle}deg)`;

      // Subtle dynamic depth shading for cards based on facing angle
      const normalizedRot = ((rotationAngle % 360) + 360) % 360;
      cardElements.forEach((card, idx) => {
        const cardBaseAngle = idx * stepAngle;
        const currentCardAngle = (cardBaseAngle + normalizedRot) % 360;
        // Angles close to 0/360 or 180 (front vs back)
        const rad = (currentCardAngle * Math.PI) / 180;
        const cosVal = Math.cos(rad); // 1 = facing front, -1 = facing back

        if (cosVal > 0.1) {
          // Card is facing towards viewer
          card.style.opacity = "1";
          card.style.filter = `brightness(${0.85 + cosVal * 0.15})`;
          card.style.pointerEvents = "auto";
        } else {
          // Card is curved around back
          card.style.opacity = `${Math.max(0.25, 0.4 + cosVal * 0.35)}`;
          card.style.filter = "brightness(0.65)";
          card.style.pointerEvents = "none";
        }
      });

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();
  }

  // ===== Specialization Filter and Experience Sorting =====
  const specializationButtons = document.querySelectorAll(
    ".specialization-filters .filter-btn",
  );
  const mostExperiencedBtn = document.getElementById("btn-most-experienced");
  const cardsWrapper = document.getElementById("doctor-cards-grid") || document.querySelector(".cards-wrapper");

  if (cardsWrapper) {
    let allDoctors = Array.from(cardsWrapper.querySelectorAll(".doctor-item"));

    const sortByExperience = (doctors) => {
      return [...doctors].sort((a, b) => {
        const expA = parseInt(a.getAttribute("data-experience")) || 0;
        const expB = parseInt(b.getAttribute("data-experience")) || 0;
        return expB - expA; // Descending order
      });
    };

    const reorderCards = (doctors) => {
      cardsWrapper.innerHTML = "";
      doctors.forEach((doctor, index) => {
        // Remove show-in class to reset animation
        doctor.classList.remove('show-in');
        doctor.style.animation = 'none';
        doctor.style.opacity = '0';

        cardsWrapper.appendChild(doctor);

        // Trigger reflow to restart animation
        void doctor.offsetWidth;

        // Apply cardBounceIn animation with stagger
        doctor.style.animation = `cardBounceIn 0.65s cubic-bezier(0.2, 1, 0.3, 1) forwards ${index * 0.07}s`;
        doctor.classList.add('show-in');
      });
    };

    specializationButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const specialization = btn.textContent.trim();

        specializationButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

        let filteredDoctors = allDoctors.filter((doctor) => {
          if (specialization === "All Specializations") {
            return true;
          }
          const doctorSpec = doctor.getAttribute("data-specialization");
          return doctorSpec
            .toLowerCase()
            .includes(specialization.toLowerCase());
        });

        reorderCards(filteredDoctors);
      });
    });

    if (mostExperiencedBtn) {
      mostExperiencedBtn.addEventListener("click", () => {
        const sortedDoctors = sortByExperience(allDoctors);
        reorderCards(sortedDoctors);
        specializationButtons.forEach((b) => b.classList.remove("active"));
        mostExperiencedBtn.classList.add("active");
        mostExperiencedBtn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      });
    }

    // Live Search from Hero Bar
    const searchInput = document.getElementById("doctor-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (!query) {
          reorderCards(allDoctors);
          return;
        }
        const filtered = allDoctors.filter((doc) => {
          const text = doc.textContent.toLowerCase();
          const spec = (doc.getAttribute("data-specialization") || "").toLowerCase();
          return text.includes(query) || spec.includes(query);
        });
        reorderCards(filtered);
      });
    }
  }

  // hovered button effects
  document.querySelectorAll(".preview-btn").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0,0)";
    });
  });

  document.querySelectorAll(".doctor-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = (y / rect.height - 0.5) * 12;
      const rotateY = (x / rect.width - 0.5) * -12;

      card.style.transform = `
      scale(1.05)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
    `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "scale(1)";
    });
  });


  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
        }
      });
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll(".doctor-card, .doctor-minimal-card").forEach((card) => {
    observer.observe(card);
  });

  // Add scroll reveal animation to all text and elements with fade-up
  const fadeUpObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (el.classList.contains('premium-growth-card') || el.classList.contains('premium-hover-card')) {
          return;
        }
        if (entry.isIntersecting) {
          // Add visible to play entrance animation
          el.classList.add("visible");
        } else {
          // If this is an achievement card, remove visible so it can replay on re-entry
          if (el.classList.contains('achievement-card')) {
            el.classList.remove('visible');
          } else {
            // For other elements, stop observing after first reveal (keeps previous behavior)
            if (el.classList.contains('visible')) {
              fadeUpObserver.unobserve(el);
            }
          }
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  // Dynamically add fade-up to text elements that don't have it (excluding nav and small specific elements)
  document.querySelectorAll("h1, h2, h3, h4, p, li").forEach((el) => {
    if (!el.classList.contains("fade-up") &&
      !el.closest("nav") &&
      !el.closest(".doctor-card") &&
      !el.closest(".collaborators") &&
      !el.closest(".footer-bottom")) {
      el.classList.add("fade-up");
    }
  });

  document.querySelectorAll(".fade-up").forEach((el) => {
    if (el.classList.contains('premium-growth-card') || el.classList.contains('premium-hover-card')) {
      return;
    }
    fadeUpObserver.observe(el);
  });

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const revealHeroSubtitleWords = async () => {
    const words = Array.from(document.querySelectorAll('.hero-subtitle-word'));
    if (!words.length) return;
    await wait(220);
    words.forEach((word, index) => {
      setTimeout(() => word.classList.add('visible'), index * 70);
    });
  };

  revealHeroSubtitleWords();

  const whySection = document.getElementById('why');
  const collaboratorsContainer = document.querySelector('.collaborators-scroll-container');
  const revealWhySection = async () => {
    const words = Array.from(document.querySelectorAll('.why-word'));
    if (!words.length) return;

    await wait(100);
    words.forEach((word, index) => {
      setTimeout(() => word.classList.add('visible'), index * 10);
    });

    const cards = Array.from(document.querySelectorAll('#why .premium-hover-card.fade-up'));
    const cardDelay = words.length * 10 + 20;
    cards.forEach((card, index) => {
      setTimeout(() => card.classList.add('visible'), cardDelay + index * 10);
    });
  };

  const revealCollaboratorsSection = async () => {
    if (!collaboratorsContainer) return;

    const marquee = collaboratorsContainer.querySelector('.marquee-content');
    const profiles = Array.from(collaboratorsContainer.querySelectorAll('.collaborator-profile'));

    collaboratorsContainer.classList.add('visible');

    profiles.forEach((profile, index) => {
      setTimeout(() => profile.classList.add('visible'), 160 + index * 100);
    });

    if (marquee) {
      setTimeout(() => marquee.classList.remove('paused'), 160 + profiles.length * 100 + 120);
    }
  };

  if (whySection && 'IntersectionObserver' in window) {
    const whyObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealWhySection();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -80px 0px' });

    whyObserver.observe(whySection);
  } else {
    revealWhySection();
  }

  const collaboratorsRevealTarget = document.querySelector('.collaborators-scroll-container.fade-up');
  if (collaboratorsRevealTarget && 'IntersectionObserver' in window) {
    const collaboratorsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealCollaboratorsSection();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });

    collaboratorsObserver.observe(collaboratorsRevealTarget);
  } else {
    revealCollaboratorsSection();
  }

  // growth cards replay observer (cards re-play when section re-enters viewport)
  const growthCardObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('.premium-growth-card.fade-up').forEach((card) => {
    growthCardObserver.observe(card);
  });

  const sound = document.getElementById("hover-sound");
  if (sound) {
    document.querySelectorAll(".doctor-card").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        sound.currentTime = 0;
        sound.play().catch((e) => console.log("Audio play failed", e));
      });
    });
  }

  // ===== Card Bounce-In Animation on Scroll =====
  const cardsWrapperElement = document.querySelector(".cards-wrapper");
  if (cardsWrapperElement) {
    const cardAnimationObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const doctorItems = entry.target.querySelectorAll(".doctor-item");
          if (entry.isIntersecting) {
            // When entering viewport: reset and replay animations with stagger
            doctorItems.forEach((item, index) => {
              item.classList.remove("show-in");
              item.style.animation = "none";
              // Force reflow
              void item.offsetWidth;
              // Apply cardBounceIn animation with staggered delay
              item.style.animation = `cardBounceIn 0.65s cubic-bezier(0.2, 1, 0.3, 1) forwards ${index * 0.07}s`;
              // Add class for any CSS hooks
              item.classList.add("show-in");
            });
          } else {
            // When leaving viewport: remove class and clear animation so it can replay later
            doctorItems.forEach((item) => {
              item.classList.remove("show-in");
              item.style.animation = "none";
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    cardAnimationObserver.observe(cardsWrapperElement);
  }

  // ===== Dashboard image slider controls =====
  const dashSliderEl = document.querySelector(".Dashboard-images .slider");
  const dashPrevBtn = document.querySelector(".slider-btn.prev");
  const dashNextBtn = document.querySelector(".slider-btn.next");
  let dashSlideIndex = 0;
  if (dashSliderEl && dashPrevBtn && dashNextBtn) {
    const totalSlides = dashSliderEl.children.length;
    dashPrevBtn.addEventListener("click", () => {
      dashSlideIndex = (dashSlideIndex - 1 + totalSlides) % totalSlides;
      const pct = (dashSlideIndex / totalSlides) * 100;
      dashSliderEl.style.transform = `translateX(-${pct}%)`;
    });
    dashNextBtn.addEventListener("click", () => {
      dashSlideIndex = (dashSlideIndex + 1) % totalSlides;
      const pct = (dashSlideIndex / totalSlides) * 100;
      dashSliderEl.style.transform = `translateX(-${pct}%)`;
    });
  }

  // ===== FAQ Accordion =====
  const faqItems = document.querySelectorAll(".faq-accordion-card, .faq-item");
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const content = item.querySelector(".faq-content");

    if (trigger && content) {
      trigger.addEventListener("click", () => {
        const isActive = item.classList.contains("active");

        // Close other items
        faqItems.forEach((otherItem) => {
          if (otherItem !== item && otherItem.classList.contains("active")) {
            otherItem.classList.remove("active");
            otherItem.querySelector(".faq-content").style.maxHeight = null;
            otherItem.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
          }
        });

        // Toggle current item
        if (isActive) {
          item.classList.remove("active");
          content.style.maxHeight = null;
          trigger.setAttribute("aria-expanded", "false");
        } else {
          item.classList.add("active");
          content.style.maxHeight = (content.scrollHeight + 20) + "px";
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    }
  });

  // ===== Luxury Article Reader Modal System =====
  const articleModal = document.getElementById("article-reader-modal");
  const modalCloseBtn = document.getElementById("article-modal-close");
  const openArticleBtns = document.querySelectorAll(".open-article-btn");

  const articlesDatabase = {
    "article-keerthi-breast": {
      category: "Surgical Oncology & Breast Care",
      title: "Breast Cancer: Early Warning Signs, Staging, Lumpectomy & Advanced Reconstruction",
      readTime: "5 Min Read",
      dateAward: "Published by Dr. M.S.S. Keerthi (Hills Onco Care)",
      image: "doctor templates/Dr_MSS_Keerthi/assets/breast_cancer.jpg",
      authorName: "Dr. MSS Keerthi",
      authorRole: "Senior Surgical Oncologist & Robotic Surgeon",
      authorImg: "images/avatar_keerthi.jpg",
      doctorLink: "Dr_MSS_Keerthi.html",
      content: `
        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-ribbon"></i> Clinical Oncology Guide by Dr. Keerthi</h4>
          <p>With over 17+ years of surgical oncology practice and 4,000+ cancer surgeries performed at <strong>Hills Gastro &amp; Onco Care</strong> and <strong>Apollo Hospital Secunderabad</strong>, Dr. M.S.S. Keerthi provides comprehensive guidance on modern breast cancer diagnostics and oncoplastic procedures.</p>
        </div>

        <h2>1. What is Breast Cancer &amp; Cellular Subtypes?</h2>
        <p>Breast cancer originates in the epithelial cells of the milk ducts or lobules. Classification is based on receptor biomarkers:</p>
        <ul class="article-key-list">
          <li><i class="fa-solid fa-circle-check"></i> <strong>Ductal Carcinoma In Situ (DCIS):</strong> Non-invasive cancer contained strictly within the milk ducts.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Invasive Ductal Carcinoma (IDC):</strong> Accounts for ~80% of all breast cancers, invading nearby breast stroma.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Triple-Negative Breast Cancer (TNBC):</strong> Lacks ER, PR, and HER2 receptors; responds best to precision chemotherapy &amp; immunotherapy.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>HER2-Positive Breast Cancer:</strong> Characterized by HER2 protein overexpression; highly responsive to targeted monoclonal antibody therapies.</li>
        </ul>

        <h2>2. Early Symptoms &amp; Warning Flags</h2>
        <p>A painless firm lump or thickening in the breast or axillary (underarm) area, skin dimpling with an orange-peel (peau d'orange) appearance, spontaneous nipple retraction, or bloody discharge. Regular monthly self-examination is critical for early detection.</p>

        <h2>3. Advanced Surgical &amp; Oncoplastic Techniques</h2>
        <p>1. <strong>Breast Conservation Surgery (Lumpectomy):</strong> Removal of the tumour with clear margins while preserving natural breast contour.</p>
        <p>2. <strong>Sentinel Lymph Node Biopsy (SLNB):</strong> Minimally invasive dye-guided axillary assessment preventing unnecessary arm lymphedema.</p>
        <p>3. <strong>Skin-Sparing &amp; Nipple-Sparing Mastectomy:</strong> Combined with immediate autologous or implant-based breast reconstruction.</p>

        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-user-doctor"></i> Consultation &amp; Multidisciplinary Care</h4>
          <p>Early-stage breast cancers have a <strong>5-year survival rate exceeding 95%</strong>. Consult Dr. M.S.S. Keerthi at Hills Gastro &amp; Onco Care or Apollo Hospital for comprehensive personalized surgical planning.</p>
        </div>
      `
    },

    "article-keerthi-stomach": {
      category: "GI Oncology & Gastric Surgery",
      title: "Stomach (Gastric) Cancer: Early Symptoms, Upper GI Endoscopy & Gastrectomy",
      readTime: "5 Min Read",
      dateAward: "Published by Dr. M.S.S. Keerthi (Hills Onco Care)",
      image: "https://www.hillsoncocare.com/wp-content/uploads/2023/11/Stomach-Cancer-1.jpg",
      authorName: "Dr. MSS Keerthi",
      authorRole: "Senior Surgical Oncologist & Robotic Surgeon",
      authorImg: "images/avatar_keerthi.jpg",
      doctorLink: "Dr_MSS_Keerthi.html",
      content: `
        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-stethoscope"></i> Gastric Oncology Protocol</h4>
          <p>Gastric cancer often presents with non-specific dyspeptic symptoms. Early high-definition upper GI endoscopy and specialist surgical oncology evaluation are vital for curative surgical resection.</p>
        </div>

        <h2>1. Pathology &amp; Risk Factors</h2>
        <p>Gastric Adenocarcinoma accounts for over 90% of stomach malignancies. Primary risk factors include chronic <em>Helicobacter pylori</em> infection, chronic atrophic gastritis, high dietary intake of smoked and salt-cured foods, and tobacco use.</p>

        <h2>2. Clinical Presentation &amp; Diagnostic Protocol</h2>
        <ul class="article-key-list">
          <li><i class="fa-solid fa-circle-check"></i> Persistent epigastric fullness and early satiety after small meals.</li>
          <li><i class="fa-solid fa-circle-check"></i> Unexplained significant weight loss and iron-deficiency anemia.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Upper GI Video Endoscopy &amp; Biopsy:</strong> Definitive diagnostic gold standard.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Contrast-Enhanced CT &amp; Endoscopic Ultrasound (EUS):</strong> Accurate T &amp; N staging for depth of invasion.</li>
        </ul>

        <h2>3. Minimally Invasive Keyhole &amp; Robotic Gastrectomy</h2>
        <p>Dr. Keerthi routinely performs minimal access subtotal and total gastrectomies with radical D2 lymphadenectomy using laparoscopic and robotic platforms. Patients benefit from reduced blood loss, minimal wound morbidity, and accelerated return of intestinal motility.</p>

        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-hospital-user"></i> Second Opinion &amp; Surgery Planning</h4>
          <p>Schedule a priority consultation with Dr. M.S.S. Keerthi at Hills Gastro &amp; Onco Care (Kompally) or Apollo Hospital (Secunderabad) for advanced gastric oncology evaluation.</p>
        </div>
      `
    },

    "article-keerthi-colon": {
      category: "Colorectal Oncology & Robotic Surgery",
      title: "Colon & Colorectal Cancer: Screening Polyps, Bowel Changes & Robotic Colectomy",
      readTime: "5 Min Read",
      dateAward: "Published by Dr. M.S.S. Keerthi (Hills Onco Care)",
      image: "https://www.hillsoncocare.com/wp-content/uploads/2023/11/Colon-Cancer-1.jpg",
      authorName: "Dr. MSS Keerthi",
      authorRole: "Senior Surgical Oncologist & Robotic Surgeon",
      authorImg: "images/avatar_keerthi.jpg",
      doctorLink: "Dr_MSS_Keerthi.html",
      content: `
        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-notes-medical"></i> Colorectal Cancer Awareness</h4>
          <p>Colorectal cancer almost always arises from precursor adenomatous polyps over a 5 to 10-year window. Timely screening colonoscopy allows polyp removal before cancer develops.</p>
        </div>

        <h2>1. Understanding the Adenoma-to-Carcinoma Sequence</h2>
        <p>Colorectal adenocarcinoma develops via progressive genetic mutations (APC, KRAS, TP53). Routine screening starting at age 45 (or earlier for those with a family history) significantly decreases mortality.</p>

        <h2>2. Warning Symptoms to Never Ignore</h2>
        <ul class="article-key-list">
          <li><i class="fa-solid fa-circle-check"></i> <strong>Persistent Bowel Habit Alteration:</strong> Diarrhea or constipation lasting more than 3 weeks.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Occult or Frank Rectal Bleeding:</strong> Dark or bright red blood in stools.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Unexplained Fatigue &amp; Anemia:</strong> Often caused by chronic silent cecal/ascending colon tumor bleeding.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Cramping Abdominal Discomfort:</strong> Sensation of incomplete rectal evacuation (tenesmus).</li>
        </ul>

        <h2>3. Robotic-Assisted &amp; Laparoscopic Colectomy</h2>
        <p>Complete mesocolic excision (CME) and total mesorectal excision (TME) with high vascular ligation are performed via 3D robotic keyhole surgery. This ensures radical lymph node clearance while preserving pelvic autonomic nerves for optimal urinary and sexual function.</p>

        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-calendar-check"></i> Connect with Dr. Keerthi</h4>
          <p>For colorectal cancer screening, second opinions, or minimally invasive surgical resections, contact Hills Gastro &amp; Onco Care or Apollo Hospital.</p>
        </div>
      `
    },

    "article-babu": {
      category: "Award-Winning GI Research",
      title: "SMAD4 Gene Mutations in Pancreatic Ductal Adenocarcinoma & Modern Laparoscopic Pancreas Trials",
      readTime: "5 Min Read",
      dateAward: "IASG Best Paper Award (GEM Hospital)",
      image: "images/blog_pancreatic_surgery.jpg",
      authorName: "Dr. N. Subrahmaneswara Babu",
      authorRole: "Consultant Surgical Gastroenterologist",
      authorImg: "images/avatar_babu.jpg",
      doctorLink: "Dr_N_Subrahmaneswara_Babu.html",
      content: `
        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-award"></i> Clinical Study Highlight</h4>
          <p>This clinical paper received the prestigious <strong>Best Paper Award at the IASG National Conference</strong> for pioneering work in genetic biomarkers and minimally invasive pancreatic head tumor resections.</p>
        </div>

        <h2>1. Clinical Background &amp; SMAD4 Genetic Profiling</h2>
        <p>Pancreatic ductal adenocarcinoma (PDAC) remains among the most oncologically challenging malignancies of the digestive tract. The <em>SMAD4</em> (DPC4) tumor suppressor gene plays a critical regulatory role in transforming growth factor-beta (TGF-β) signaling pathways. Loss of SMAD4 protein expression is observed in approximately 50–55% of surgically resected pancreatic carcinomas and is strongly correlated with widespread metastatic dissemination and aggressive regional lymph node involvement.</p>

        <h2>2. World's First Randomized Controlled Laparoscopic Pancreas Trial</h2>
        <p>As co-investigators in the world's first randomized clinical trial comparing <strong>Laparoscopic vs. Open Pancreatoduodenectomy (Whipple Procedure)</strong> at GEM Hospital &amp; Research Center under pioneer Dr. C. Palanivelu, we evaluated long-term oncological radicality and perioperative safety.</p>
        <ul class="article-key-list">
          <li><i class="fa-solid fa-circle-check"></i> <strong>Equivalent R0 Resection Margins:</strong> Clear microscopic margins (R0) were achieved in 93.4% of laparoscopic Whipple cases.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>42% Reduction in Intraoperative Blood Loss:</strong> 3D high-magnification laparoscopy facilitated meticulous vascular control along the superior mesenteric vein (SMV) and portal vein.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Accelerated Postoperative Recovery:</strong> Patients experienced earlier return of bowel function and average hospital discharge 3.5 days sooner.</li>
        </ul>

        <h2>3. Surgical Protocol &amp; Retroperitoneal Dissection</h2>
        <p>Precision laparoscopy enables magnified visualization of retroperitoneal neural plexuses. By utilizing an artery-first approach to the Superior Mesenteric Artery (SMA), surgeons can assess resectability before irreversible surgical commitments are made, thereby reducing the incidence of positive posterior margins and minimizing post-pancreatectomy hemorrhage.</p>

        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-stethoscope"></i> Clinical Conclusion</h4>
          <p>Laparoscopic pancreatic resections performed in high-volume hepatobiliary centers offer superior perioperative recovery without compromising long-term oncological radicality.</p>
        </div>
      `
    },

    "article-mrudula": {
      category: "Nanotech Periodontics",
      title: "Drug-Loaded Alginate-Chitosan Nanoparticles for Periodontal Therapy & Localized Regeneration",
      readTime: "4 Min Read",
      dateAward: "MDS Research Distinction (University 3rd Rank)",
      image: "images/blog_dental_nanotech.jpg",
      authorName: "Dr. G. Mrudula",
      authorRole: "Chief Periodontist & Implantologist",
      authorImg: "images/avatar_mrudula.jpg",
      doctorLink: "Dr_G_Mrudula.html",
      content: `
        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-flask-vial"></i> Dental Nanomedicine Innovation</h4>
          <p>Published dental science research evaluating the sustained subgingival release of biodegradable polymeric nanoparticles loaded with broad-spectrum antimicrobials in the management of severe chronic periodontitis.</p>
        </div>

        <h2>1. The Challenge of Conventional Periodontal Antimicrobials</h2>
        <p>Periodontitis is driven by subgingival anaerobic bacterial biofilms. Systemic antibiotic administration frequently leads to gastrointestinal side effects, while conventional local irrigation solutions are rapidly flushed out by continuous gingival crevicular fluid (GCF) turnover within minutes.</p>

        <h2>2. Alginate-Chitosan Polymer Nanocarrier Formulation</h2>
        <p>Dr. Mrudula engineered cross-linked <strong>Alginate-Chitosan Nanoparticles</strong> encapsulated with potent antimicrobial agents (Doxycycline, Tetracycline, and Ciprofloxacin). Chitosan possesses intrinsic mucoadhesive properties that bind electrostatically to the negatively charged periodontal pocket wall.</p>
        <ul class="article-key-list">
          <li><i class="fa-solid fa-circle-check"></i> <strong>14-Day Sustained Therapeutic Release:</strong> Constant local antibiotic concentration maintained above Minimum Inhibitory Concentration (MIC90).</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>94.2% Reduction in Pathogen Biofilm Load:</strong> Dramatic suppression of red-complex periodontal pathogens.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Zero Systemic Toxicity:</strong> Localized subgingival delivery safe for diabetic and medically compromised patients.</li>
        </ul>

        <h2>3. Synergistic Bone Regeneration with PRF</h2>
        <p>When combined with Platelet-Rich Fibrin (PRF) and piezoelectric corticotomy debridement, targeted nanoparticle delivery promoted osteoblast adhesion, significantly reducing probing pocket depths (PPD) by an average of 3.8mm.</p>

        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-tooth"></i> Clinical Takeaway</h4>
          <p>Drug-loaded alginate-chitosan nanoparticles represent a breakthrough in non-surgical periodontal therapy, offering pain-free, needle-free subgingival administration with superior long-term tissue regeneration.</p>
        </div>
      `
    },

    "article-kishore": {
      category: "Maxillofacial Surgery",
      title: "3D Dynamic Navigation & Resection of Complex Jaw Fibro-Osseous Lesions",
      readTime: "5 Min Read",
      dateAward: "AO CMF Clinical Paper & Protocols",
      image: "images/blog_maxillofacial_surgery.jpg",
      authorName: "Dr. P. Krishna Kishore",
      authorRole: "Consultant Maxillofacial Surgeon",
      authorImg: "images/avatar_krishna_kishore.jpg",
      doctorLink: "Dr_P_Krishna_Kishore.html",
      content: `
        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-bone"></i> Maxillofacial Surgical Protocol</h4>
          <p>A clinical study on pre-surgical 3D CBCT computer planning, piezoelectric resection guides, autogenous iliac bone grafting, and Quad Zygomatic implants for extensive mandibular and maxillary reconstruction.</p>
        </div>

        <h2>1. Maxillofacial Fibro-Osseous Pathology</h2>
        <p>Benign fibro-osseous lesions of the craniofacial skeleton—such as ossifying fibroma and fibrous dysplasia—involve replacement of normal bone by cellular fibrous tissue. Surgical intervention must achieve complete disease clearance while strictly preserving vital neurovascular structures.</p>

        <h2>2. Computer-Guided 3D Virtual Surgical Planning</h2>
        <p>Using sub-millimeter Cone Beam Computed Tomography (CBCT) datasets, patient-specific 3D virtual anatomical models are generated to plan osteotomy cut margins with 0.2mm precision.</p>
        <ul class="article-key-list">
          <li><i class="fa-solid fa-circle-check"></i> <strong>Inferior Alveolar Nerve Sparing:</strong> Ultrasonic piezoelectric bone surgery prevents thermal or mechanical nerve traction injury.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Patient-Specific Titanium Plates:</strong> Custom pre-bent reconstruction plates reduce operating room time by over 45 minutes.</li>
          <li><i class="fa-solid fa-circle-check"></i> <strong>Autogenous Iliac Bone Grafting:</strong> Corticocancellous bone blocks harvested from the iliac crest restore jawbone structural volume.</li>
        </ul>

        <h2>3. Quad Zygomatic &amp; Pterygoid Implant Rehabilitation</h2>
        <p>For severe maxillary defects, immediate basal anchorage into the zygomatic cheekbones and pterygoid plates provides fixed prosthetic teeth within 72 hours, eliminating the need for delayed multi-stage bone grafting.</p>

        <div class="article-highlight-box">
          <h4><i class="fa-solid fa-hospital-user"></i> Conclusion</h4>
          <p>Integrating 3D CBCT digital navigational templates with autogenous bone grafting achieves optimal facial symmetry, complete pathological clearance, and immediate oral rehabilitation.</p>
        </div>
      `
    }
  };

  // Open modal handler
  const openArticleModal = (articleId) => {
    const article = articlesDatabase[articleId];
    const modalEl = document.getElementById("article-reader-modal");
    if (!article || !modalEl) {
      console.warn("Cannot open article modal: missing article or modal element", articleId);
      return;
    }

    // Populate Modal Content safely
    const modalImg = document.getElementById("modal-article-img");
    if (modalImg && article.image) modalImg.src = article.image;

    const modalCat = document.getElementById("modal-article-category");
    if (modalCat) modalCat.textContent = article.category || "Clinical Article";

    const modalTime = document.getElementById("modal-article-time");
    if (modalTime) {
      const span = modalTime.querySelector("span");
      if (span) span.textContent = article.readTime || "5 Min Read";
    }

    const modalDate = document.getElementById("modal-article-date");
    if (modalDate) {
      const span = modalDate.querySelector("span");
      if (span) span.textContent = article.dateAward || "Verified Guide";
    }

    const modalTitle = document.getElementById("modal-article-title");
    if (modalTitle) modalTitle.textContent = article.title || "";
    
    const modalAuthImg = document.getElementById("modal-article-author-img");
    if (modalAuthImg && article.authorImg) modalAuthImg.src = article.authorImg;

    const modalAuthName = document.getElementById("modal-article-author-name");
    if (modalAuthName) modalAuthName.textContent = article.authorName || "";

    const modalAuthRole = document.getElementById("modal-article-author-role");
    if (modalAuthRole) modalAuthRole.textContent = article.authorRole || "";

    const modalDocLink = document.getElementById("modal-article-doctor-link");
    if (modalDocLink) modalDocLink.href = article.doctorLink || "#";

    const modalCtaBtn = document.getElementById("modal-article-cta-btn");
    if (modalCtaBtn) modalCtaBtn.href = article.doctorLink || "#";

    const modalContent = document.getElementById("modal-article-content");
    if (modalContent) modalContent.innerHTML = article.content || "";

    // Show modal & disable body scroll
    modalEl.classList.add("active");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  // Close modal handler
  const closeArticleModal = () => {
    if (!articleModal) return;
    articleModal.classList.remove("active");
    articleModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  // Attach card and button click listeners (Everywhere on card is clickable)
  const articlesGrid = document.getElementById("articles-grid");
  if (articlesGrid) {
    articlesGrid.addEventListener("click", (e) => {
      const cardOrBtn = e.target.closest(".open-article-card, .open-article-btn, [data-article-id]");
      if (cardOrBtn) {
        e.preventDefault();
        const articleId = cardOrBtn.getAttribute("data-article-id");
        if (articleId) {
          openArticleModal(articleId);
        }
      }
    });
  }

  const openCards = document.querySelectorAll(".open-article-card, .open-article-btn");
  openCards.forEach((el) => {
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const articleId = el.getAttribute("data-article-id");
        if (articleId) {
          openArticleModal(articleId);
        }
      }
    });
  });

  // Category Filter Pills Interactive Logic
  const filterBtns = document.querySelectorAll(".article-filter-btn");
  const articleCards = document.querySelectorAll("#articles-grid .blog-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      articleCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (selectedFilter === "all" || category === selectedFilter) {
          card.classList.remove("is-hidden");
          card.style.opacity = "0";
          card.style.transform = "translateY(12px)";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 30);
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeArticleModal);
  }

  if (articleModal) {
    articleModal.addEventListener("click", (e) => {
      if (e.target === articleModal || e.target.classList.contains("article-modal-container")) {
        closeArticleModal();
      }
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && articleModal && articleModal.classList.contains("active")) {
      closeArticleModal();
    }
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initDoctorsVedika);
} else {
  initDoctorsVedika();
}
