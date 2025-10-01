// Scroll-triggered Animations
class ScrollAnimations {
  constructor() {
    this.elements = document.querySelectorAll('.fade-in');
    this.observer = null;
    this.init();
  }

  init() {
    // Create intersection observer
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animateElement(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    // Observe all fade-in elements
    this.elements.forEach(element => {
      this.observer.observe(element);
    });

    // Animate hero elements immediately
    this.animateHeroElements();
  }

  animateElement(element) {
    const delay = element.getAttribute('data-delay') || 0;
    
    setTimeout(() => {
      element.classList.add('visible');
      element.classList.add('animate-fade-in-up');
    }, parseInt(delay));

    // Stop observing once animated
    this.observer.unobserve(element);
  }

  animateHeroElements() {
    const heroElements = document.querySelectorAll('.hero-section .fade-in');
    heroElements.forEach((element, index) => {
      setTimeout(() => {
        element.classList.add('visible');
        element.classList.add('animate-fade-in-up');
      }, index * 200);
    });
  }
}

// Smooth Scrolling for Navigation
class SmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    // Handle CTA button clicks
    const ctaButtons = document.querySelectorAll('a[href^="#"]');
    ctaButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = button.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }
}

// Card Hover Effects
class CardEffects {
  constructor() {
    this.cards = document.querySelectorAll('.card');
    this.init();
  }

  init() {
    this.cards.forEach(card => {
      card.addEventListener('mouseenter', this.handleMouseEnter.bind(this));
      card.addEventListener('mouseleave', this.handleMouseLeave.bind(this));
      card.addEventListener('mousemove', this.handleMouseMove.bind(this));
    });
  }

  handleMouseEnter(e) {
    const card = e.currentTarget;
    card.style.transform = 'translateY(-8px) scale(1.02)';
  }

  handleMouseLeave(e) {
    const card = e.currentTarget;
    card.style.transform = 'translateY(0) scale(1)';
    card.style.background = '';
  }

  handleMouseMove(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `translateY(-8px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }
}

// Typewriter Effect for Hero Text
class TypewriterEffect {
  constructor(element, text, speed = 100) {
    this.element = element;
    this.text = text;
    this.speed = speed;
    this.currentIndex = 0;
    this.init();
  }

  init() {
    this.element.textContent = '';
    this.element.classList.add('typewriter');
    this.type();
  }

  type() {
    if (this.currentIndex < this.text.length) {
      this.element.textContent += this.text.charAt(this.currentIndex);
      this.currentIndex++;
      setTimeout(() => this.type(), this.speed);
    } else {
      // Remove cursor after typing is complete
      setTimeout(() => {
        this.element.classList.remove('typewriter');
      }, 1000);
    }
  }
}

// Real-time Analytics Counter
class AnalyticsCounter {
  constructor() {
    this.metricElement = document.querySelector('.metric-value');
    this.startValue = 1.0;
    this.targetValue = 1.2;
    this.currentValue = this.startValue;
    this.init();
  }

  init() {
    if (this.metricElement) {
      this.animateCounter();
      // Update counter periodically
      setInterval(() => {
        this.updateMetric();
      }, 5000);
    }
  }

  animateCounter() {
    const duration = 2000; // 2 seconds
    const increment = (this.targetValue - this.startValue) / (duration / 16);
    
    const animate = () => {
      this.currentValue += increment;
      if (this.currentValue >= this.targetValue) {
        this.currentValue = this.targetValue;
        this.metricElement.textContent = `${this.currentValue.toFixed(1)} PB`;
        return;
      }
      
      this.metricElement.textContent = `${this.currentValue.toFixed(1)} PB`;
      requestAnimationFrame(animate);
    };
    
    animate();
  }

  updateMetric() {
    // Simulate real-time data changes
    const variation = (Math.random() - 0.5) * 0.2; // ±0.1 PB variation
    this.targetValue = Math.max(1.0, Math.min(2.0, this.targetValue + variation));
    
    const duration = 1000;
    const startValue = this.currentValue;
    const difference = this.targetValue - startValue;
    let startTime = null;
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;
      
      if (progress < 1) {
        this.currentValue = startValue + (difference * this.easeOutCubic(progress));
        this.metricElement.textContent = `${this.currentValue.toFixed(1)} PB`;
        requestAnimationFrame(animate);
      } else {
        this.currentValue = this.targetValue;
        this.metricElement.textContent = `${this.currentValue.toFixed(1)} PB`;
      }
    };
    
    requestAnimationFrame(animate);
  }

  easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }
}

// Form Validation and Submission
class ContactForm {
  constructor() {
    this.form = document.querySelector('.contact-form');
    this.init();
  }

  init() {
    if (this.form) {
      this.form.addEventListener('submit', this.handleSubmit.bind(this));
      
      // Add real-time validation
      const inputs = this.form.querySelectorAll('input, textarea');
      inputs.forEach(input => {
        input.addEventListener('blur', this.validateField.bind(this));
        input.addEventListener('input', this.clearError.bind(this));
      });
    }
  }

  handleSubmit(e) {
    e.preventDefault();
    
    if (this.validateForm()) {
      this.showSuccess();
      this.form.reset();
    }
  }

  validateForm() {
    const name = this.form.querySelector('#name').value.trim();
    const email = this.form.querySelector('#email').value.trim();
    
    let isValid = true;
    
    if (!name) {
      this.showError('#name', 'Name is required');
      isValid = false;
    }
    
    if (!email) {
      this.showError('#email', 'Email is required');
      isValid = false;
    } else if (!this.isValidEmail(email)) {
      this.showError('#email', 'Please enter a valid email');
      isValid = false;
    }
    
    return isValid;
  }

  validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    if (field.hasAttribute('required') && !value) {
      this.showError(`#${field.id}`, `${field.name} is required`);
    } else if (field.type === 'email' && value && !this.isValidEmail(value)) {
      this.showError(`#${field.id}`, 'Please enter a valid email');
    } else {
      this.clearError(e);
    }
  }

  showError(selector, message) {
    const field = this.form.querySelector(selector);
    const formGroup = field.parentElement;
    
    // Remove existing error
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
      existingError.remove();
    }
    
    // Add error message
    const errorElement = document.createElement('span');
    errorElement.className = 'error-message text-small';
    errorElement.style.color = '#ff4444';
    errorElement.style.marginTop = '4px';
    errorElement.textContent = message;
    
    formGroup.appendChild(errorElement);
    field.style.borderColor = '#ff4444';
  }

  clearError(e) {
    const field = e.target;
    const formGroup = field.parentElement;
    const errorMessage = formGroup.querySelector('.error-message');
    
    if (errorMessage) {
      errorMessage.remove();
    }
    
    field.style.borderColor = '';
  }

  showSuccess() {
    // Create success message
    const successElement = document.createElement('div');
    successElement.className = 'success-message';
    successElement.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: var(--gradient-primary);
      color: white;
      padding: 16px 24px;
      border-radius: 8px;
      box-shadow: var(--shadow-lg);
      z-index: 1000;
      animation: slideInRight 0.3s ease-out;
    `;
    successElement.textContent = 'Message sent successfully!';
    
    document.body.appendChild(successElement);
    
    // Remove after 3 seconds
    setTimeout(() => {
      successElement.style.animation = 'slideOutRight 0.3s ease-out';
      setTimeout(() => {
        successElement.remove();
      }, 300);
    }, 3000);
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

// Performance Monitor
class PerformanceMonitor {
  constructor() {
    this.init();
  }

  init() {
    // Monitor Core Web Vitals
    if ('web-vital' in window) {
      this.measureWebVitals();
    }
    
    // Monitor loading performance
    window.addEventListener('load', () => {
      this.measureLoadTime();
    });
  }

  measureLoadTime() {
    const loadTime = performance.now();
    console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
    
    // Send to analytics if needed
    if (typeof gtag !== 'undefined') {
      gtag('event', 'page_load_time', {
        event_category: 'Performance',
        event_label: 'Load Time',
        value: Math.round(loadTime)
      });
    }
  }

  measureWebVitals() {
    // Implementation would depend on web-vitals library
    // This is a placeholder for actual web vitals measurement
  }
}

// Initialize all animations and interactions
document.addEventListener('DOMContentLoaded', () => {
  // Initialize core components
  new ScrollAnimations();
  new SmoothScroll();
  new CardEffects();
  new AnalyticsCounter();
  new ContactForm();
  new PerformanceMonitor();
  
  // Initialize typewriter effect for hero
  const heroTitle = document.querySelector('.hero-section h1');
  if (heroTitle && heroTitle.textContent) {
    const originalText = heroTitle.textContent;
    new TypewriterEffect(heroTitle, originalText, 80);
  }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ScrollAnimations,
    SmoothScroll,
    CardEffects,
    TypewriterEffect,
    AnalyticsCounter,
    ContactForm,
    PerformanceMonitor
  };
}