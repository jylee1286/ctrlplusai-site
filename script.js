/* ========================================
   Ctrl + AI — JavaScript
   ======================================== */

// Scroll Reveal Animation
document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for scroll reveals
  const revealElements = document.querySelectorAll('[data-scroll-reveal]');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));
  
  // Title lines - reveal on load with stagger
  const titleLines = document.querySelectorAll('.title-line');
  titleLines.forEach((line, i) => {
    setTimeout(() => {
      line.classList.add('revealed');
    }, 400 + (i * 200));
  });
  
  // Typewriter cursor removal after animation
  const typewriter = document.querySelector('.typewriter');
  if (typewriter) {
    setTimeout(() => {
      typewriter.classList.add('done');
    }, 3500); // typing animation (2s) + delay (1.5s)
  }
  
  // Parallax effect on scroll for hero keys
  const keysContainer = document.querySelector('.keys-container');
  const floatElements = document.querySelectorAll('.float-element');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = window.innerHeight;
    
    if (scrollY < heroHeight * 1.5) {
      // Parallax for keys
      if (keysContainer) {
        keysContainer.style.transform = `translateY(${scrollY * 0.15}px)`;
      }
      
      // Parallax for floating elements
      floatElements.forEach((el, i) => {
        const speed = 0.1 + (i * 0.05);
        el.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }
  });
  
  // Mouse move parallax for 3D keys
  const hero = document.querySelector('.hero');
  const key3d = document.querySelectorAll('.key-3d');
  
  if (hero && key3d.length) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      const rotateY = ((mouseX - centerX) / centerX) * 15;
      const rotateX = ((centerY - mouseY) / centerY) * 10;
      
      key3d.forEach(key => {
        const floatOffset = key.classList.contains('key-ai') ? -20 : 0;
        key.style.transform = `
          translateY(${floatOffset}px) 
          rotateX(${-10 + rotateX}deg) 
          rotateY(${-15 + rotateY}deg)
        `;
      });
    });
    
    hero.addEventListener('mouseleave', () => {
      key3d.forEach(key => {
        key.style.transform = '';
      });
    });
  }
  
  // Form submission handling
  const forms = document.querySelectorAll('.hero-form, .cta-form');
  
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      const button = form.querySelector('button');
      const originalContent = button.innerHTML;
      
      // Simulate submission
      button.innerHTML = '<span>Subscribing...</span>';
      button.disabled = true;
      
      setTimeout(() => {
        button.innerHTML = '<span>✓ Subscribed!</span>';
        button.style.background = '#22c55e';
        
        setTimeout(() => {
          button.innerHTML = originalContent;
          button.style.background = '';
          button.disabled = false;
          form.reset();
        }, 2000);
      }, 1000);
      
      // In production, you'd send to your email service here
      console.log('Subscribed:', email);
    });
  });
  
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 100;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // Nav background on scroll
  const nav = document.querySelector('.nav');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 100) {
      nav.style.background = 'rgba(10, 10, 11, 0.9)';
    } else {
      nav.style.background = 'linear-gradient(to bottom, var(--bg-primary), transparent)';
    }
    
    lastScroll = currentScroll;
  });
  
  // Keyboard interaction for accessibility
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // Close any modals, reset focus, etc.
      document.activeElement.blur();
    }
  });
});

// Subtle glow follow on CTA section
const cta = document.querySelector('.cta');
if (cta) {
  cta.addEventListener('mousemove', (e) => {
    const rect = cta.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    cta.style.setProperty('--mouse-x', `${x}px`);
    cta.style.setProperty('--mouse-y', `${y}px`);
  });
}
