document.addEventListener('DOMContentLoaded', () => {
  // === 1. Preloader ===
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    });
    // Fallback: hide preloader if load event takes too long
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }, 2000);
  }

  // === 2. Dark/Light Theme Switcher ===
  const themeToggleBtn = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'dark';

  // Apply initial theme
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      let theme = document.documentElement.getAttribute('data-theme');
      let newTheme = theme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  // === 3. Sticky Navbar ===
  const header = document.querySelector('header');
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Call once initially

  // === 4. Mobile Menu Toggle ===
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close menu when clicking links
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // === 5. Auto Typing Animation (Home Page Only) ===
  const typingSpan = document.querySelector('.typing-text');
  if (typingSpan) {
    const roles = ["Web Developer", "Designer", "Student"];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        typingSpan.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typingSpan.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 150;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 1500; // Pause at end of word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before next word
      }

      setTimeout(type, typingSpeed);
    }
    setTimeout(type, 500);
  }

  // === 6. Scroll-To-Top Button ===
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // === 7. Animate on Scroll (Intersection Observer) ===
  const fadeElements = document.querySelectorAll('.fade-in-scroll');
  if (fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(elem => fadeObserver.observe(elem));
  }

  // === 8. Skills Page progress bars & circles viewport entry animation ===
  const skillSection = document.querySelector('.skills-grid');
  if (skillSection) {
    const skillObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Trigger Linear Skills Fill
          document.querySelectorAll('.progress-fill').forEach(fill => {
            const width = fill.getAttribute('data-width');
            fill.style.width = width;
          });

          // Trigger Circular Skills Fill
          document.querySelectorAll('.circle-fill').forEach(circle => {
            const percentage = circle.getAttribute('data-percent');
            // circle path length is 2 * PI * r = 2 * 3.14 * 50 = 314
            const offset = 314 - (314 * percentage) / 100;
            circle.style.strokeDashoffset = offset;
          });

          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    skillObserver.observe(skillSection);
  }

  // === 9. Contact Form Validation ===
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const fields = [
      { id: 'name', validator: val => val.trim().length >= 2, error: 'Name must be at least 2 characters.' },
      { id: 'email', validator: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val), error: 'Enter a valid email address.' },
      { id: 'subject', validator: val => val.trim().length >= 3, error: 'Subject must be at least 3 characters.' },
      { id: 'message', validator: val => val.trim().length >= 10, error: 'Message must be at least 10 characters.' }
    ];

    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const errorDiv = document.getElementById(`${field.id}-error`);

      if (input && errorDiv) {
        input.addEventListener('input', () => {
          if (field.validator(input.value)) {
            input.classList.remove('invalid');
            errorDiv.style.display = 'none';
          }
        });
      }
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      fields.forEach(field => {
        const input = document.getElementById(field.id);
        const errorDiv = document.getElementById(`${field.id}-error`);

        if (input && errorDiv) {
          if (!field.validator(input.value)) {
            input.classList.add('invalid');
            errorDiv.textContent = field.error;
            errorDiv.style.display = 'block';
            isValid = false;
          } else {
            input.classList.remove('invalid');
            errorDiv.style.display = 'none';
          }
        }
      });

      if (isValid) {
        // Mock success submission feedback
        const formSubmitBtn = contactForm.querySelector('button[type="submit"]');
        const originalContent = formSubmitBtn.innerHTML;
        formSubmitBtn.disabled = true;
        formSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        setTimeout(() => {
          formSubmitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
          formSubmitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
          contactForm.reset();
          
          setTimeout(() => {
            formSubmitBtn.disabled = false;
            formSubmitBtn.innerHTML = originalContent;
            formSubmitBtn.style.background = '';
          }, 3000);
        }, 1500);
      }
    });
  }
});
