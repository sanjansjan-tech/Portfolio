/* ============================================
   SANJAN S — PORTFOLIO INTERACTIVITY
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ─────────────── Navigation ───────────────
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect on navbar
  const handleNavScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // initial check

  // Mobile toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ─────────────── Typewriter Effect (Home page) ───────────────
  const typewriterEl = document.getElementById('typewriter');
  if (typewriterEl) {
    const roles = [
      'AI & ML Engineer',
      'Full Stack Developer',
      'Prompt Engineer',
      'GenAI Enthusiast',
      'Problem Solver'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeWriter() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typewriterEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
      } else {
        typewriterEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000; // pause at end
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 400; // pause before next word
      }

      setTimeout(typeWriter, typeSpeed);
    }

    // Start after a short delay
    setTimeout(typeWriter, 800);
  }

  // ─────────────── Scroll Reveal Animations ───────────────
  const revealElements = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once revealed for performance
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ─────────────── 3D Tilt Effect (Project Cards) ───────────────
  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach(card => {
    const spotlight = card.querySelector('.spotlight');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles (max 10 degrees)
      const tiltX = ((y - centerY) / centerY) * -8;
      const tiltY = ((x - centerX) / centerX) * 8;

      // Apply transform
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`;
      card.style.transition = 'transform 0.1s ease-out';

      // Spotlight gradient follows cursor
      if (spotlight) {
        spotlight.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(0, 180, 255, 0.08), transparent 40%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
      card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
      if (spotlight) {
        spotlight.style.background = 'none';
      }
    });
  });

  // ─────────────── Contact Form Handling ───────────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Set loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
      formStatus.className = 'form-status loading';
      formStatus.textContent = 'Sending your message...';

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          },
          body: formData
        });

        const result = await response.json();

        if (result.success === true || result.success === 'true' || response.ok) {
          formStatus.className = 'form-status success';
          formStatus.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
          contactForm.reset();
        } else {
          throw new Error(result.message || 'Something went wrong');
        }
      } catch (error) {
        formStatus.className = 'form-status error';
        formStatus.textContent = '✕ Failed to send message. Please try emailing directly at sanjansjan@gmail.com';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span>Send Message</span>';

        // Auto-hide status after 6s
        setTimeout(() => {
          formStatus.className = 'form-status';
          formStatus.textContent = '';
        }, 6000);
      }
    });
  }

  // ─────────────── Sound Control ───────────────
  const mainVideo = document.querySelector('.fullscreen-video-bg video');
  const isContactPage = window.location.pathname.includes('contact.html') || !!document.getElementById('contactForm');

  if (mainVideo) {
    if (isContactPage) {
      // Force contact page to be completely silent
      mainVideo.muted = true;
    } else {
      // Try to play with sound automatically
      mainVideo.muted = false;

      const playPromise = mainVideo.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.log("Auto-unmute blocked on page load, waiting for user interaction:", err);
          // Start muted so visual autoplay works
          mainVideo.muted = true;
          mainVideo.play().catch(() => {});

          // Unmute on the very first user interaction
          const unmuteOnInteraction = () => {
            if (mainVideo.muted) {
              mainVideo.muted = false;
              mainVideo.play().catch(() => {});
            }
            // Clean up interaction event listeners immediately so it runs exactly once
            interactionEvents.forEach(event => {
              document.removeEventListener(event, unmuteOnInteraction);
            });
          };

          const interactionEvents = ['click', 'mousedown', 'keydown', 'touchstart'];
          interactionEvents.forEach(event => {
            document.addEventListener(event, unmuteOnInteraction, { once: true });
          });
        });
      }

      // Play sound track only once, then continue video loop in silence
      let lastTime = 0;
      const muteAtEnd = () => {
        // If the video looped (currentTime reset back) or is close to the end, mute it
        if (mainVideo.currentTime < lastTime || (mainVideo.duration && mainVideo.currentTime >= mainVideo.duration - 0.4)) {
          mainVideo.muted = true;
          mainVideo.removeEventListener('timeupdate', muteAtEnd);
        }
        lastTime = mainVideo.currentTime;
      };
      mainVideo.addEventListener('timeupdate', muteAtEnd);
    }
  }

  // ─────────────── Video Viewport Optimization ───────────────
  const videos = document.querySelectorAll('video');
  if (videos.length > 0) {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {}); // silently handle autoplay blocking
        } else {
          video.pause();
        }
      });
    }, {
      threshold: 0.1
    });

    videos.forEach(video => videoObserver.observe(video));
  }

  // ─────────────── Skill Pill Hover Glow ───────────────
  const skillPills = document.querySelectorAll('.skill-pill');
  skillPills.forEach(pill => {
    pill.addEventListener('mouseenter', () => {
      // Add a subtle random delay for organic feel
      pill.style.transitionDelay = `${Math.random() * 0.05}s`;
    });
    pill.addEventListener('mouseleave', () => {
      pill.style.transitionDelay = '0s';
    });
  });

  // ─────────────── Timeline Hover Glow ───────────────
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item, index) => {
    // Stagger reveal delay
    item.style.transitionDelay = `${index * 0.1}s`;
  });

  // ─────────────── Smooth Page Load ───────────────
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

  // ─────────────── Ambient Orb Mouse Parallax ───────────────
  const orbs = document.querySelectorAll('.ambient-bg .orb');
  if (orbs.length > 0) {
    let ticking = false;
    document.addEventListener('mousemove', (e) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const x = (e.clientX / window.innerWidth - 0.5) * 2;
          const y = (e.clientY / window.innerHeight - 0.5) * 2;
          orbs.forEach((orb, i) => {
            const factor = (i + 1) * 15;
            orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    });
  }
});
