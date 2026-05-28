document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     HEADER SCROLL EFFECT
     ========================================================================== */
  const header = document.querySelector('.header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check on load


  /* ==========================================================================
     MOBILE HAMBURGER MENU
     ========================================================================== */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-menu a');

  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent background scrolling when menu is open
    if (navMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  hamburger.addEventListener('click', toggleMenu);

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });



  /* ==========================================================================
     INTERIOR AUTO SLIDER
     ========================================================================== */
  const slides = document.querySelectorAll('.interior-slide');
  const dots = document.querySelectorAll('.interior-slider-dots .dot');
  const prevBtn = document.querySelector('.interior-slider-btn.prev-btn');
  const nextBtn = document.querySelector('.interior-slider-btn.next-btn');
  
  let currentSlide = 0;
  const slideIntervalTime = 3000; // 3 seconds
  let slideInterval;

  const showSlide = (index) => {
    // Wrap around logic
    if (index >= slides.length) {
      currentSlide = 0;
    } else if (index < 0) {
      currentSlide = slides.length - 1;
    } else {
      currentSlide = index;
    }

    // Update active class on slides
    slides.forEach((slide, i) => {
      if (i === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update active class on dots
    dots.forEach((dot, i) => {
      if (i === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const nextSlide = () => {
    showSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    showSlide(currentSlide - 1);
  };

  const startSlideShow = () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, slideIntervalTime);
  };

  // Button Controls
  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startSlideShow(); // Reset interval
    });

    prevBtn.addEventListener('click', () => {
      prevSlide();
      startSlideShow(); // Reset interval
    });
  }

  // Dot Navigation
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetIndex = parseInt(dot.getAttribute('data-index'), 10);
      showSlide(targetIndex);
      startSlideShow(); // Reset interval
    });
  });

  // Initialize
  if (slides.length > 0) {
    startSlideShow();
  }


  /* ==========================================================================
     CONTACT FORM HANDLING (Inquiry)
     ========================================================================== */
  const inquiryForm = document.getElementById('inquiryForm');
  const successScreen = document.getElementById('successScreen');
  const btnLaunchMailer = document.getElementById('btnLaunchMailer');
  const btnResetForm = document.getElementById('btnResetForm');

  // Input Fields & Errors
  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validate: (val) => val.trim().length > 0
    },
    tel: {
      input: document.getElementById('tel'),
      error: document.getElementById('telError'),
      validate: (val) => {
        // Basic Japanese phone number validation
        const cleaned = val.replace(/[-()\s]/g, '');
        return cleaned.length >= 10 && cleaned.length <= 11 && /^\d+$/.test(cleaned);
      }
    },
    content: {
      input: document.getElementById('content'),
      error: document.getElementById('contentError'),
      validate: (val) => val.trim().length > 0
    }
  };

  // State to store submitted data for mailto link
  let submittedData = {
    name: '',
    tel: '',
    content: ''
  };

  // Input field real-time validation clearance
  Object.keys(fields).forEach(key => {
    const field = fields[key];
    field.input.addEventListener('input', () => {
      if (field.validate(field.input.value)) {
        field.input.classList.remove('error');
        field.error.style.display = 'none';
      }
    });
  });

  // Handle Form Submission
  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;

    // Validate all fields
    Object.keys(fields).forEach(key => {
      const field = fields[key];
      const value = field.input.value;
      
      if (!field.validate(value)) {
        field.input.classList.add('error');
        field.error.style.display = 'block';
        isValid = false;
      } else {
        field.input.classList.remove('error');
        field.error.style.display = 'none';
      }
    });

    if (isValid) {
      // Store data
      submittedData = {
        name: fields.name.input.value,
        tel: fields.tel.input.value,
        content: fields.content.input.value
      };

      // Show Success Screen with smooth transition
      inquiryForm.style.display = 'none';
      successScreen.style.display = 'flex';
      
      // Auto-focus on Launch Mailer button
      btnLaunchMailer.focus();
    }
  });

  // Generate Mailto Link and launch mailer
  const launchMailer = () => {
    const destination = 'yuu.haya.toshi@gmail.com';
    const subject = encodeURIComponent('【ゆいまーる美ら島】HPお問い合わせ');
    const body = encodeURIComponent(
      `ゆいまーる美ら島 お問い合わせ窓口様\n\n` +
      `ホームページより以下のお問い合わせがありました。\n\n` +
      `----------------------------------------\n` +
      `【お名前】\n${submittedData.name} 様\n\n` +
      `【お電話番号】\n${submittedData.tel}\n\n` +
      `【お問い合わせ内容】\n${submittedData.content}\n` +
      `----------------------------------------\n\n` +
      `内容をご確認の上、ご対応をお願いいたします。`
    );

    window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
  };

  btnLaunchMailer.addEventListener('click', launchMailer);

  // Reset form to write a new one
  btnResetForm.addEventListener('click', () => {
    inquiryForm.reset();
    
    // Clear styles
    Object.keys(fields).forEach(key => {
      fields[key].input.classList.remove('error');
      fields[key].error.style.display = 'none';
    });

    successScreen.style.display = 'none';
    inquiryForm.style.display = 'block';
  });


  /* ==========================================================================
     INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
     ========================================================================== */
  // Add animation classes dynamically
  const animateElements = [
    ...document.querySelectorAll('.section-header'),
    ...document.querySelectorAll('.concept-text-box'),
    ...document.querySelectorAll('.concept-image-box'),
    ...document.querySelectorAll('.menu-card'),
    ...document.querySelectorAll('.interior-img-box'),
    ...document.querySelectorAll('.interior-text-box'),
    ...document.querySelectorAll('.info-details-box'),
    ...document.querySelectorAll('.info-map-box'),
    ...document.querySelectorAll('.contact-card')
  ];

  // Set initial styles for animation candidates
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
  });

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.12 // Trigger when 12% of the element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);

  animateElements.forEach(el => observer.observe(el));
});
