// Main JavaScript File
// Handles core functionality and coordination between components

class NewArkTechLanding {
  constructor() {
    this.isLoaded = false;
    this.components = {};
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setup());
    } else {
      this.setup();
    }
  }

  setup() {
    console.log('🚀 New Ark Technologies - Landing Page Initialized');
    
    // Initialize core components
    this.initializeComponents();
    
    // Setup event listeners
    this.setupEventListeners();
    
    // Start performance monitoring
    this.monitorPerformance();
    
    // Mark as loaded
    this.isLoaded = true;
    
    // Trigger custom loaded event
    this.dispatchEvent('landingPageLoaded');
  }

  initializeComponents() {
    try {
      // Navigation and scroll handling
      this.components.smoothScroll = new SmoothScrollHandler();
      
      // Analytics and metrics
      this.components.analytics = new AnalyticsHandler();
      
      // Form handling
      this.components.forms = new FormHandler();
      
      // Theme and preferences
      this.components.theme = new ThemeHandler();
      
      // Accessibility features
      this.components.accessibility = new AccessibilityHandler();
      
      console.log('✅ All components initialized successfully');
    } catch (error) {
      console.error('❌ Error initializing components:', error);
    }
  }

  setupEventListeners() {
    // Handle window resize
    window.addEventListener('resize', this.debounce(() => {
      this.handleResize();
    }, 250));

    // Handle visibility change
    document.addEventListener('visibilitychange', () => {
      this.handleVisibilityChange();
    });

    // Handle scroll events
    window.addEventListener('scroll', this.throttle(() => {
      this.handleScroll();
    }, 16)); // ~60fps
  }

  handleResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    console.log(`📱 Window resized: ${width}x${height}`);
    
    // Notify components of resize
    Object.values(this.components).forEach(component => {
      if (component.handleResize) {
        component.handleResize(width, height);
      }
    });

    // Update viewport units for mobile
    document.documentElement.style.setProperty('--vh', `${height * 0.01}px`);
  }

  handleVisibilityChange() {
    if (document.hidden) {
      console.log('🔇 Page hidden - pausing animations');
      this.pauseAnimations();
    } else {
      console.log('👁 Page visible - resuming animations');
      this.resumeAnimations();
    }
  }

  handleScroll() {
    const scrollTop = window.pageYOffset;
    const documentHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const scrollPercent = scrollTop / (documentHeight - windowHeight);
    
    // Update scroll-dependent components
    this.updateScrollProgress(scrollPercent);
  }

  pauseAnimations() {
    document.body.classList.add('animations-paused');
  }

  resumeAnimations() {
    document.body.classList.remove('animations-paused');
  }

  updateScrollProgress(percent) {
    // Update any scroll-dependent UI elements
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
      progressBar.style.transform = `scaleX(${percent})`;
    }
  }

  monitorPerformance() {
    // Monitor Core Web Vitals
    if ('PerformanceObserver' in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            console.log(`⚡ Performance metric: ${entry.name} = ${entry.value}`);
          });
        });
        
        observer.observe({ entryTypes: ['navigation', 'paint', 'largest-contentful-paint'] });
      } catch (error) {
        console.warn('Performance monitoring not available:', error);
      }
    }
  }

  dispatchEvent(eventName, data = {}) {
    const event = new CustomEvent(eventName, { detail: data });
    document.dispatchEvent(event);
  }

  // Utility functions
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// Smooth Scroll Handler
class SmoothScrollHandler {
  constructor() {
    this.init();
  }

  init() {
    // Handle all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          this.scrollToElement(targetElement);
        }
      });
    });
  }

  scrollToElement(element) {
    const rect = element.getBoundingClientRect();
    const offset = window.pageYOffset + rect.top - 80; // Account for header
    
    window.scrollTo({
      top: offset,
      behavior: 'smooth'
    });
  }
}

// Analytics Handler
class AnalyticsHandler {
  constructor() {
    this.events = [];
    this.init();
  }

  init() {
    // Track page view
    this.trackEvent('page_view', {
      page: window.location.pathname,
      timestamp: Date.now()
    });

    // Track CTA clicks
    document.querySelectorAll('.btn').forEach(button => {
      button.addEventListener('click', (e) => {
        const buttonText = button.textContent.trim();
        this.trackEvent('cta_click', {
          button_text: buttonText,
          button_href: button.href || null
        });
      });
    });

    // Track scroll depth
    this.setupScrollTracking();
  }

  trackEvent(eventName, data = {}) {
    const event = {
      name: eventName,
      data: data,
      timestamp: Date.now(),
      url: window.location.href
    };
    
    this.events.push(event);
    console.log('📊 Analytics event:', event);
    
    // Send to analytics service (placeholder)
    this.sendToAnalytics(event);
  }

  setupScrollTracking() {
    const milestones = [25, 50, 75, 100];
    const reached = new Set();
    
    window.addEventListener('scroll', () => {
      const scrollPercent = (window.pageYOffset / (document.body.scrollHeight - window.innerHeight)) * 100;
      
      milestones.forEach(milestone => {
        if (scrollPercent >= milestone && !reached.has(milestone)) {
          reached.add(milestone);
          this.trackEvent('scroll_depth', { depth: milestone });
        }
      });
    });
  }

  sendToAnalytics(event) {
    // Placeholder for analytics service integration
    // Could integrate with Google Analytics, Mixpanel, etc.
    if (typeof gtag !== 'undefined') {
      gtag('event', event.name, event.data);
    }
  }
}

// Form Handler
class FormHandler {
  constructor() {
    this.forms = document.querySelectorAll('form');
    this.init();
  }

  init() {
    this.forms.forEach(form => {
      form.addEventListener('submit', (e) => this.handleSubmit(e, form));
    });
  }

  handleSubmit(e, form) {
    e.preventDefault();
    
    if (this.validateForm(form)) {
      this.submitForm(form);
    }
  }

  validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        this.showFieldError(field, 'This field is required');
        isValid = false;
      } else {
        this.clearFieldError(field);
      }
    });
    
    return isValid;
  }

  showFieldError(field, message) {
    field.classList.add('error');
    
    let errorElement = field.parentNode.querySelector('.field-error');
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.className = 'field-error';
      field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
  }

  clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
      errorElement.remove();
    }
  }

  async submitForm(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    try {
      // Show loading state
      const submitButton = form.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      submitButton.textContent = 'Sending...';
      submitButton.disabled = true;
      
      // Simulate API call (replace with actual endpoint)
      await this.simulateFormSubmission(data);
      
      // Show success message
      this.showSuccessMessage('Thank you! Your message has been sent.');
      form.reset();
      
      // Reset button
      submitButton.textContent = originalText;
      submitButton.disabled = false;
      
    } catch (error) {
      console.error('Form submission error:', error);
      this.showErrorMessage('Something went wrong. Please try again.');
    }
  }

  async simulateFormSubmission(data) {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('📧 Form submitted:', data);
        resolve();
      }, 1000);
    });
  }

  showSuccessMessage(message) {
    this.showNotification(message, 'success');
  }

  showErrorMessage(message) {
    this.showNotification(message, 'error');
  }

  showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 16px 24px;
      border-radius: 8px;
      color: white;
      font-weight: 500;
      z-index: 10000;
      animation: slideInRight 0.3s ease-out;
      background: ${type === 'success' ? 'var(--gradient-primary)' : '#ff4444'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
}

// Theme Handler
class ThemeHandler {
  constructor() {
    this.currentTheme = 'dark'; // Default theme
    this.init();
  }

  init() {
    // Set initial theme
    this.applyTheme(this.currentTheme);
    
    // Listen for system theme changes
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
      mediaQuery.addListener((e) => {
        if (e.matches) {
          this.setTheme('light');
        } else {
          this.setTheme('dark');
        }
      });
    }
  }

  setTheme(theme) {
    this.currentTheme = theme;
    this.applyTheme(theme);
    localStorage.setItem('theme', theme);
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }
}

// Accessibility Handler
class AccessibilityHandler {
  constructor() {
    this.init();
  }

  init() {
    // Handle reduced motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('reduce-motion');
    }
    
    // Focus management
    this.setupFocusManagement();
    
    // Keyboard navigation
    this.setupKeyboardNavigation();
  }

  setupFocusManagement() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
      position: absolute;
      top: -40px;
      left: 6px;
      background: var(--color-accent-blue);
      color: white;
      padding: 8px;
      text-decoration: none;
      z-index: 10000;
      border-radius: 4px;
    `;
    
    skipLink.addEventListener('focus', () => {
      skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
      skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
  }

  setupKeyboardNavigation() {
    // Handle escape key for modals/overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        // Close any open modals or overlays
        this.closeModals();
      }
    });
  }

  closeModals() {
    // Placeholder for modal closing logic
    console.log('🔐 Closing modals with escape key');
  }
}

// Initialize the application
const newArkTechApp = new NewArkTechLanding();

// Export for external access
if (typeof window !== 'undefined') {
  window.NewArkTechApp = newArkTechApp;
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .animations-paused * {
    animation-play-state: paused !important;
  }
  
  .field-error {
    color: #ff4444;
    font-size: 0.875rem;
    margin-top: 4px;
  }
  
  input.error,
  textarea.error {
    border-color: #ff4444 !important;
  }
`;

document.head.appendChild(style);