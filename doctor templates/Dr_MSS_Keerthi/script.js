/**
 * Interactive Vanilla JavaScript for Dr. V. V. S. Chandrasekharam static website
 * Replaces React state management, hooks, and Framer Motion with optimized browser APIs.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Hero Typewriter and Philosophy word animations (adapted from Dr_N template)
    const heroTypewriter = document.getElementById('hero-typewriter');
    const heroDesc = document.querySelector('.hero-desc');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroStats = document.querySelector('.hero-quick-stats');

    if (heroDesc) heroDesc.classList.add('fade-in-after-type');
    if (heroButtons) heroButtons.classList.add('fade-in-after-type');
    if (heroStats) heroStats.classList.add('fade-in-after-type');

    if (heroTypewriter) {
        const heroPrefix = 'Leading Cancer Care with ';
        const heroGradient = 'Precision';
        let currentIndex = 0;
        const fullLength = heroPrefix.length + heroGradient.length;
        const typingSpeed = 40;

        const revealHeroContent = () => {
            if (heroDesc) heroDesc.classList.add('visible');
            heroTypewriter.classList.add('typing-done');

            if (heroButtons) setTimeout(() => heroButtons.classList.add('visible'), 220);
            if (heroStats) setTimeout(() => heroStats.classList.add('visible'), 420);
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
        const container = document.querySelector('.philosophy-text');
        if (!container || container.classList.contains('philosophy-animated')) return;
        container.classList.add('philosophy-animated');

        const words = Array.from(container.querySelectorAll('.word-slide'));
        words.forEach((word, index) => {
            word.style.transitionDelay = `${index * 0.04}s`;
        });

        requestAnimationFrame(() => {
            words.forEach(word => word.classList.add('visible'));
        });
    };

    setupPhilosophyQuoteWords();

    // 2. Sticky Header Transitions
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        if (window.scrollY > 20) {
            navbar.classList.remove('bg-transparent', 'py-5');
            navbar.classList.add('bg-white/90', 'backdrop-blur-xl', 'shadow-sm', 'py-3');
        } else {
            navbar.classList.remove('bg-white/90', 'backdrop-blur-xl', 'shadow-sm', 'py-3');
            navbar.classList.add('bg-transparent', 'py-5');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on init to handle direct page loads/reloads

    // 3. Mobile Hamburger Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');

    const toggleMenu = (forceClose = false) => {
        const isOpened = forceClose ? false : mobileMenu.classList.contains('hidden');
        
        if (isOpened) {
            // Open mobile menu
            mobileMenu.classList.remove('hidden');
            // Re-trigger height animation
            setTimeout(() => {
                mobileMenu.style.maxHeight = '100vh';
                mobileMenu.style.opacity = '1';
            }, 10);
            menuIcon.classList.add('hidden');
            closeIcon.classList.remove('hidden');
        } else {
            // Close mobile menu
            mobileMenu.style.maxHeight = '0px';
            mobileMenu.style.opacity = '0';
            setTimeout(() => {
                mobileMenu.classList.add('hidden');
            }, 300); // Wait for transition duration
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        }
    };

    if (menuBtn) {
        menuBtn.addEventListener('click', () => toggleMenu());
    }

    // 4. Scroll-Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    
    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px 0px -8% 0px', // Trigger slightly before element enters center view
        threshold: 0.1 // 10% of element must be visible
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.matches('.philosophy-text') || entry.target.matches('.philosophy-container')) {
                    animatePhilosophyText();
                }
                if (entry.target.matches('.about-timeline.timeline-sequence') || entry.target.closest('.about-timeline.timeline-sequence')) {
                    // start timeline sequence when timeline container is observed
                    revealTimelineSequence();
                }
                // Once animated, we don't need to observe it anymore
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Timeline progressive reveal: draws a foreground line and reveals markers/content sequentially
    async function revealTimelineSequence() {
        const timelineSection = document.querySelector('.about-timeline.timeline-sequence');
        if (!timelineSection || timelineSection.classList.contains('timeline-sequence-done')) return;
        timelineSection.classList.add('timeline-sequence-done');

        const heading = timelineSection.querySelector('.timeline-heading');
        const wrapper = timelineSection.querySelector('.timeline-wrapper');
        const items = Array.from(timelineSection.querySelectorAll('.timeline-item'));

        if (!wrapper || items.length === 0) {
            if (heading) heading.classList.add('active');
            return;
        }

        const wrapperRect = wrapper.getBoundingClientRect();
        const markerCenters = items.map(item => {
            const marker = item.querySelector('.timeline-marker');
            if (!marker) return null;
            const markerRect = marker.getBoundingClientRect();
            return markerRect.top - wrapperRect.top + markerRect.height / 2;
        }).filter(v => v !== null);

        let baseLineTop = 0;
        if (markerCenters.length > 0) {
            baseLineTop = markerCenters[0];
            wrapper.style.setProperty('--timeline-line-top', `${baseLineTop}px`);
            wrapper.style.setProperty('--timeline-fill-height', `0px`);
            wrapper.classList.add('line-fill-active');
        }

        const wait = ms => new Promise(r => setTimeout(r, ms));

        if (heading) {
            heading.classList.add('active');
            await wait(220);
        }

        for (let i = 0; i < items.length; i++) {
            const marker = items[i].querySelector('.timeline-marker');
            const content = items[i].querySelector('.timeline-content');

            if (marker) {
                marker.classList.add('active');
                await wait(160);
            }
            if (content) {
                content.classList.add('visible');
                await wait(260);
            }

            if (wrapper && markerCenters[i + 1] != null) {
                const nextHeight = markerCenters[i + 1] - baseLineTop;
                wrapper.style.setProperty('--timeline-fill-height', `${nextHeight}px`);
                await wait(360);
            }
        }
    }

    // 5. Active Section Navigation Link Highlighting on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const highlightActiveNav = () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Account for fixed navbar offset
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('text-medical-teal', 'after:w-full');
                    link.classList.add('text-gray-600');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('text-medical-teal', 'after:w-full');
                        link.classList.remove('text-gray-600');
                    }
                });
            }
        });
    };
    window.addEventListener('scroll', highlightActiveNav);
    highlightActiveNav();

    // 6. Close Mobile Menu and Smooth Scroll on Nav Clicks
    const allLinks = document.querySelectorAll('a[href^="#"]');
    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Close mobile menu if open
            toggleMenu(true);

            if (targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const offsetPosition = targetElement.offsetTop - 80; // Offset for sticky nav
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 7. Modal Popup for Expertise Cards
    const infoModal = document.getElementById('info-modal');
    const modalClose = document.getElementById('modal-close');
    const modalCloseBottom = document.getElementById('modal-close-bottom');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalImage = document.getElementById('modal-image');
    const modalSymptoms = document.getElementById('modal-symptoms');
    const modalPrecautions = document.getElementById('modal-precautions');

    const modalContents = {
        stomach: {
            title: 'Stomach Cancer',
            description: `Are you dealing with stomach (gastric) cancer? Look no further than Dr. M.S.S. Keerthi, the <strong>best stomach cancer surgeon in Secunderabad, Hyderabad</strong>. She provides advanced care with customized treatment strategies for stomach cancer, focused on better outcomes and smoother recovery.<br><br>Dr. M.S.S. Keerthi is a Senior Consultant Surgical Oncologist and laparoscopic and robotic surgeon at <strong>Hills Gastro & Onco Care</strong> and <strong>Apollo Hospital, Secunderabad</strong>. With over 17+ years of experience in managing complex cancers, her advanced technical training makes her one of the <a href="https://www.hillsoncocare.com/robotic-onco-surgeon-in-hyderabad/" target="_blank" rel="noopener noreferrer">best cancer specialists in Secunderabad, Hyderabad</a>. She routinely performs minimal access keyhole surgery, including laparoscopic and robotic oncologic procedures, to help patients recover faster and with less pain.<br><br><h3>What is Stomach (Gastric) Cancer?</h3><p>Stomach cancer, also known as gastric cancer, starts in the cells lining the stomach. It is a serious condition that can affect stomach function and overall health. The stomach sits in the upper abdomen and stores and breaks down food. Though relatively uncommon, gastric cancer can spread before it is diagnosed, making early detection essential.</p><br><h3>Types of Stomach (Gastric) Cancer</h3><ul><li><strong>Adenocarcinoma:</strong> The most common type, arising from glandular stomach lining cells and often growing slowly.</li><li><strong>Gastrointestinal Stromal Tumor (GIST):</strong> Originates in the stomach wall’s supportive cells and can be slow-growing or aggressive.</li><li><strong>Leiomyoma:</strong> A rare growth in the stomach muscle layer, usually benign and slow-growing.</li><li><strong>Lymphoma:</strong> Cancer of the lymphatic tissue that can affect the stomach as part of a broader lymphoma.</li><li><strong>Squamous Cell Carcinoma:</strong> An uncommon type arising from the squamous cells of the stomach lining.</li></ul><br><h3>Symptoms of Stomach Cancer</h3><ul><li><strong>Persistent abdominal pain:</strong> Discomfort in the upper abdomen.</li><li><strong>Unexplained weight loss:</strong> Significant loss of weight without trying.</li><li><strong>Nausea and vomiting:</strong> Frequent nausea, often after eating.</li><li><strong>Early satiety:</strong> Feeling full quickly after small amounts of food.</li></ul><br><h3>Diagnosis and Treatment</h3><p>Stomach cancer is usually diagnosed by upper GI endoscopy, where a thin flexible camera examines the stomach and biopsy samples are taken to confirm cancer. Additional tests may include:</p><ul><li><strong>CT scan (chest and abdomen):</strong> Checks for spread to nearby organs and lymph nodes.</li><li><strong>Endoscopic ultrasound (EUS):</strong> Evaluates the depth of tumour invasion and nearby tissues.</li><li><strong>PET-CT scan:</strong> Detects distant metastases.</li><li><strong>Barium swallow X-ray:</strong> Reveals structural abnormalities in the stomach or esophagus.</li><li><strong>Blood tests:</strong> Assess overall health and signs such as anemia.</li></ul><br><h3>Treatment</h3><p>The choice of treatment depends on tumour stage, location, and patient health. It is personalized for each patient.</p><ul><li><strong>Surgery (Gastrectomy):</strong> Partial or total removal of the stomach to safely remove the tumour and nearby tissue.</li><li><strong>Chemotherapy:</strong> Used before surgery (neoadjuvant) or after surgery (adjuvant), and in advanced cases to control disease.</li><li><strong>Radiation therapy:</strong> Targets cancer cells with high-energy rays, often combined with chemotherapy.</li><li><strong>Targeted therapy and immunotherapy:</strong> Modern treatments that attack cancer more precisely or boost the immune system.</li></ul><br><h3>Prevention</h3><p>Dr. M.S.S. Keerthi emphasizes prevention measures for stomach cancer:</p><ul><li>Eat plenty of fruits and vegetables (aim for 5 servings a day).</li><li>Avoid salty, smoked, and pickled foods.</li><li>Quit smoking and limit alcohol.</li><li>Test for and treat H. pylori infection.</li><li>Manage chronic stomach conditions like ulcers, gastritis, and reflux with medical care.</li></ul><br><h3>Survival & Outcomes</h3><p>Survival varies by stage, but overall outcomes improve significantly with early diagnosis and specialist care. Dr. M.S.S. Keerthi emphasizes prompt evaluation and personalized treatment planning to maximize results.</p><br><h3>Why Choose Dr. M.S.S. Keerthi</h3><ul><li><strong>Expert oncologist:</strong> Over 17 years of experience with surgical oncology training from Cancer Institute, Chennai.</li><li><strong>State-of-the-art facilities:</strong> Practices at Hills Gastro & Onco Care and Apollo Hospital, Secunderabad.</li><li><strong>Comprehensive care:</strong> Coordinated diagnostics and treatment under one roof.</li><li><strong>Experienced team:</strong> Supported by trained staff for well-coordinated patient care.</li><li><strong>Compassionate care:</strong> Personalized treatment plans with attentive support.</li></ul><br><h3>Book an Appointment</h3><p>For stomach cancer treatment in Hyderabad, call <a href="tel:+919490808080">+91 94908 08080</a> or <a href="https://www.hillsoncocare.com/book-an-appointment/" target="_blank" rel="noopener noreferrer">request an appointment online</a>.</p><p>As the best stomach cancer surgeon in Secunderabad, Hyderabad, Dr. Keerthi provides advanced surgical and holistic oncology care for gastric cancer patients.</p>`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/Stomach-Cancer-1.jpg',
            symptoms: `Persistent abdominal pain, unexplained weight loss, nausea or vomiting, early fullness after eating, and difficulty swallowing.`,
            precautions: [
                'Eat a balanced diet rich in fruits and vegetables and limit processed and smoked foods.',
                'Quit smoking and limit alcohol intake.',
                'Test for and treat H. pylori infections as advised by your doctor.',
                'Monitor and manage chronic stomach issues such as ulcers and gastritis.',
                'Schedule early evaluation if you notice persistent upper abdominal symptoms.'
            ]
        },
        colon: {
            title: 'Colon Cancer',
            description: `Dr. M.S.S. Keerthi is recognised as a top colon cancer surgeon in Hyderabad, with over 17+ years of experience and thousands of cancer surgeries performed. She specialises in Minimal Access Surgery including laparoscopic and robotic-assisted colectomies, offering patients precise, personalised treatment and faster recovery at <strong>Hills Gastro & Onco Care</strong> and <strong>Apollo Hospital, Secunderabad</strong>.<br><br>
                <h3>What is Colon Cancer?</h3>
                <p>Colon cancer, also known as colorectal cancer, originates in the colon (large intestine) or rectum. It often begins as benign polyps that can transform into malignant tumours over time. Regular screening and early detection are key to improving outcomes.</p>
                <h3>Types of Colon Cancer</h3>
                <ul>
                    <li><strong>Adenocarcinomas:</strong> The most common type, accounting for ~95% of cases, arising from the lining cells of the colon and rectum.</li>
                    <li><strong>Signet Ring Cell Carcinomas:</strong> A rarer subtype with distinctive cells that may be more aggressive.</li>
                    <li><strong>Medullary Carcinomas:</strong> Rare cancers often associated with microsatellite instability.</li>
                    <li><strong>Serrated Adenocarcinomas:</strong> Arise from serrated polyps and follow a distinct molecular pathway.</li>
                    <li><strong>Carcinoid Tumours:</strong> Neuroendocrine tumours that typically grow slowly and are less common.</li>
                </ul>
                <h3>Causes & Risk Factors</h3>
                <p>Risk factors include age (most cases occur over 50), family history, colorectal polyps, inflammatory bowel disease (Crohn’s disease or ulcerative colitis), genetic syndromes, poor diet, smoking, alcohol, and sedentary lifestyle.</p>
                <h3>Symptoms</h3>
                <ul>
                    <li>Changes in bowel habits (diarrhoea or constipation)</li>
                    <li>Blood in the stool or rectal bleeding</li>
                    <li>Abdominal cramps, pain, or persistent discomfort</li>
                    <li>Unexplained weight loss and fatigue</li>
                    <li>A sense of incomplete bowel emptying</li>
                </ul>
                <h3>Diagnosis</h3>
                <p>Diagnosis commonly involves colonoscopy with biopsy, CT or MRI imaging, and other staging tests to check for spread. Early detection through screening (colonoscopy or stool-based tests) significantly improves treatment success.</p>
                <h3>Treatment</h3>
                <p>Treatment depends on stage and patient factors and may include:</p>
                <ul>
                    <li><strong>Surgery:</strong> Partial (segmental) colectomy or total colectomy; options include open, laparoscopic, or robotic-assisted colectomy. In some cases a temporary or permanent colostomy may be needed.</li>
                    <li><strong>Chemotherapy:</strong> Neoadjuvant (before surgery) or adjuvant (after surgery) chemotherapy for higher-stage disease or metastatic control.</li>
                    <li><strong>Radiation Therapy:</strong> Used for rectal cancers or to shrink tumours preoperatively.</li>
                    <li><strong>Targeted Therapy & Immunotherapy:</strong> Selected for specific molecular subtypes to improve outcomes.</li>
                </ul>
                <h3>Why Choose Dr. M.S.S. Keerthi</h3>
                <ul>
                    <li><strong>Experienced Oncologist:</strong> 17+ years of surgical oncology practice with extensive experience in colorectal surgeries.</li>
                    <li><strong>Minimal Access Expertise:</strong> Skilled in laparoscopic and robotic techniques for better recovery and reduced pain.</li>
                    <li><strong>Comprehensive Care:</strong> Coordinated diagnostics and multidisciplinary treatment planning at advanced facilities.</li>
                    <li><strong>Patient-Centred Approach:</strong> Personalised treatment plans and compassionate support throughout diagnosis, surgery, and follow-up.</li>
                </ul>
                <h3>Book an Appointment</h3>
                <p>For colon cancer evaluation and treatment in Hyderabad, call <a href="tel:+919490808080">+91 94908 08080</a> or <a href="https://www.hillsoncocare.com/book-an-appointment/" target="_blank" rel="noopener noreferrer">request an appointment online</a>.</p>`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/Colon-Cancer-1.jpg',
            symptoms: `Changes in bowel habits, blood in the stool, abdominal cramps or pain, unexplained weight loss, fatigue, and a feeling of incomplete evacuation.`,
            precautions: [
                'Maintain a high-fiber diet and reduce intake of red and processed meats.',
                'Avoid smoking and limit alcohol consumption.',
                'Stay active and minimize sedentary behavior.',
                'Monitor and manage inflammatory bowel conditions like Crohn’s disease and ulcerative colitis.',
                'Undergo regular colorectal screening if you are over 50 or have a family history of colon cancer.'
            ]
        },
        gallbladder: {
            title: 'Gallbladder Cancer',
            description: `Gallbladder cancer is a rare but serious condition that requires expert diagnosis and advanced treatment. <strong>Dr. M.S.S. Keerthi</strong>, a renowned <a href="https://www.hillsoncocare.com/" target="_blank" rel="noopener noreferrer">Surgical Oncologist in Secunderabad Hyderabad</a>, brings over 17+ years of expertise in performing complex cancer surgeries and has successfully treated thousands of patients.<br><br>
                As a Senior Consultant Surgical Oncologist at <strong>Hills Gastro & Onco Care</strong> and <strong>Apollo Hospital, Secunderabad</strong>, Dr. Keerthi specialises in minimally invasive techniques including laparoscopic and robotic approaches to offer precision and faster recovery.<br><br>
                <h3>What is Gallbladder Cancer?</h3>
                <p>Gallbladder cancer originates in the gallbladder, a small organ beneath the liver that stores bile. It can be difficult to detect early and often presents at an advanced stage, which makes specialised surgical care critical.</p>
                <h3>Causes</h3>
                <ul>
                    <li><strong>Gallstones:</strong> Chronic irritation from gallstones is a major risk factor.</li>
                    <li><strong>Chronic inflammation:</strong> Long-standing cholecystitis increases risk.</li>
                    <li><strong>Family history & genetics:</strong> Hereditary syndromes may raise risk.</li>
                    <li><strong>Obesity:</strong> Linked to increased risk through chronic inflammation.</li>
                </ul>
                <h3>Symptoms</h3>
                <ul>
                    <li>Persistent upper-right abdominal pain</li>
                    <li>Jaundice (yellowing of skin and eyes)</li>
                    <li>Unexplained weight loss</li>
                    <li>Nausea and vomiting</li>
                </ul>
                <h3>Diagnosis & Imaging</h3>
                <p>Diagnosis usually involves ultrasound, CT, MRI, and PET scans, followed by tissue biopsy to confirm the disease and stage it accurately.</p>
                <h3>Surgical Treatment Options</h3>
                <p>Surgery is the mainstay of treatment for operable gallbladder cancer. Options include:</p>
                <ul>
                    <li><strong>Simple cholecystectomy:</strong> Removal of the gallbladder for very early disease.</li>
                    <li><strong>Extended/radical cholecystectomy:</strong> Removal of the gallbladder, nearby lymph nodes, and part of the liver bed to achieve clear margins.</li>
                    <li><strong>Bile duct resection:</strong> Partial removal of the bile duct if involved.</li>
                    <li><strong>Minimally invasive approaches:</strong> Laparoscopic or robotic techniques when appropriate to reduce pain and recovery time.</li>
                    <li><strong>Stent placement:</strong> Palliative stenting for bile duct blockage to relieve jaundice in unresectable cases.</li>
                </ul>
                <h3>Non-surgical Treatments</h3>
                <p>Chemotherapy, radiation therapy, targeted therapy, or immunotherapy may be used depending on stage and overall patient condition. These complement surgery or are used when surgery is not possible.</p>
                <h3>Why Choose Dr. M.S.S. Keerthi</h3>
                <ul>
                    <li>Extensive experience in advanced gallbladder cancer surgery and radical procedures.</li>
                    <li>Strong EEAT (Experience, Expertise, Authority & Trust) with evidence-based oncology practice.</li>
                    <li>Access to accurate staging and coordinated multidisciplinary evaluation.</li>
                    <li>Expertise in minimally invasive and robotic surgery for better recovery.</li>
                    <li>Compassionate, patient-focused care with personalised treatment planning.</li>
                </ul>
                <h3>Book an Appointment</h3>
                <p>If you are seeking specialist gallbladder cancer care in Hyderabad, consult Dr. M.S.S. Keerthi at Hills Gastro & Onco Care or Apollo Hospital, Secunderabad. Call <a href="tel:+919490808080">+91 94908 08080</a> or <a href="https://www.hillsoncocare.com/book-an-appointment/" target="_blank" rel="noopener noreferrer">request an appointment online</a>.</p>`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/gallbladder-cancer.jpg',
            symptoms: `Upper right abdominal pain, jaundice, unexplained weight loss, nausea, vomiting, and fatigue.`,
            precautions: [
                'Manage gallstones and seek care for chronic gallbladder inflammation.',
                'Maintain a healthy weight and follow a balanced diet.',
                'Seek timely imaging if you experience persistent abdominal pain or jaundice.',
                'Discuss family history and genetic risk with your specialist.',
                'Choose a multidisciplinary oncology team for accurate staging and treatment.'
            ]
        },
        breast: {
            title: 'Breast Cancer',
            description: `Breast Cancer surgeon in Hyderabad: Dr. M.S.S. Keerthi is a top breast cancer surgeon in Hyderabad, with a special focus on surgical oncology and treatment. With over 17+ years of experience in cancer care, she has helped thousands of women navigate their breast cancer journey with confidence, compassion, and the latest surgical technology. That’s why Dr. M.S.S. Keerthi is one of the best breast cancer surgeons in Hyderabad. She completed her MBBS from Kamineni Medical College, followed by MS in General Surgery from Kakatiya Medical College.<br><br>She further specialized with an MCh in Surgical Oncology from the prestigious Cancer Institute (WIA), Chennai — one of the most reputed oncology training institutes in India.<br><br><a href="https://www.hillsoncocare.com/robotic-onco-surgeon-in-hyderabad/" target="_blank" rel="noopener noreferrer">Dr. MSS Keerthi</a> has performed more than 4,000+ cancer surgeries, with a major part of her practice focused on breast cancer management. Her expertise covers a wide range of breast cancer procedures including lumpectomy, simple and modified radical mastectomy, sentinel lymph node biopsy, axillary lymph node dissection, reconstructive surgery post-mastectomy, and robotic or laparoscopic-assisted breast surgeries. She is known for using minimally invasive techniques that help patients recover faster, reduce pain, and improve cosmetic outcomes. Her personalised treatment plans are based on the stage of cancer, the patient’s health, and emotional well-being.<br><br>As a Senior Consultant at <a href="https://share.google/Bj0VePMlA7tJb1buA" target="_blank" rel="noopener noreferrer"><strong>Hills Gastro & Onco Care</strong></a> and Apollo Hospital, Secunderabad, Dr. M.S.S. Keerthi leads a dedicated breast cancer care team that supports patients throughout diagnosis, surgery, and post-operative care. She works closely with medical oncologists and radiologists to ensure a multidisciplinary approach to breast cancer treatment.<br><br>Dr. MSS Keerthi is appreciated not only for her surgical skills but also for her compassionate counselling and patient education. Many women across Telangana, Andhra Pradesh, and neighbouring states trust her for her calm guidance, clear explanations, and honest treatment approach.<br><br>Whether it’s early-stage breast cancer or complex surgical planning, Dr. M.S.S. Keerthi brings advanced care with a human touch. If you are searching for a <strong>breast cancer doctor near me in Hyderabad</strong>, you can confidently consult Dr. MSS Keerthi for the right advice and expert care.<br><br><strong>What is Breast Cancer?</strong><br>Breast cancer is a prevalent form of cancer that originates in the breast tissue. While it can affect both men and women, it primarily affects women. Breast cancer can develop in various parts of the breast, including the milk ducts, milk-producing lobules, and the surrounding tissue. Early detection and timely treatment are crucial for improving outcomes.<br><br><strong>Types of Breast Cancer</strong><br>Dr. MSS Keerthi explains that there are several types of breast cancer, which can be categorized based on factors such as the location of the cancer, receptor status, and cellular appearance. As a breast specialist doctor in Hyderabad, she ensures patients understand these differences clearly so they can make informed decisions.<br><ul><li><strong>Ductal Carcinoma In Situ (DCIS):</strong> A non-invasive cancer where abnormal cells are found in the lining of a breast duct but have not spread outside the duct.</li><li><strong>Invasive Ductal Carcinoma (IDC):</strong> The most common type of breast cancer, accounting for about 80% of cases. It begins in the milk ducts and invades nearby tissue.</li><li><strong>Invasive Lobular Carcinoma (ILC):</strong> Starts in the milk-producing glands (lobules) and invades nearby tissues.</li><li><strong>Inflammatory Breast Cancer (IBC):</strong> A rare and aggressive form in which the breast appears swollen and red due to cancer cells blocking lymph vessels in the skin.</li><li><strong>Triple-Negative Breast Cancer (TNBC):</strong> Lacks estrogen, progesterone, and HER2 receptors. It tends to be more aggressive and challenging to treat.</li><li><strong>HER2-Positive Breast Cancer:</strong> Cancer cells with excess HER2 protein, which can grow faster but respond to targeted therapies.</li></ul><br><strong>Symptoms of Breast Cancer</strong><br>Common symptoms include a lump in the breast or underarm, changes in breast size or shape, nipple changes like discharge or inversion, and breast discomfort. These signs should be evaluated promptly by a specialist.<br><br><strong>Stages of Breast Cancer</strong><br>Breast cancer is staged to describe its extent and spread using the TNM system. Stages range from 0 to IV, with advanced stages indicating wider disease. Early stages are localized to the breast ducts or lobules, while advanced stages may involve lymph nodes and distant organs.<br><br><strong>Diagnosis</strong><br>Diagnosis typically involves mammography, biopsy, and breast MRI when needed. These steps confirm the presence of cancer and help guide treatment decisions.<br><br><strong>Treatment Options for Breast Cancer in Hyderabad</strong><br><strong>Surgical Treatments</strong><br>Dr. M.S.S. Keerthi offers advanced surgical care including lumpectomy, mastectomy, sentinel lymph node biopsy, axillary dissection, reconstructive surgery, and minimally invasive robotic or laparoscopic procedures. She tailors surgery to the stage, type of cancer, and patient goals so that oncologic safety and cosmetic outcomes are balanced.<br><br><strong>Non-Surgical Treatments</strong><br>Treatment may also include chemotherapy, radiation therapy, hormone therapy, targeted therapy, and immunotherapy. These systemic options are used when appropriate to improve long-term outcomes.<br><br><strong>Cost</strong><br>Breast cancer treatment in Hyderabad typically ranges from INR 85,000 to INR 5,50,000 depending on the patient’s health and chosen treatment plan. For accurate cost guidance, consult Dr. M.S.S. Keerthi at Hills Gastro & Onco Care or Apollo Hospital, Secunderabad.<br><br><strong>Why Choose Dr. MSS Keerthi</strong><br>She is an expert surgical oncologist with 17+ years of cancer surgery experience, trained in Surgical Oncology from the Cancer Institute, Chennai. She practices at advanced facilities, offers coordinated diagnostics, and provides compassionate personalized care. Her team supports patients through diagnosis, treatment, and recovery with a strong focus on patient comfort and clarity.<br><br><strong>Book an Appointment</strong><br>For breast cancer surgery in Hyderabad, call <a href="tel:+919490808080">+91 94908 08080</a> or visit <a href="https://www.hillsoncocare.com/book-an-appointment/" target="_blank" rel="noopener noreferrer">Book Appointment</a>.`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/Breast-Cancer.jpg',
            symptoms: `Lump in the breast or underarm, changes in breast size or shape, nipple discharge or inversion, breast pain or discomfort, and skin dimpling or swelling.`,
            precautions: [
                'Schedule regular mammograms and breast screening based on your doctor’s advice.',
                'Perform monthly self-breast exams and report any changes promptly.',
                'Discuss family history and genetic risk with your specialist.',
                'Choose a multidisciplinary team that offers surgical, medical, and radiation oncology.',
                'Consider minimally invasive surgical options when clinically appropriate.'
            ]
        },
        lung: {
            title: 'Lung Cancer',
            description: `Lung cancer is a complex disease with multiple types and stages. Treatment is tailored by the cancer type, stage, patient health, and molecular profile, so surgical expertise and early diagnosis are critical.
                <strong>Causes</strong> include smoking, secondhand smoke, radon, asbestos, air pollution, and family history.
                <strong>Treatment</strong> may include lobectomy, pneumonectomy, wedge resection, VATS, radiation therapy, chemotherapy, targeted therapy, immunotherapy, and supportive care like pulmonary rehabilitation.`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/Lung-Cancer.jpg',
            symptoms: `Persistent cough, coughing blood, chest pain, shortness of breath, unexplained weight loss, fatigue, hoarseness, recurrent infections, and wheezing.`,
            precautions: [
                'Quit smoking and avoid secondhand smoke.',
                'Reduce exposure to air pollution and industrial toxins.',
                'Monitor chronic lung conditions and seek regular checkups.',
                'Ask your doctor about lung screening if you are high risk.',
                'Adopt a healthy diet rich in antioxidants.'
            ]
        },
        liver: {
            title: 'Liver Cancer',
            description: `Are you looking for the best <strong>liver cancer surgeon in Hyderabad</strong>? Dr. M.S.S. Keerthi is a Senior Consultant Surgical Oncologist and Laparoscopic & Robotic Surgeon at <a href="https://www.hillsoncocare.com/" target="_blank" rel="noopener noreferrer">Hills Gastro & Onco Care</a> and Apollo Hospital, Secunderabad. With exceptional expertise and a patient-centred approach, Dr. Keerthi has treated more than 15,000+ cancer patients and offers evidence-based, personalised liver cancer care.<br><br>
                <h3>What is Liver Cancer?</h3>
                <p>Liver cancer, also known as <strong>hepatocellular carcinoma (HCC)</strong>, originates in liver cells. It can be primary (originating in the liver) or secondary (metastatic spread from other organs). Early detection and a multidisciplinary plan are critical for the best outcomes.</p>
                <h3>Stages of Liver Cancer</h3>
                <ol>
                    <li><strong>Stage 0:</strong> Cancer is very small and confined to the liver.</li>
                    <li><strong>Stage I:</strong> Single tumor up to 2 cm confined to the liver.</li>
                    <li><strong>Stage II:</strong> Single tumor larger than 2 cm or multiple small tumors still confined to the liver.</li>
                    <li><strong>Stage III:</strong> Tumor(s) invading nearby blood vessels or organs but not distant sites.</li>
                    <li><strong>Stage IV:</strong> Spread to regional lymph nodes or distant organs.</li>
                </ol>
                <h3>Causes & Risk Factors</h3>
                <ul>
                    <li>Chronic liver disease and cirrhosis</li>
                    <li>Chronic hepatitis B or C infection</li>
                    <li>Excessive alcohol consumption</li>
                    <li>Obesity and non-alcoholic fatty liver disease (NAFLD)</li>
                    <li>Family history and genetic predisposition</li>
                </ul>
                <h3>Symptoms</h3>
                <p>Symptoms may be absent early but can include abdominal pain or fullness, jaundice (yellowing of the skin and eyes), unexplained weight loss, fatigue, and abdominal swelling.</p>
                <h3>Diagnosis</h3>
                <p>Diagnosis uses blood tests (including AFP), imaging (ultrasound, CT, MRI, PET), and sometimes liver biopsy to confirm the disease and stage it accurately.</p>
                <h3>Surgical Treatment Options</h3>
                <p>When appropriate, Dr. Keerthi performs advanced surgical treatments:</p>
                <ul>
                    <li><strong>Partial Hepatectomy:</strong> Removal of the liver portion containing the tumor, allowing the remaining liver to regenerate.</li>
                    <li><strong>Liver Transplantation:</strong> Replacement of the diseased liver with a healthy donor liver for select patients with early-stage disease and cirrhosis.</li>
                    <li><strong>Ablation Therapies:</strong> Percutaneous or laparoscopic techniques (RFA, microwave, cryoablation) to destroy small tumors.</li>
                </ul>
                <h3>Non-surgical Treatments</h3>
                <p>For patients who are not surgical candidates or to control disease:</p>
                <ul>
                    <li><strong>Embolization:</strong> TACE or radioembolization to block blood supply to the tumor.</li>
                    <li><strong>Precision Radiation:</strong> SBRT or other targeted radiotherapy.</li>
                    <li><strong>Systemic Therapies:</strong> Chemotherapy, targeted agents, and immunotherapy as indicated.</li>
                </ul>
                <h3>Prevention</h3>
                <ul>
                    <li>Vaccination against hepatitis B</li>
                    <li>Avoiding needle sharing and reducing alcohol intake</li>
                    <li>Maintaining a healthy weight and managing chronic liver disease</li>
                    <li>Regular surveillance for at-risk patients</li>
                </ul>
                <h3>Why Choose Dr. M.S.S. Keerthi</h3>
                <ul>
                    <li>Extensive experience in complex liver surgery and multidisciplinary care</li>
                    <li>Access to advanced minimally invasive and robotic techniques</li>
                    <li>Comprehensive diagnostic services and personalised treatment planning</li>
                    <li>Compassionate patient-centred approach with experienced support staff</li>
                </ul>
                <h3>Book an Appointment</h3>
                <p>Call <a href="tel:+919490808080">+91 94908 08080</a> or <a href="https://www.hillsoncocare.com/book-an-appointment/" target="_blank" rel="noopener noreferrer">book online</a> for consultations at Hills Gastro & Onco Care or Apollo Hospital, Secunderabad.</p>
                <h3>FAQ</h3>
                <p><strong>Is liver cancer curable?</strong> Early-stage liver cancer may be curable with resection or transplantation; advanced disease can often be controlled with combined modalities.</p>
                <p><strong>Who is the best liver cancer surgeon in Hyderabad?</strong> Dr. M.S.S. Keerthi is an experienced Surgical Oncologist offering comprehensive liver cancer care in Secunderabad and Hyderabad.</p>`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/liver-cancer-1.jpg',
            symptoms: `Abdominal pain or fullness, jaundice, unexplained weight loss, fatigue, and abdominal swelling (ascites).`,
            precautions: [
                'Get vaccinated against hepatitis B and manage hepatitis C under medical guidance.',
                'Limit alcohol intake and avoid liver toxins.',
                'Maintain a healthy weight and treat metabolic liver disease.',
                'Attend regular surveillance if you have chronic liver disease or cirrhosis.',
                'Seek early medical review for persistent upper abdominal symptoms or jaundice.'
            ]
        },
        oral: {
            title: 'Oral Cancer',
            description: `Looking for the <strong>best oral cancer surgeon in Secunderabad, Hyderabad</strong>? Look no further than Dr. M.S.S. Keerthi, one of the finest surgical oncologists in Hyderabad and an oral cancer specialist serving Kompally. She completed her MCh (Surgical Oncology) from Cancer Institute (WIA), Adyar, Chennai in 2021. With over 17+ years of experience in cancer surgery, she currently works as a Surgical Oncologist and laparoscopic and robotic surgeon at <strong>Hills Gastro & Onco Care</strong> and <strong>Apollo Hospital, Secunderabad</strong>.<br><br>Dr. M.S.S. Keerthi has treated more than 13,000+ oral cancer patients and is one of the few oncology surgeons who perform minimal access (keyhole) surgery — including robotic and <a href="https://www.hillsoncocare.com/laparoscopic-surgeon-in-hyderabad/" target="_blank" rel="noopener noreferrer">laparoscopic surgery in Secunderabad, Hyderabad</a>. This advanced approach helps patients recover more smoothly and with less pain after oral cancer surgery.<br><br><h3>What is Oral Cancer?</h3><p>Oral cancer, also known as mouth cancer, is a type of head and neck cancer that can affect the lips, tongue, cheeks, throat, and other structures inside the mouth. Timely diagnosis and appropriate treatment are crucial for managing oral cancer.</p><br><h3>Stages of Oral Cancer</h3><p>Oral cancer is staged to determine the extent of disease and guide treatment. The TNM system is commonly used by <a href="https://www.hillsoncocare.com/robotic-onco-surgeon-in-hyderabad/" target="_blank" rel="noopener noreferrer">Dr. M.S.S. Keerthi</a>, the best cancer specialist in Hyderabad for oral cancer.</p><ul><li><strong>Stage 0 (Carcinoma in situ):</strong> Abnormal cells are present but have not invaded nearby tissues. This stage is considered precancerous.</li><li><strong>Stage I:</strong> The tumor is small and localized, usually less than 2 centimeters, with no spread to nearby lymph nodes.</li><li><strong>Stage II:</strong> The tumor is larger, usually 2 to 4 centimeters, but still localized with no lymph node spread.</li><li><strong>Stage III:</strong> The tumor may be larger or invading nearby tissues and may involve nearby lymph nodes, but without distant spread.</li><li><strong>Stage IVA:</strong> The tumor has grown larger and may involve nearby structures or lymph nodes.</li><li><strong>Stage IVB:</strong> The cancer has spread to nearby lymph nodes or structures and may extend into adjacent tissues.</li><li><strong>Stage IVC:</strong> The cancer has metastasized to distant organs such as the lungs, liver, or bones.</li></ul><p>Treatment and prognosis depend on stage, tumour location, overall health, and other factors. Early-stage (I and II) cancers tend to have better outcomes than later stages.</p><br><h3>Types of Oral Cancer</h3><p>Oral cancer includes several types based on the tissue or cells involved:</p><ul><li><strong>Squamous Cell Carcinoma (SCC):</strong> The most common type, arising from the flat cells lining the oral cavity.</li><li><strong>Verrucous Carcinoma:</strong> A less aggressive form of squamous cell carcinoma that often affects mucous membranes.</li><li><strong>Mucoepidermoid Carcinoma:</strong> Arises from salivary glands and can occur in the oral cavity.</li><li><strong>Adenoid Cystic Carcinoma:</strong> A salivary gland cancer often seen in the palate.</li><li><strong>Lymphoma:</strong> Develops in the lymphoid tissue of the mouth or throat.</li><li><strong>Melanoma:</strong> A rarer type that arises from pigmented cells in the oral cavity.</li></ul><br><h3>Symptoms of Oral Cancer</h3><p>Common symptoms include:</p><ul><li>Persistent pain in the mouth</li><li>Non-healing sores</li><li>Voice changes</li><li>Difficulty swallowing</li><li>Unexplained bleeding</li><li>Loose teeth</li><li>Swelling</li><li>Weight loss</li></ul><p>These symptoms may also be caused by other conditions, so it is important to consult a specialist promptly.</p><br><h3>Precancerous Conditions</h3><p>Precancerous conditions in the oral cavity can signal increased risk for oral cancer:</p><ul><li><strong>Leukoplakia:</strong> White patches in the mouth that cannot be scraped off.</li><li><strong>Erythroplakia:</strong> Red patches that may have a higher risk of cancerous change.</li><li><strong>Oral Submucous Fibrosis:</strong> Fibrous tissue buildup often linked to betel nut chewing, causing restricted mouth opening.</li><li><strong>Actinic Cheilitis:</strong> Lip damage from long-term sun exposure, leading to cracking and possible precancerous changes.</li><li><strong>Oral Lichen Planus:</strong> An autoimmune condition with lacy white patches, which can sometimes carry a higher cancer risk.</li><li><strong>Dysplasia:</strong> Abnormal cell changes in the oral mucosa that may be graded as mild, moderate, or severe.</li></ul><br><h3>Diagnosis for Oral Cancer</h3><p>Diagnosis typically involves:</p><ul><li><strong>Clinical Examination:</strong> A thorough inspection of the mouth by a healthcare provider, dentist, or oral surgeon.</li><li><strong>Biopsy:</strong> Tissue sampling from suspicious lesions to confirm cancer and determine type and stage.</li><li><strong>Imaging Tests:</strong> CT scans, MRI, and PET scans to assess the extent of disease and detect spread.</li><li><strong>Staging:</strong> Determining the size and spread of cancer to guide treatment planning.</li></ul><br><h3>Treatment Options for Oral Cancer in Hyderabad</h3><p>The best treatment plan depends on the stage, tumor location, overall health, and additional medical conditions.</p><h4>Surgery</h4><p>Surgery is often the most effective treatment for oral cancer:</p><ul><li><strong>Tumor Resection:</strong> Removal of the cancerous tumor and surrounding healthy tissue.</li><li><strong>Neck Dissection:</strong> Removal of affected lymph nodes to prevent further spread.</li><li><strong>Reconstructive Surgery:</strong> Restoring appearance and function after tumour removal.</li><li><strong>Dental Rehabilitation:</strong> Supporting patients who experience tooth or jaw changes due to cancer or surgery.</li></ul><p>Dr. M.S.S. Keerthi is known for advanced oral cancer surgery in Hyderabad, delivering precision care and minimally invasive techniques for better recovery.</p><h4>Radiation Therapy</h4><p>High-energy beams target and destroy cancer cells, either externally or internally.</p><h4>Chemotherapy</h4><p>Drugs such as cisplatin, 5-fluorouracil, and paclitaxel may be used to kill cancer cells, often in combination with other therapies.</p><h4>Targeted Therapy</h4><p>Targeted drugs focus on specific cancer pathways, such as cetuximab targeting EGFR.</p><h4>Immunotherapy</h4><p>Immunotherapy helps the immune system recognize and attack cancer cells, with options like pembrolizumab and nivolumab.</p><br><h3>Cost of Oral Cancer Treatment in Hyderabad</h3><p>At Hills Gastro & Onco Care and Apollo Hospital, Secunderabad, treatment typically ranges from <strong>INR 1,00,000 to INR 4,00,000</strong>, depending on the case complexity and chosen treatment approach.</p><br><h3>Why Choose Dr. M.S.S. Keerthi</h3><ul><li><strong>Expert Oncologist:</strong> Over 17 years of experience with surgical oncology training from Cancer Institute, Chennai.</li><li><strong>State-of-the-Art Facility:</strong> Advanced hospitals with modern amenities and supportive care.</li><li><strong>Clinic Location:</strong> Practicing at Hills Gastro & Onco Care and Apollo Hospital, Secunderabad.</li><li><strong>Diagnostic Services Under One Roof:</strong> Streamlined care for efficient diagnosis and treatment planning.</li><li><strong>Experienced Staff:</strong> Collaborative team that supports patients through every step.</li><li><strong>Personal Care:</strong> Compassionate, tailored care focused on patient comfort and clear guidance.</li></ul><br><h3>Book an Appointment</h3><p>For oral cancer evaluation and treatment in Hyderabad, call <a href="tel:+919490808080">+91 94908 08080</a> or <a href="https://www.hillsoncocare.com/book-an-appointment/" target="_blank" rel="noopener noreferrer">request an appointment online</a>.</p><p>Recognized as a top oral cancer surgeon near me in Hyderabad, Dr. Keerthi combines expert surgical care with compassionate support for patients in Secunderabad and across Telangana.</p>`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/oral-cancer.jpg',
            symptoms: `Persistent mouth sores or pain, bleeding, voice changes, difficulty swallowing, loose teeth, swelling, and unexplained weight loss.`,
            precautions: [
                'Avoid tobacco in all forms and limit alcohol.',
                'Practice good oral hygiene and visit the dentist regularly.',
                'Report persistent mouth sores or changes in the mouth promptly.',
                'Maintain a healthy diet rich in fruits and vegetables.',
                'Seek early evaluation if you experience pain, swelling, or difficulty swallowing.'
            ]
        },
        pancreatic: {
            title: 'Pancreatic Cancer',
            description: `Pancreatic cancer is a malignant tumour of the pancreas that often presents late because early symptoms are subtle. Early referral, diagnostic imaging, and multidisciplinary care are essential for the best outcomes.
                <strong>Causes</strong> include smoking, family history, diabetes, chronic pancreatitis, and inherited mutations such as BRCA1, BRCA2, and PALB2.
                <strong>Diagnosis</strong> involves CT scans, MRI, endoscopic ultrasound (EUS), PET scans, biopsy, blood markers, and genetic testing.
                <strong>Treatment</strong> may include the Whipple procedure, distal pancreatectomy, total pancreatectomy, complex vascular surgery, ablation therapies, embolization, radiation therapy, chemotherapy, targeted therapy, and immunotherapy.`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/Pancreas-Cancer.jpg',
            symptoms: `Upper abdominal pain radiating to the back, jaundice, unexplained weight loss, digestive changes, loss of appetite, and new onset diabetes.`,
            precautions: [
                'Quit smoking and avoid tobacco exposure.',
                'Maintain a healthy body weight and active lifestyle.',
                'Control diabetes and monitor pancreatic health.',
                'Eat a diet low in processed foods and red meat.',
                'Seek medical review for persistent abdominal discomfort.'
            ]
        },
        kidney: {
            title: 'Kidney Cancer',
            description: `Are you looking for an expert in kidney cancer care? Dr. M.S.S. Keerthi, a renowned <strong>Best surgical oncologist in Secunderabad, Hyderabad</strong>, has over 17+ years of experience in performing advanced cancer surgeries. Specializing in kidney cancer as well as esophageal, lung, stomach, and oral cancers, Dr. M.S.S. Keerthi offers a combination of expertise, compassion, and the latest surgical techniques. If you or your loved one is facing kidney cancer, don’t wait. Early detection and expert care are critical for better outcomes.<br><br><strong>What is Kidney Cancer</strong><br>Kidney cancer, also known as <strong>renal cell carcinoma</strong>, typically starts in the small tubes of the kidney. Early detection and treatment can lead to favorable outcomes. Your kidneys are two bean-shaped organs, each about the size of your fist. They’re located behind your abdominal organs, with one kidney on each side of your spine.<br><br>In adults, renal cell carcinoma is the most common type of kidney cancer. Other less common types of kidney cancer can occur. Young children are more likely to develop a kind of kidney cancer called Wilms’ tumour.<br><br><strong>5 Symptoms of Kidney Cancer</strong><br>Kidney cancer can be asymptomatic in its early stages. However, as the tumour grows, it can lead to various symptoms, including:<br><ul><li><strong>Blood in Urine (Hematuria):</strong> One of the most common signs of kidney cancer is blood in the urine, which may appear pink, red, or brown.</li><li><strong>Lump in the Abdomen:</strong> Some patients may feel a palpable mass or lump in the side or abdomen where the affected kidney is located.</li><li><strong>Pain:</strong> Persistent pain in the side or lower back, below the ribs, can be an indication of kidney cancer.</li><li><strong>Fatigue:</strong> Unexplained fatigue and weight loss can occur as the cancer progresses.</li><li><strong>Fever and Night Sweats:</strong> Some people may experience fever and night sweats, although this is less common.</li></ul><br><strong>Diagnosis Options for Kidney Cancer</strong><br><ul><li><strong>Imaging (CT, MRI, Ultrasound):</strong> Imaging plays a crucial role in the diagnosis of kidney cancer. These techniques help visualize the kidney and any potential tumours. Computed Tomography (CT) scans provide detailed cross-sectional images of the kidney and surrounding structures. Magnetic Resonance Imaging (MRI) offers high-resolution images and is useful in cases where CT scans are inconclusive. Ultrasound is another non-invasive method to visualize the kidney and is often used as a preliminary diagnostic tool.</li><li><strong>Biopsy (Rarely Done):</strong> Kidney cancer is often diagnosed based on imaging results, and biopsies are rarely required. However, in some cases where imaging results are inconclusive or there is a need to confirm the diagnosis, a biopsy may be performed. During a biopsy, a small sample of kidney tissue is obtained and examined under a microscope to determine the presence of cancerous cells.</li><li><strong>Staging:</strong> Staging is essential to determine the extent of the disease and guide treatment decisions. The TNM system (Tumor, Node, Metastasis) is commonly used for kidney cancer. It considers factors such as tumour size, lymph node involvement, and the presence of distant metastasis. Staging helps oncologists assess the prognosis and plan appropriate treatment.</li></ul><br><strong>Supportive Care</strong><br>Managing kidney cancer also requires supportive care to improve quality of life during treatment.<br>`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/Kidney-Cancer.jpg',
            symptoms: `Blood in the urine, a palpable lump in the abdomen or flank, persistent pain or pressure in the lower back, unexplained fatigue and weight loss, and fever or night sweats.`,
            precautions: [
                'Pain management should be part of the treatment plan to improve quality of life.',
                'Monitor and control blood pressure, as kidney cancer and its therapies can affect it.',
                'Follow nutrition guidance to maintain strength and manage treatment side effects.',
                'Report urinary changes or new abdominal symptoms to your doctor immediately.',
                'Choose a multidisciplinary surgical oncology team for personalized kidney cancer care.'
            ]
        },
        gynecological: {
            title: 'Gynecological Cancer',
            description: `Approximately 5,00,000 women worldwide are diagnosed with gynecological cancer each year, with over 1,00,000 new cases identified in India. If you notice any signs or symptoms of gynecologic cancer, consult Dr. M.S.S. Keerthi — a Senior Consultant Surgical Oncologist and Laparoscopic & Robotic Surgeon at <a href="https://www.hillsoncocare.com/" target="_blank" rel="noopener noreferrer">Hills Gastro & Onco Care</a> and Apollo Hospital, Secunderabad.<br><br>
                Dr. Keerthi has treated more than 13,000 cancer patients and performed over 4,000 cancer surgeries across a 17+ year career. She offers comprehensive, personalised care using advanced diagnostics and minimally invasive surgical techniques.<br><br>
                <h3>What is Gynecological Cancer?</h3>
                <p>Gynecological cancers develop in the female reproductive organs, including the ovaries, cervix, uterus, vagina, and vulva. Early diagnosis and a coordinated treatment approach are essential for optimal outcomes.</p>
                <h3>Types</h3>
                <ul>
                    <li><strong>Cervical Cancer:</strong> Begins in the cervix; most cases linked to human papillomavirus (HPV).</li>
                    <li><strong>Ovarian Cancer:</strong> Originates in the ovaries; often called a "silent killer" because symptoms can be subtle until advanced.</li>
                    <li><strong>Uterine (Endometrial) Cancer:</strong> Starts in the lining of the uterus and is the most common gynecologic malignancy.</li>
                    <li><strong>Vaginal Cancer:</strong> A rare cancer that starts in the vagina.</li>
                    <li><strong>Vulvar Cancer:</strong> Arises on the external genitalia (vulva) and may present with lesions or itching.</li>
                </ul>
                <h3>Symptoms</h3>
                <ul>
                    <li>Abnormal vaginal bleeding or discharge</li>
                    <li>Pelvic pain or pressure</li>
                    <li>Changes in bowel or bladder habits</li>
                    <li>Pain during intercourse</li>
                    <li>Bloating or feeling full quickly after eating</li>
                    <li>Itching, burning, or irritation in the genital area</li>
                    <li>Unexplained weight loss or fatigue</li>
                </ul>
                <h3>Causes & Risk Factors</h3>
                <ol>
                    <li>Human papillomavirus (HPV) infection — primary cause for cervical cancer.</li>
                    <li>Hormonal imbalances (e.g., estrogen excess) — associated with endometrial cancer.</li>
                    <li>Genetic predisposition or family history (BRCA mutations for ovarian cancer).</li>
                    <li>Environmental factors such as smoking.</li>
                    <li>Advanced age.</li>
                    <li>Chronic inflammation or infections.</li>
                    <li>Immunosuppression.</li>
                </ol>
                <h3>Diagnosis</h3>
                <p>Diagnosis combines clinical examination with targeted tests:</p>
                <ul>
                    <li><strong>Pap Smear:</strong> Screening test for cervical pre-cancer and cancer.</li>
                    <li><strong>Pelvic Exam:</strong> Physical assessment to detect masses or abnormalities.</li>
                    <li><strong>Imaging:</strong> Ultrasound, CT, MRI, or PET scans for staging and extent assessment.</li>
                    <li><strong>Biopsy:</strong> Tissue sampling is definitive for diagnosis.</li>
                    <li><strong>Staging:</strong> Determines spread and guides treatment planning.</li>
                </ul>
                <h3>Treatment Options</h3>
                <p>Dr. Keerthi provides evidence-based, multidisciplinary care including:</p>
                <ul>
                    <li><strong>Surgery:</strong> Hysterectomy, ovarian debulking, lymph node dissection, and minimally invasive laparoscopic or robotic procedures.</li>
                    <li><strong>Radiation Therapy:</strong> External beam or brachytherapy when indicated.</li>
                    <li><strong>Chemotherapy:</strong> Systemic therapy tailored to cancer type and stage.</li>
                    <li><strong>Hormone Therapy:</strong> For hormone-sensitive tumors like some endometrial cancers.</li>
                    <li><strong>Targeted & Immunotherapy:</strong> Advanced systemic options for selected patients.</li>
                </ul>
                <h3>Supportive Care</h3>
                <p>Fertility preservation, psychological support, and pain management are integral parts of treatment planning, especially for women of childbearing age.</p>
                <h3>Why Choose Dr. M.S.S. Keerthi</h3>
                <ul>
                    <li>Extensive surgical oncology experience with thousands of cancer surgeries performed.</li>
                    <li>Access to state-of-the-art facilities at Hills Gastro & Onco Care and Apollo Hospital.</li>
                    <li>Comprehensive diagnostic services under one roof for faster, coordinated care.</li>
                    <li>Compassionate, personalised treatment planning and experienced support staff.</li>
                </ul>
                <h3>Book an Appointment</h3>
                <p>Call <a href="tel:+919490808080">+91 94908 08080</a> or <a href="https://www.hillsoncocare.com/book-an-appointment/" target="_blank" rel="noopener noreferrer">book online</a> for consultations at Hills Gastro & Onco Care or Apollo Hospital, Secunderabad.</p>
                <h3>Frequently Asked Questions</h3>
                <p><strong>Which doctor is best for Gynecological Cancer?</strong> Dr. M.S.S. Keerthi is an experienced surgical oncologist specialising in gynecological oncology and minimally invasive cancer surgery.</p>
                <p><strong>What is the main cause of gynecologic cancer?</strong> Causes vary by cancer type; HPV is the leading cause of cervical cancer, while genetics and hormonal factors play roles in other types.</p>
                <p><strong>Who is at risk?</strong> Risk factors include HPV infection, age, family history, obesity, smoking, and immunosuppression.</p>
                <p><strong>What are the 5 gynecological cancers?</strong> Cervical, ovarian, uterine (endometrial), vaginal, and vulvar cancers.</p>`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/gynecologic-cancer.jpg',
            symptoms: `Abnormal vaginal bleeding, pelvic pain, bloating, changes in bowel or bladder habits, pain during intercourse, and unexplained weight loss or fatigue.`,
            precautions: [
                'Attend regular cervical screening (Pap smear) and HPV vaccination if eligible.',
                'Report abnormal bleeding or persistent pelvic symptoms early.',
                'Maintain a healthy lifestyle including weight management and smoking cessation.',
                'Discuss family history and genetic testing with your specialist when appropriate.',
                'Choose multidisciplinary care for comprehensive treatment planning.'
            ]
        },
        hpb: {
            title: 'HPB (Hepato-Pancreato-Biliary) Surgery',
            description: `HPB surgery (Hepato-Pancreato-Biliary) focuses on disorders of the liver, pancreas, and biliary tree. <strong>Dr. M.S.S. Keerthi</strong> is an experienced HPB and minimally invasive surgeon at <a href="https://www.hillsoncocare.com/" target="_blank" rel="noopener noreferrer">Hills Gastro & Onco Care</a> and Apollo Hospital, Secunderabad, offering laparoscopic and robotic techniques for complex HPB conditions.<br><br>
                <h3>What is HPB Surgery?</h3>
                <p>HPB surgery treats diseases of the liver, pancreas, and biliary system, including cancers, cysts, strictures, and trauma. It requires specialist diagnostic workup and multidisciplinary management.</p>
                <h3>Conditions Treated</h3>
                <ul>
                    <li>Liver and pancreatic cancer</li>
                    <li>Gallbladder cancer</li>
                    <li>Liver and pancreatic cysts</li>
                    <li>Biliary tract disorders (stones, strictures, cholangitis)</li>
                </ul>
                <h3>Diagnostic Tests</h3>
                <ul>
                    <li>Blood tests: LFTs, tumor markers (AFP, CA19-9) and other relevant panels</li>
                    <li>Imaging: Ultrasound, CT, MRI, MRCP, EUS, PET</li>
                    <li>Biopsies: Image-guided liver or pancreatic biopsy, EUS-guided FNA when needed</li>
                    <li>Cholangiography (PTC/ERCP/IOC) to evaluate bile ducts</li>
                </ul>
                <h3>Types of HPB Surgery</h3>
                <ul>
                    <li>Laparoscopic subtotal cholecystectomy for difficult gallbladder cases</li>
                    <li>Laparoscopic common bile duct exploration for stone clearance</li>
                    <li>Laparoscopic cystogastrostomy for pancreatic pseudocysts</li>
                    <li>Open HPB cancer resections and complex oncologic procedures (e.g., liver resection, Whipple)</li>
                </ul>
                <h3>When is Surgery Recommended?</h3>
                <p>Indications include malignant tumours of the liver, pancreas, bile ducts, symptomatic cysts or abscesses, biliary obstruction, and traumatic injuries requiring repair.</p>
                <h3>Symptoms of HPB Conditions</h3>
                <ul>
                    <li>Abdominal pain or fullness</li>
                    <li>Jaundice (yellowing of skin and eyes)</li>
                    <li>Digestive problems (nausea, vomiting, diarrhea)</li>
                    <li>Unexplained weight loss and fatigue</li>
                </ul>
                <h3>Treatment Approach</h3>
                <p>Treatment is personalised and may include surgery, ablation, embolization, endoscopic or percutaneous interventions, systemic therapy, and supportive care. Minimally invasive options are prioritised when clinically appropriate to reduce recovery time.</p>
                <h3>Recovery Process</h3>
                <p>Recovery varies by procedure but generally involves a short hospital stay, effective pain management, gradual diet advancement, activity progression, and follow-up surveillance. Long-term monitoring is provided for oncologic cases.</p>
                <h3>Why Choose Dr. M.S.S. Keerthi</h3>
                <ul>
                    <li>17+ years of surgical oncology and HPB experience</li>
                    <li>Expertise in laparoscopic and robotic HPB procedures</li>
                    <li>Comprehensive diagnostic and multidisciplinary support</li>
                    <li>Patient-centred care and experienced surgical team</li>
                </ul>
                <h3>Book an Appointment</h3>
                <p>Call <a href="tel:+919490808080">+91 94908 08080</a> or <a href="https://www.hillsoncocare.com/book-an-appointment/" target="_blank" rel="noopener noreferrer">book online</a> for HPB consultations at Hills Gastro & Onco Care or Apollo Hospital, Secunderabad.</p>
                <h3>FAQ</h3>
                <p><strong>What is HPB cancer?</strong> Malignancies affecting the liver, pancreas, or bile ducts, including hepatocellular carcinoma, cholangiocarcinoma, and pancreatic cancer.</p>
                <p><strong>How long does it take to recover from HPB surgery?</strong> Recovery time depends on the procedure; minimally invasive procedures have faster recovery than open resections.</p>`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/HPB-surgery.jpg',
            symptoms: `Abdominal pain, jaundice, digestive disturbances, unexplained weight loss, and fatigue.`,
            precautions: [
                'Report persistent abdominal pain or jaundice early.',
                'Manage chronic liver disease and follow surveillance if at-risk.',
                'Avoid excessive alcohol and maintain healthy body weight.',
                'Follow pre- and post-operative instructions closely for best recovery.',
                'Choose multidisciplinary centres for complex HPB care.'
            ]
        },
        robotic: {
            title: 'Robotic Cancer Surgery',
            description: `Robotic (robot-assisted) surgery combines surgical precision with advanced robotics to perform minimally invasive cancer procedures. <strong>Dr. M.S.S. Keerthi</strong> is a leading robotic onco surgeon in Hyderabad and Secunderabad, performing thousands of robotic cancer procedures using advanced platforms.<br><br>
                <h3>What is Robotic Surgery?</h3>
                <p>Robotic surgery enhances the surgeon’s dexterity, control, and 3D visualization to perform precise operations through small incisions, often resulting in less pain, faster recovery, and smaller scars.</p>
                <h3>Types of Robotic Cancer Surgery</h3>
                <ul>
                    <li>Robotic prostatectomy</li>
                    <li>Robotic hysterectomy and gynecologic oncology procedures</li>
                    <li>Robotic colorectal resections</li>
                    <li>Robotic liver and pancreatic resections</li>
                    <li>Robotic-assisted complex oncologic resections in confined spaces</li>
                </ul>
                <h3>Advantages</h3>
                <ul>
                    <li>Improved precision and control</li>
                    <li>Minimally invasive with smaller incisions</li>
                    <li>High-definition 3D visualization</li>
                    <li>Reduced blood loss and infection risk</li>
                    <li>Faster recovery and less postoperative pain</li>
                </ul>
                <h3>Risks</h3>
                <p>Risks mirror other surgeries: infection, bleeding, adjacent organ injury, anesthesia complications, blood clots, and the possibility of incomplete tumour removal depending on disease extent.</p>
                <h3>What to Expect During Robotic Surgery</h3>
                <ol>
                    <li>Preparation and anesthesia</li>
                    <li>Small incisions for robotic ports and camera</li>
                    <li>Surgeon operates from a console controlling robotic arms</li>
                    <li>Procedure performed with enhanced visualization and precision</li>
                    <li>Closure and postoperative recovery</li>
                </ol>
                <h3>Recovery</h3>
                <p>Recovery times are often shorter than open surgery: hospital stay commonly 1–2 days for many procedures, gradual return to activities, and specific postoperative instructions from the surgical team.</p>
                <h3>Why Choose Dr. M.S.S. Keerthi</h3>
                <ul>
                    <li>Over 17 years of oncologic surgical experience with extensive robotic case volume</li>
                    <li>Expertise in laparoscopic and robotic minimal access oncology</li>
                    <li>Multidisciplinary care and modern operating facilities</li>
                    <li>Patient-centred planning and compassionate aftercare</li>
                </ul>
                <h3>Book an Appointment</h3>
                <p>Call <a href="tel:+919490808080">+91 94908 08080</a> or <a href="https://www.hillsoncocare.com/book-an-appointment/" target="_blank" rel="noopener noreferrer">book online</a> for robotic oncology consultations at Hills Gastro & Onco Care or Apollo Hospital.</p>
                <h3>FAQ</h3>
                <p><strong>Can robotic surgery cure cancer?</strong> Robotic surgery is a tool for removing tumours; cure depends on cancer type, stage, and combined treatment modalities.</p>
                <p><strong>How long is recovery?</strong> Most patients recover faster than after open surgery, but recovery depends on the procedure and individual factors.</p>`,
            image: 'https://www.hillsoncocare.com/wp-content/uploads/2023/11/robotic-onco-surgeon.jpg',
            symptoms: `Depends on the underlying cancer — symptoms are disease-specific (e.g., pelvic pain, bleeding, obstructive symptoms).`,
            precautions: [
                'Discuss candidacy for robotic surgery with your surgeon.',
                'Follow preoperative fasting and medication instructions.',
                'Arrange post-discharge support and follow-up care.',
                'Report any unusual symptoms promptly during recovery.'
            ]
        }
    };

    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    const closeModal = () => {
        if (infoModal) {
            infoModal.classList.add('hidden');
            infoModal.classList.remove('show');
            infoModal.style.display = 'none';
        }
    };

    const openInfoModal = key => {
        if (!infoModal) return;
        const content = modalContents[key];
        if (!content) return;

        if (modalTitle) modalTitle.textContent = content.title;
        if (modalDescription) modalDescription.innerHTML = content.description;
        if (modalImage) {
            modalImage.src = content.image;
            modalImage.alt = content.title;
        }
        if (modalSymptoms) modalSymptoms.innerHTML = content.symptoms;
        if (modalPrecautions) {
            modalPrecautions.innerHTML = '';
            content.precautions.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                modalPrecautions.appendChild(li);
            });
        }

        infoModal.classList.remove('hidden');
        infoModal.classList.add('show');
        infoModal.style.display = 'flex';
    };

    window.openInfoModal = openInfoModal;

    readMoreButtons.forEach(button => {
        button.addEventListener('click', event => {
            event.stopPropagation();
            const key = button.getAttribute('data-modal-key');
            openInfoModal(key);
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalCloseBottom) {
        modalCloseBottom.addEventListener('click', closeModal);
    }

    if (infoModal) {
        infoModal.addEventListener('click', e => {
            if (e.target === infoModal) {
                closeModal();
            }
        });
    }

    // 8. Dynamic Footer Copyright Year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    // 9. Premium 3D Stack Carousel Controls
    const cards = document.querySelectorAll('.cancer-3d-card');
    const dots = document.querySelectorAll('.carousel-dot');
    const slideLeftBtn = document.getElementById('slide-left');
    const slideRightBtn = document.getElementById('slide-right');
    const viewport = document.querySelector('.cancer-carousel-viewport');
    
    let currentIndex = 0;
    const totalCards = cards.length;

    if (cards.length > 0) {
        const update3DCarousel = (activeIdx) => {
            // Circular boundary check
            currentIndex = (activeIdx + totalCards) % totalCards;
            
            cards.forEach((card, idx) => {
                card.classList.remove('card-active', 'card-next', 'card-prev', 'card-far-next', 'card-far-prev', 'card-hidden');
                
                let diff = idx - currentIndex;
                // Handle circular calculations to keep adjacent cards visible in correct order
                if (diff > totalCards / 2) {
                    diff -= totalCards;
                } else if (diff < -totalCards / 2) {
                    diff += totalCards;
                }
                
                if (diff === 0) {
                    card.classList.add('card-active');
                } else if (diff === 1) {
                    card.classList.add('card-next');
                } else if (diff === -1) {
                    card.classList.add('card-prev');
                } else if (diff === 2) {
                    card.classList.add('card-far-next');
                } else if (diff === -2) {
                    card.classList.add('card-far-prev');
                } else {
                    card.classList.add('card-hidden');
                }
            });

            dots.forEach((dot) => {
                const dotIdx = parseInt(dot.getAttribute('data-dot-index'));
                dot.classList.toggle('active', dotIdx === currentIndex);
            });
        };

        // Clicking side cards shifts focus
        cards.forEach((card) => {
            card.addEventListener('click', (e) => {
                const cardIdx = parseInt(card.getAttribute('data-card-index'));
                if (cardIdx === currentIndex) return;
                e.preventDefault();
                e.stopPropagation();
                update3DCarousel(cardIdx);
            });
        });

        if (slideRightBtn) {
            slideRightBtn.addEventListener('click', () => {
                update3DCarousel(currentIndex + 1);
            });
        }

        if (slideLeftBtn) {
            slideLeftBtn.addEventListener('click', () => {
                update3DCarousel(currentIndex - 1);
            });
        }

        dots.forEach((dot) => {
            dot.addEventListener('click', () => {
                const dotIdx = parseInt(dot.getAttribute('data-dot-index'));
                update3DCarousel(dotIdx);
            });
        });

        // Auto-Play
        let autoPlayInterval;
        const startAutoPlay = () => {
            autoPlayInterval = setInterval(() => {
                update3DCarousel(currentIndex + 1);
            }, 5000);
        };
        const stopAutoPlay = () => {
            if (autoPlayInterval) clearInterval(autoPlayInterval);
        };

        if (viewport) {
            viewport.addEventListener('mouseenter', stopAutoPlay);
            viewport.addEventListener('mouseleave', startAutoPlay);
        }

        // Initialize carousel on load
        update3DCarousel(0);
        startAutoPlay();
    }
});
