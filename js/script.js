/* ==========================================================================
   JITHU JOMON - BCA 1ST-YEAR PORTFOLIO JAVASCRIPT
   Features:
   1. Responsive Mobile Hamburger Menu
   2. Dark / Light Theme Toggle (Saved in LocalStorage)
   3. Hero Typing Animation
   4. Active Navigation Link Highlighting on Scroll
   5. Scroll Reveal Animations (IntersectionObserver)
   6. Back-to-Top Button
   7. Editable Technical Skills Manager (Add / Remove / Reset)
   8. Achievements Category Filtering
   9. Certificate, Proof, Project Demo & Resume Preview Modal
   10. Contact Form Validation (Honest Frontend-Only Validation)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Set current year automatically in footer
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* ------------------------------------------------------------------------
       1. RESPONSIVE HAMBURGER NAVIGATION
       ------------------------------------------------------------------------ */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu when a navigation link is clicked
    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    /* ------------------------------------------------------------------------
       2. DARK / LIGHT MODE TOGGLE
       ------------------------------------------------------------------------ */
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load previously saved theme if available
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('portfolio-theme', nextTheme);
    });

    /* ------------------------------------------------------------------------
       3. TYPING ANIMATION IN HERO SECTION
       ------------------------------------------------------------------------ */
    const typingElement = document.getElementById('typing-text');
    const phrases = [
        'BCA 1st-Year Student',
        'Aspiring Software Developer',
        'Python & C Programmer',
        'Web Development Learner',
        'Continuous Problem Solver'
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function runTypingEffect() {
        if (!typingElement) return;
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typingSpeed = isDeleting ? 45 : 85;

        // Pause briefly when full phrase is typed
        if (!isDeleting && charIndex === currentPhrase.length) {
            typingSpeed = 1600;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 350;
        }

        setTimeout(runTypingEffect, typingSpeed);
    }

    runTypingEffect();

    /* ------------------------------------------------------------------------
       4. ACTIVE NAVIGATION HIGHLIGHTING & BACK-TO-TOP BUTTON
       ------------------------------------------------------------------------ */
    const sections = document.querySelectorAll('section[id]');
    const backToTopBtn = document.getElementById('back-to-top');

    function handleScroll() {
        const scrollY = window.scrollY;

        // Highlight active section link in navbar
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 130;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const matchingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (matchingLink) {
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    navLinks.forEach((item) => item.classList.remove('active'));
                    matchingLink.classList.add('active');
                }
            }
        });

        // Show/hide back-to-top button
        if (scrollY > 450) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleScroll);

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ------------------------------------------------------------------------
       5. SCROLL-BASED REVEAL ANIMATIONS
       ------------------------------------------------------------------------ */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    /* ------------------------------------------------------------------------
       6. EDITABLE TECHNICAL SKILLS MANAGER
       Allows the student to remove skills they haven't learned yet or add new ones
       ------------------------------------------------------------------------ */
    const defaultSkillsData = {
        'Programming Languages': [
            { name: 'C', level: 'Developing', percent: 60 },
            { name: 'Python', level: 'Developing', percent: 65 },
            { name: 'Java', level: 'Beginner', percent: 40 },
            { name: 'JavaScript', level: 'Beginner', percent: 50 }
        ],
        'Web Development': [
            { name: 'HTML', level: 'Practicing', percent: 70 },
            { name: 'CSS', level: 'Practicing', percent: 65 },
            { name: 'JavaScript', level: 'Beginner', percent: 50 }
        ],
        'CS Fundamentals': [
            { name: 'Data Structures & Algorithms', level: 'Learning', percent: 40 },
            { name: 'Object-Oriented Programming', level: 'Learning', percent: 45 },
            { name: 'Database Management Systems', level: 'Learning', percent: 45 },
            { name: 'Computer Networks', level: 'Basics', percent: 35 },
            { name: 'Operating Systems', level: 'Basics', percent: 40 }
        ],
        'Tools & Platforms': [
            { name: 'Git and GitHub', level: 'Practicing', percent: 55 },
            { name: 'VS Code', level: 'Comfortable', percent: 75 },
            { name: 'MySQL', level: 'Beginner', percent: 45 },
            { name: 'Linux Basics', level: 'Beginner', percent: 40 }
        ]
    };

    let skillsData = JSON.parse(localStorage.getItem('jithu-skills-data')) || structuredClone(defaultSkillsData);
    let isEditMode = false;

    const skillsGrid = document.getElementById('skills-grid');
    const toggleEditBtn = document.getElementById('toggle-edit-skills');
    const resetSkillsBtn = document.getElementById('reset-skills-btn');

    function saveSkills() {
        localStorage.setItem('jithu-skills-data', JSON.stringify(skillsData));
    }

    function renderSkills() {
        skillsGrid.innerHTML = '';

        Object.entries(skillsData).forEach(([category, items]) => {
            const card = document.createElement('div');
            card.className = 'skill-category-card card';

            // Build list items HTML
            const listHtml = items
                .map(
                    (skill, index) => `
          <div class="skill-item">
            <div class="skill-item-top">
              <span class="skill-name">${skill.name}</span>
              ${isEditMode
                            ? `<button type="button" class="remove-skill-btn" data-category="${category}" data-index="${index}" aria-label="Remove ${skill.name}">Remove &times;</button>`
                            : `<span class="skill-level-badge">${skill.level}</span>`
                        }
            </div>
            <div class="skill-bar-track">
              <div class="skill-bar-fill" style="width: ${skill.percent}%"></div>
            </div>
          </div>
        `
                )
                .join('');

            // Optional Add-Skill input shown only in Edit Mode
            const addFormHtml = isEditMode
                ? `
        <form class="add-skill-form" data-category="${category}">
          <input type="text" placeholder="Add skill to ${category}..." required />
          <button type="submit" class="btn btn-sm btn-primary">Add</button>
        </form>
      `
                : '';

            card.innerHTML = `
        <div class="skill-cat-header">
          <h3>${category}</h3>
          <span class="skill-count">${items.length}</span>
        </div>
        <div class="skill-list">
          ${listHtml || '<p style="font-size:0.85rem;color:var(--text-muted);">No skills listed in this category yet.</p>'}
        </div>
        ${addFormHtml}
      `;

            skillsGrid.appendChild(card);
        });

        // Attach remove listeners in edit mode
        if (isEditMode) {
            document.querySelectorAll('.remove-skill-btn').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const category = btn.dataset.category;
                    const index = Number(btn.dataset.index);
                    skillsData[category].splice(index, 1);
                    saveSkills();
                    renderSkills();
                });
            });

            document.querySelectorAll('.add-skill-form').forEach((form) => {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const category = form.dataset.category;
                    const input = form.querySelector('input');
                    const skillName = input.value.trim();
                    if (skillName) {
                        skillsData[category].push({ name: skillName, level: 'Beginner', percent: 45 });
                        saveSkills();
                        renderSkills();
                    }
                });
            });
        }
    }

    toggleEditBtn.addEventListener('click', () => {
        isEditMode = !isEditMode;
        toggleEditBtn.textContent = isEditMode ? 'Done Customizing Skills' : 'Customize Skills (Edit Mode)';
        resetSkillsBtn.classList.toggle('hidden', !isEditMode);
        renderSkills();
    });

    resetSkillsBtn.addEventListener('click', () => {
        skillsData = structuredClone(defaultSkillsData);
        saveSkills();
        renderSkills();
    });

    // Initial render of skills
    renderSkills();

    /* ------------------------------------------------------------------------
       7. ACHIEVEMENTS CATEGORY FILTER
       ------------------------------------------------------------------------ */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const achievementCards = document.querySelectorAll('.achievement-card');

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            // Update active button state
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const selectedCategory = btn.dataset.category;

            achievementCards.forEach((card) => {
                const cardCategory = card.dataset.category;
                if (selectedCategory === 'all' || cardCategory === selectedCategory) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    /* ------------------------------------------------------------------------
       8. UNIVERSAL PREVIEW MODAL (Certificates, Proofs, Project Demos & Resume)
       ------------------------------------------------------------------------ */
    const modal = document.getElementById('preview-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');

    function openModal(title, contentHtml) {
        modalTitle.textContent = title;
        modalBody.innerHTML = contentHtml;
        modal.classList.remove('hidden');
    }

    function closeModal() {
        modal.classList.add('hidden');
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // Certificate & Achievement Proof Buttons
    document.querySelectorAll('.preview-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
            const title = btn.dataset.title;
            const issuer = btn.dataset.issuer;
            const date = btn.dataset.date;
            const desc = btn.dataset.desc;

            openModal(
                'Certificate / Proof Preview',
                `
        <div class="cert-preview-box">
          <p style="font-family:'Fira Code',monospace;font-size:0.8rem;color:var(--accent-primary);margin-bottom:8px;">
            SAMPLE PLACEHOLDER DOCUMENT
          </p>
          <h4 style="font-size:1.2rem;margin-bottom:8px;">${title}</h4>
          <p style="font-size:0.9rem;color:var(--text-muted);margin-bottom:6px;">Awarded to <strong>Jithu Jomon</strong></p>
          <p style="font-size:0.85rem;color:var(--accent-secondary);">${issuer} &bull; ${date}</p>
        </div>
        <p style="font-size:0.92rem;color:var(--text-muted);">${desc}</p>
        `
            );
        });
    });

    // Project Live Demo Preview Buttons
    document.querySelectorAll('.demo-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
            const project = btn.dataset.project;
            const stack = btn.dataset.stack;
            const notes = btn.dataset.notes;

            openModal(
                `${project} — Demo Info`,
                `
        <p style="margin-bottom:10px;"><strong>Technologies Used:</strong> <span style="color:var(--accent-secondary);">${stack}</span></p>
        <p style="color:var(--text-muted);margin-bottom:16px;">${notes}</p>
        <div class="cert-preview-box" style="padding:16px;">
          <p style="font-size:0.85rem;color:var(--text-muted);">
            Tip: Once you host this project on GitHub Pages or Replit, replace this preview button with a direct link to your live app.
          </p>
        </div>
        `
            );
        });
    });

    // Download Resume Button Action
    const resumeBtn = document.getElementById('download-resume-btn');
    if (resumeBtn) {
        resumeBtn.addEventListener('click', () => {
            openModal(
                'Resume Placeholder — Jithu Jomon',
                `
        <div class="cert-preview-box">
          <h4 style="margin-bottom:6px;">Jithu Jomon — BCA 1st-Year Student</h4>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:12px;">Jain University Kochi &bull; Computer Applications</p>
          <p style="font-size:0.85rem;color:var(--accent-secondary);">
            Save your PDF resume as <code>assets/Jithu_Jomon_Resume.pdf</code> and link it directly to this button when ready.
          </p>
        </div>
        `
            );
        });
    }

    /* ------------------------------------------------------------------------
       9. CONTACT FORM VALIDATION
       ------------------------------------------------------------------------ */
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formFeedback = document.getElementById('form-feedback');

    function setError(input, errorId, message) {
        const errorEl = document.getElementById(errorId);
        if (message) {
            input.classList.add('invalid');
            errorEl.textContent = message;
        } else {
            input.classList.remove('invalid');
            errorEl.textContent = '';
        }
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;

        // Validate Name
        if (nameInput.value.trim().length < 2) {
            setError(nameInput, 'name-error', 'Please enter your name (at least 2 characters).');
            isFormValid = false;
        } else {
            setError(nameInput, 'name-error', '');
        }

        // Validate Email
        if (!isValidEmail(emailInput.value.trim())) {
            setError(emailInput, 'email-error', 'Please enter a valid email address.');
            isFormValid = false;
        } else {
            setError(emailInput, 'email-error', '');
        }

        // Validate Subject
        if (subjectInput.value.trim().length < 3) {
            setError(subjectInput, 'subject-error', 'Please enter a short subject.');
            isFormValid = false;
        } else {
            setError(subjectInput, 'subject-error', '');
        }

        // Validate Message
        if (messageInput.value.trim().length < 10) {
            setError(messageInput, 'message-error', 'Please write a message of at least 10 characters.');
            isFormValid = false;
        } else {
            setError(messageInput, 'message-error', '');
        }

        // Display honest frontend-only confirmation if valid
        if (isFormValid) {
            const mailtoHref = `mailto:jithu.jomon@example.com?subject=${encodeURIComponent(
                subjectInput.value.trim()
            )}&body=${encodeURIComponent(
                `From: ${nameInput.value.trim()} (${emailInput.value.trim()})\n\n${messageInput.value.trim()}`
            )}`;

            formFeedback.classList.remove('hidden');
            formFeedback.innerHTML = `
        <strong>Form Validated!</strong> Since this portfolio runs purely on HTML, CSS, and JavaScript without a backend server,
        your message was not automatically transmitted.
        <br /><br />
        <a href="${mailtoHref}" class="btn btn-sm btn-primary">Open in Your Email App &rarr;</a>
      `;
        } else {
            formFeedback.classList.add('hidden');
        }
    });
});