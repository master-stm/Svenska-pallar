// Professional Website Animations and Interactions
document.addEventListener('DOMContentLoaded', function() {
  
  // Mobile Navigation Toggle
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function() {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Smooth Scrolling for Navigation Links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
      
      // Close mobile menu if open
      if (navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  });

  // Navbar Background on Scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(255, 255, 255, 0.98)';
      navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
} else {
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      navbar.style.boxShadow = 'none';
    }
  });

  // Scroll Reveal Animation
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, observerOptions);

  // Observe elements for scroll reveal
  const revealElements = document.querySelectorAll('.service-card, .product-card, .testimonial-card, .value-item, .sustainability-stat, .contact-item');
  revealElements.forEach(el => {
    el.classList.add('scroll-reveal');
    observer.observe(el);
  });

  // Parallax Effect for Hero Section
  const hero = document.querySelector('.hero');
  const heroBackground = document.querySelector('.hero-background');
  
  window.addEventListener('scroll', function() {
    if (hero && heroBackground) {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      heroBackground.style.transform = `translateY(${rate}px)`;
    }
  });

  // Counter Animation for Statistics
  function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
      start += increment;
      if (start < target) {
        element.textContent = Math.floor(start) + (target.toString().includes('%') ? '%' : '+');
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    }
    
    updateCounter();
  }

  // Animate counters when they come into view
  const statNumbers = document.querySelectorAll('.stat-number, .stat-percentage');
  const counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target.textContent;
        const numericValue = parseInt(target.replace(/\D/g, ''));
        animateCounter(entry.target, numericValue, 2000);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => {
    counterObserver.observe(stat);
  });

  // Button Hover Effects
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Card Hover Effects
  const cards = document.querySelectorAll('.service-card, .product-card, .testimonial-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Form Validation and Enhancement
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const formObject = {};
      formData.forEach((value, key) => {
        formObject[key] = value;
      });
      
      // Simple validation
      const requiredFields = this.querySelectorAll('[required]');
      let isValid = true;
      
      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          field.style.borderColor = '#e53e3e';
          isValid = false;
        } else {
          field.style.borderColor = '#e2e8f0';
        }
      });
      
      if (isValid) {
        // Show success message
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Skickat!';
        submitBtn.style.background = '#38a169';
        
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          this.reset();
        }, 3000);
      }
    });
  }

  // Floating Action Buttons
  const floatingBtns = document.querySelectorAll('.floating-btn');
  floatingBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      if (this.classList.contains('call-btn')) {
        // Simulate phone call
        window.location.href = 'tel:08-123-456-78';
      } else if (this.classList.contains('chat-btn')) {
        // Scroll to contact form
        const contactSection = document.querySelector('#kontakt');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Loading Animation
  const loadingScreen = document.createElement('div');
  loadingScreen.className = 'loading';
  loadingScreen.innerHTML = '<div class="loader"></div>';
  document.body.appendChild(loadingScreen);

  window.addEventListener('load', function() {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      setTimeout(() => {
        loadingScreen.remove();
      }, 500);
    }, 1000);
  });

  // Typing Animation for Hero Title
  const heroTitle = document.querySelector('h1');
  if (heroTitle) {
    const originalHTML = heroTitle.innerHTML;
    const textContent = heroTitle.textContent;
    const highlightStart = textContent.indexOf('hållbara lösningar');
    
    heroTitle.innerHTML = '';
    heroTitle.style.borderRight = '2px solid #2b6cb0';
    heroTitle.style.animation = 'blink 1s infinite';
    
    let i = 0;
    let currentText = '';
    
    function typeWriter() {
      if (i < textContent.length) {
        currentText += textContent.charAt(i);
        
        if (i < highlightStart) {
          // Before the highlight part
          heroTitle.innerHTML = currentText + '<span class="highlight" style="display: inline-block;">hållbara lösningar</span>';
        } else if (i < highlightStart + 'hållbara lösningar'.length) {
          // During the highlight part
          const highlightProgress = i - highlightStart;
          const highlightText = 'hållbara lösningar'.substring(0, highlightProgress);
          const remainingHighlight = 'hållbara lösningar'.substring(highlightProgress);
          heroTitle.innerHTML = textContent.substring(0, highlightStart) + 
            '<span class="highlight" style="display: inline-block;">' + highlightText + '</span>' + 
            remainingHighlight;
        } else {
          // After the highlight part
          heroTitle.innerHTML = textContent.substring(0, highlightStart) + 
            '<span class="highlight" style="display: inline-block;">hållbara lösningar</span>' + 
            textContent.substring(highlightStart + 'hållbara lösningar'.length, i + 1);
        }
        
        i++;
        setTimeout(typeWriter, 80);
      } else {
        // Animation complete, restore original HTML and remove cursor
        heroTitle.innerHTML = originalHTML;
        heroTitle.style.borderRight = 'none';
        heroTitle.style.animation = 'none';
      }
    }
    
    // Start typing animation after a short delay
    setTimeout(typeWriter, 800);
  }

  // Intersection Observer for Section Headers
  const sectionHeaders = document.querySelectorAll('.section-header');
  const headerObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.8s ease-out';
      }
    });
  }, { threshold: 0.3 });

  sectionHeaders.forEach(header => {
    headerObserver.observe(header);
  });

  // Smooth reveal for about section values
  const valueItems = document.querySelectorAll('.value-item');
  const valueObserver = new IntersectionObserver(function(entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.animation = 'fadeInLeft 0.6s ease-out';
        }, index * 200);
        valueObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  valueItems.forEach(item => {
    valueObserver.observe(item);
  });

  // Add scroll progress indicator
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(135deg, #2b6cb0, #3182ce);
    z-index: 9999;
    transition: width 0.1s ease;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', function() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  });

  // Add subtle animations to icons
  const icons = document.querySelectorAll('.service-icon, .product-image, .pallet-image');
  icons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    icon.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1) rotate(0deg)';
    });
  });

  console.log('Svenska Pallar website loaded successfully! 🚀');
});
