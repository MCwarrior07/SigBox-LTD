document.addEventListener('DOMContentLoaded', () => {
  // --- Header Scroll Effect ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Menu ---
  const mobileToggle = document.querySelector('.mobile-toggle');
  const closeMenu = document.querySelector('.close-menu');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav .nav-link');

  mobileToggle.addEventListener('click', () => {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  const closeMobileNav = () => {
    mobileNav.classList.remove('open');
    document.body.style.overflow = 'auto';
  };

  closeMenu.addEventListener('click', closeMobileNav);
  mobileLinks.forEach(link => link.addEventListener('click', closeMobileNav));

  // --- Active Link Highlight (Intersection Observer) ---
  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // --- Reveal Animations (Intersection Observer) ---
  const revealElements = document.querySelectorAll('[data-reveal]');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger effect
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, index * 100 % 400); // Stagger up to 4 items
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Contact Form Validation ---
  const contactForm = document.getElementById('contactForm');
  const successBanner = document.querySelector('.form-success');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const inputs = contactForm.querySelectorAll('.form-input');
    
    inputs.forEach(input => {
      const error = input.nextElementSibling;
      error.style.display = 'none';
      input.style.borderColor = '';

      if (input.hasAttribute('required') && !input.value.trim()) {
        isValid = false;
        error.textContent = 'This field is required';
        error.style.display = 'block';
        input.style.borderColor = '#ef4444';
      } else if (input.type === 'email' && input.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
          isValid = false;
          error.textContent = 'Please enter a valid email address';
          error.style.display = 'block';
          input.style.borderColor = '#ef4444';
        }
      } else if (input.id === 'message' && input.value.length < 20) {
        isValid = false;
        error.textContent = 'Message must be at least 20 characters';
        error.style.display = 'block';
        input.style.borderColor = '#ef4444';
      }
    });

    if (isValid) {
      // Simulate success
      contactForm.style.display = 'none';
      successBanner.style.display = 'block';
      successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  // --- Reviews Carousel (Mobile) ---
  const reviewsGrid = document.querySelector('.reviews-grid');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  let currentReview = 0;

  const updateCarousel = () => {
    if (window.innerWidth <= 768) {
      reviewsGrid.style.transform = `translateX(-${currentReview * 100}%)`;
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentReview);
      });
    } else {
      reviewsGrid.style.transform = 'none';
    }
  };

  nextBtn?.addEventListener('click', () => {
    currentReview = (currentReview + 1) % 3;
    updateCarousel();
  });

  prevBtn?.addEventListener('click', () => {
    currentReview = (currentReview - 1 + 3) % 3;
    updateCarousel();
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      currentReview = idx;
      updateCarousel();
    });
  });

  window.addEventListener('resize', updateCarousel);

  // --- Back to Top ---
  const backToTop = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  // --- Cookie Banner ---
  const cookieBanner = document.querySelector('.cookie-banner');
  const acceptBtn = document.getElementById('acceptCookies');
  const declineBtn = document.getElementById('declineCookies');

  if (!localStorage.getItem('cookieConsent')) {
    setTimeout(() => {
      cookieBanner.style.display = 'block';
    }, 2000);
  }

  acceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'accepted');
    cookieBanner.style.display = 'none';
  });

  declineBtn.addEventListener('click', () => {
    localStorage.setItem('cookieConsent', 'declined');
    cookieBanner.style.display = 'none';
  });

  // --- Smooth Scroll with Focus Management ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
        
        // Move focus to heading if it exists
        const heading = targetElement.querySelector('h2, h1');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          heading.focus({ preventScroll: true });
        }
      }
    });
  });
});
