/**
 * ============================================================================
 * SIVAGAMI — PERSONAL PORTFOLIO JAVASCRIPT
 * Features:
 *  - Mobile hamburger drawer menu
 *  - Dark / Light mode theme switcher with localStorage
 *  - Typewriter dynamic text effect
 *  - Sticky navbar with active scroll-spy links
 *  - Project filtering (All, Frontend, Python & DB)
 *  - Client-side validated contact form with interactive feedback
 *  - Smooth scroll & Back-to-top button
 *  - IntersectionObserver scroll reveal animations
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. THEME SWITCHER (3 COLOR THEMES + DARK/LIGHT MODE)
     -------------------------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const rootElement = document.documentElement;

  // 1. Function to apply color theme and update active buttons
  function setColorTheme(color) {
    rootElement.setAttribute('data-color', color);
    localStorage.setItem('sivagami_color_theme', color);

    const allPaletteBtns = document.querySelectorAll('.palette-btn');
    allPaletteBtns.forEach(btn => {
      if (btn.getAttribute('data-color') === color) {
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  // Retrieve stored color theme, default to 'orange'
  const savedColor = localStorage.getItem('sivagami_color_theme') || 'orange';
  setColorTheme(savedColor);

  // Retrieve stored dark/light theme preference, default to 'dark'
  const savedTheme = localStorage.getItem('sivagami_theme') || 'dark';
  rootElement.setAttribute('data-theme', savedTheme);

  // Attach click listeners to all palette buttons (desktop and mobile)
  const paletteBtns = document.querySelectorAll('.palette-btn');
  paletteBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const selectedColor = btn.getAttribute('data-color');
      if (selectedColor) {
        setColorTheme(selectedColor);
      }
    });
  });

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = rootElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      rootElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('sivagami_theme', newTheme);
    });
  }

  /* --------------------------------------------------------------------------
     2. MOBILE NAVIGATION DRAWER
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking on any navigation link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          navToggle.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Close menu when clicking outside of navbar
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && 
          !navMenu.contains(e.target) && 
          !navToggle.contains(e.target)) {
        navMenu.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. STICKY NAVBAR & ACTIVE NAV LINK (SCROLL SPY)
     -------------------------------------------------------------------------- */
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');

  const handleScroll = () => {
    const scrollY = window.pageYOffset;

    // Header background blur on scroll
    if (header) {
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Scroll Spy for Nav Links
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const linkMatch = document.querySelector(`.nav-menu a[href*="#${sectionId}"]`);

      if (linkMatch) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          linkMatch.classList.add('active-link');
        } else {
          linkMatch.classList.remove('active-link');
        }
      }
    });

    // Back to top button visibility
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial run on page load

  /* --------------------------------------------------------------------------
     4. BACK TO TOP BUTTON ACTION
     -------------------------------------------------------------------------- */
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. TYPEWRITER EFFECT IN HERO SECTION
     -------------------------------------------------------------------------- */
  const typewriterElement = document.getElementById('typewriter');
  if (typewriterElement) {
    const roles = [
      'Aspiring Python Full Stack Developer',
      'B.Sc. Computer Science Student',
      'Continuous Learner & Problem Solver',
      'Frontend & Backend Enthusiast'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 90;

    const typeRole = () => {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 45;
      } else {
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 90;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        // Pause at end of word
        isDeleting = true;
        typeSpeed = 1600;
      } else if (isDeleting && charIndex === 0) {
        // Move to next word
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 400;
      }

      setTimeout(typeRole, typeSpeed);
    };

    // Start typewriter after a short delay
    setTimeout(typeRole, 600);
  }

  /* --------------------------------------------------------------------------
     6. PROJECTS FILTER
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button style
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     7. CONTACT FORM VALIDATION & INTERACTIVE FEEDBACK
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const alertHeading = document.getElementById('alertHeading');
  const alertBody = document.getElementById('alertBody');
  const alertCloseBtn = document.getElementById('alertCloseBtn');

  // Helper function to validate email regex
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Helper function to show/clear field error
  const setFieldError = (inputElement, errorElement, isError) => {
    if (isError) {
      inputElement.classList.add('is-invalid');
      errorElement.classList.add('show');
    } else {
      inputElement.classList.remove('is-invalid');
      errorElement.classList.remove('show');
    }
  };

  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    // Real-time input clearing on typing
    [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('is-invalid');
        const err = input.parentElement.parentElement.querySelector('.error-message');
        if (err) err.classList.remove('show');
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        setFieldError(nameInput, nameError, true);
        isValid = false;
      } else {
        setFieldError(nameInput, nameError, false);
      }

      // Validate Email
      if (!emailInput.value.trim() || !isValidEmail(emailInput.value.trim())) {
        setFieldError(emailInput, emailError, true);
        isValid = false;
      } else {
        setFieldError(emailInput, emailError, false);
      }

      // Validate Subject
      if (!subjectInput.value.trim()) {
        setFieldError(subjectInput, subjectError, true);
        isValid = false;
      } else {
        setFieldError(subjectInput, subjectError, false);
      }

      // Validate Message (minimum 10 characters)
      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        setFieldError(messageInput, messageError, true);
        isValid = false;
      } else {
        setFieldError(messageInput, messageError, false);
      }

      if (isValid) {
        const senderName = nameInput.value.trim();

        // Display success confirmation message
        if (formAlert) {
          formAlert.classList.remove('error');
          formAlert.classList.add('show');
          alertHeading.textContent = `Thank you, ${senderName}!`;
          alertBody.textContent = 'Your message details have been validated. Note: This portfolio is currently running as a client-side frontend demo. To receive actual inbox emails, connect Formspree or EmailJS.';
        }

        // Reset form inputs
        contactForm.reset();

        // Automatically hide alert after 8 seconds
        setTimeout(() => {
          if (formAlert) formAlert.classList.remove('show');
        }, 8000);
      }
    });

    if (alertCloseBtn && formAlert) {
      alertCloseBtn.addEventListener('click', () => {
        formAlert.classList.remove('show');
      });
    }
  }

  /* --------------------------------------------------------------------------
     8. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
     -------------------------------------------------------------------------- */
  const animatedElements = document.querySelectorAll(
    '.stat-card, .skill-category-card, .project-card, .timeline-item, .cert-card, .contact-card, .form-wrapper, .resume-banner'
  );

  animatedElements.forEach(el => {
    el.classList.add('fade-in-element');
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // Trigger animation once
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    animatedElements.forEach(el => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     9. PREVENT WEBSITE ZOOM (MOBILE PINCH, DOUBLE-TAP & DESKTOP CTRL+ZOOM)
     -------------------------------------------------------------------------- */
  // 1. Prevent Ctrl + Mouse Wheel zoom
  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey) {
      e.preventDefault();
    }
  }, { passive: false });

  // 2. Prevent keyboard zoom shortcuts (Ctrl + '+', '-', '=', '0')
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && (
      e.key === '+' ||
      e.key === '-' ||
      e.key === '=' ||
      e.key === '_' ||
      e.key === '0'
    )) {
      e.preventDefault();
    }
  });

  // 3. Prevent iOS Safari multi-finger gesture zoom
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('gesturechange', (e) => e.preventDefault());
  document.addEventListener('gestureend', (e) => e.preventDefault());

  // 4. Prevent multi-touch pinch zoom on mobile browsers
  document.addEventListener('touchmove', (e) => {
    if (e.touches.length > 1) {
      e.preventDefault();
    }
  }, { passive: false });

  // 5. Prevent double-tap to zoom
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, false);

});
