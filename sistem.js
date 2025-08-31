function scrollLeftCatalog(button) {
  const container = button.nextElementSibling;
  if (container) {
    container.scrollBy({
      left: -300,
      behavior: "smooth"
    });
  }
}

function scrollRightCatalog(button) {
  const container = button.previousElementSibling;
  if (container) {
    container.scrollBy({
      left: 300,
      behavior: "smooth"
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('slider');
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  let index = 0;
  let intervalId;

  function showSlide(i) {
    if (i < 0) index = slides.length - 1;
    else if (i >= slides.length) index = 0;
    else index = i;
    slider.style.transform = `translateX(${-index * 100}%)`;
  }

  function nextSlide() {
    showSlide(index + 1);
  }

  function prevSlide() {
    showSlide(index - 1);
  }

  if (nextBtn && prevBtn && slider && slides.length) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetInterval();
    });
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetInterval();
    });

    function resetInterval() {
      clearInterval(intervalId);
      intervalId = setInterval(nextSlide, 4000);
    }

    intervalId = setInterval(nextSlide, 4000);
  }

  // --- Floating Particles ---
  function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 5 + 's';
      const size = Math.random() * 3 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      container.appendChild(particle);
    }
  }

  // --- Shooting Stars ---
  function createShootingStars() {
    const container = document.body;
    for (let i = 0; i < 8; i++) {
      const star = document.createElement('div');
      star.className = 'shooting-star';
      star.style.top = Math.random() * 100 + '%';
      star.style.left = Math.random() * 20 + '%';
      star.style.animationDelay = Math.random() * 6 + 's';
      star.style.animationDuration = (2 + Math.random() * 2) + 's';
      container.appendChild(star);
    }
  }

  // --- Back to Top ---
  function setupBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- Social Icons Hover ---
  function setupSocialIcons() {
    const socialIcons = document.querySelectorAll('.social-icon');
    const icons = ['Facebook', 'Instagram', 'Twitter', 'LinkedIn'];
    socialIcons.forEach((icon, index) => {
      icon.setAttribute('title', icons[index]);
      icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'translateY(-5px) scale(1.1)';
      });
      icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'translateY(0) scale(1)';
      });
    });
  }

  // --- Newsletter Validation ---
  function setupNewsletter() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      if (input && input.value && input.value.includes('@')) {
        input.style.background = 'rgba(0,255,0,0.15)';
        input.value = '';
        input.placeholder = 'Terima kasih!';
        setTimeout(() => {
          input.placeholder = 'Email Anda';
          input.style.background = 'rgba(114, 55, 153, 0.2)';
        }, 2000);
      }
    });
  }

  // --- Hamburger Menu ---
  const hamburger = document.querySelector('.hamburger');
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('.nav');
  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      menu.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !menu.contains(e.target)) {
        hamburger.classList.remove('active');
        menu.classList.remove('active');
      }
    });
  }

  // --- Navbar Scroll Effect ---
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  }

  // --- Smooth Anchor Scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        if (hamburger && menu) {
          hamburger.classList.remove('active');
          menu.classList.remove('active');
        }
      }
    });
  });

  // --- Footer Section Animation ---
  const footerSections = document.querySelectorAll('.footer-section');
  footerSections.forEach((section, idx) => {
    section.style.transitionDelay = (idx * 0.1) + 's';
  });

  // --- Footer Scroll Effect ---
  window.addEventListener('scroll', () => {
    const footer = document.querySelector('.footer');
    if (!footer) return;
    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.body.scrollHeight;
    const scrollPercent = (scrollPosition / (documentHeight - windowHeight)) * 100;
    if (scrollPercent > 70) {
      footer.style.background = 'rgba(0, 0, 0, 0.95)';
    } else {
      footer.style.background = 'rgba(0, 0, 0, 0.9)';
    }
    // Parallax for shooting stars
    const stars = document.querySelectorAll('.shooting-star');
    const rate = scrollPosition * -0.5;
    stars.forEach(star => {
      star.style.transform = `translateY(${rate}px)`;
    });
  });

  // --- Init All ---
  createParticles();
  createShootingStars();
});