// Particle System for Hero Background
class ParticleSystem {
  constructor(container) {
    this.container = container;
    this.particles = [];
    this.particleCount = 50;
    this.init();
  }

  init() {
    this.createParticles();
    this.animate();
    
    // Add window resize handler
    window.addEventListener('resize', () => {
      this.handleResize();
    });
  }

  createParticles() {
    for (let i = 0; i < this.particleCount; i++) {
      this.createParticle();
    }
  }

  createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random starting position
    const startX = Math.random() * window.innerWidth;
    const startY = window.innerHeight + 10;
    
    // Random properties
    const size = Math.random() * 3 + 1;
    const speed = Math.random() * 2 + 1;
    const opacity = Math.random() * 0.5 + 0.3;
    const hue = Math.random() * 60 + 180; // Blue to cyan range
    
    particle.style.cssText = `
      position: absolute;
      left: ${startX}px;
      top: ${startY}px;
      width: ${size}px;
      height: ${size}px;
      background: hsl(${hue}, 70%, 60%);
      border-radius: 50%;
      opacity: ${opacity};
      pointer-events: none;
    `;
    
    // Store particle data
    particle.particleData = {
      x: startX,
      y: startY,
      vx: (Math.random() - 0.5) * 0.5, // Horizontal drift
      vy: -speed, // Upward movement
      life: 1,
      decay: Math.random() * 0.005 + 0.002
    };
    
    this.container.appendChild(particle);
    this.particles.push(particle);
  }

  updateParticle(particle) {
    const data = particle.particleData;
    
    // Update position
    data.x += data.vx;
    data.y += data.vy;
    data.life -= data.decay;
    
    // Apply position
    particle.style.left = data.x + 'px';
    particle.style.top = data.y + 'px';
    particle.style.opacity = data.life;
    
    // Remove if off-screen or faded
    if (data.life <= 0 || data.y < -10) {
      particle.remove();
      const index = this.particles.indexOf(particle);
      this.particles.splice(index, 1);
      
      // Create new particle to maintain count
      this.createParticle();
    }
  }

  animate() {
    this.particles.forEach(particle => {
      this.updateParticle(particle);
    });
    
    requestAnimationFrame(() => this.animate());
  }

  handleResize() {
    // Adjust particle positions on resize
    this.particles.forEach(particle => {
      const data = particle.particleData;
      if (data.x > window.innerWidth) {
        data.x = window.innerWidth;
      }
    });
  }
}

// Floating Elements Animation
class FloatingElements {
  constructor() {
    this.elements = [];
    this.init();
  }

  init() {
    this.createFloatingElements();
    this.animate();
  }

  createFloatingElements() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;
    
    // Create floating geometric shapes
    for (let i = 0; i < 8; i++) {
      const element = document.createElement('div');
      element.className = 'floating-element';
      
      const size = Math.random() * 40 + 20;
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      const rotation = Math.random() * 360;
      
      element.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        background: linear-gradient(45deg, rgba(0, 212, 255, 0.1), rgba(57, 255, 20, 0.1));
        border: 1px solid rgba(0, 212, 255, 0.3);
        border-radius: ${Math.random() > 0.5 ? '50%' : '10%'};
        transform: rotate(${rotation}deg);
        pointer-events: none;
        z-index: -1;
      `;
      
      element.animationData = {
        baseX: x,
        baseY: y,
        amplitude: Math.random() * 50 + 20,
        frequency: Math.random() * 0.02 + 0.01,
        phase: Math.random() * Math.PI * 2
      };
      
      heroSection.appendChild(element);
      this.elements.push(element);
    }
  }

  animate() {
    const time = Date.now() * 0.001;
    
    this.elements.forEach(element => {
      const data = element.animationData;
      const offsetX = Math.sin(time * data.frequency + data.phase) * data.amplitude;
      const offsetY = Math.cos(time * data.frequency * 0.7 + data.phase) * data.amplitude * 0.5;
      
      element.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${time * 10}deg)`;
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// Cursor Trail Effect
class CursorTrail {
  constructor() {
    this.trail = [];
    this.trailLength = 20;
    this.mouseX = 0;
    this.mouseY = 0;
    this.init();
  }

  init() {
    // Create trail elements
    for (let i = 0; i < this.trailLength; i++) {
      const dot = document.createElement('div');
      dot.className = 'cursor-trail-dot';
      dot.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: rgba(0, 212, 255, ${1 - i / this.trailLength});
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.1s ease-out;
      `;
      
      document.body.appendChild(dot);
      this.trail.push({
        element: dot,
        x: 0,
        y: 0
      });
    }

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });

    this.animate();
  }

  animate() {
    // Update trail positions
    for (let i = this.trail.length - 1; i > 0; i--) {
      this.trail[i].x = this.trail[i - 1].x;
      this.trail[i].y = this.trail[i - 1].y;
    }
    
    this.trail[0].x = this.mouseX;
    this.trail[0].y = this.mouseY;
    
    // Apply positions
    this.trail.forEach(dot => {
      dot.element.style.left = dot.x + 'px';
      dot.element.style.top = dot.y + 'px';
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// Initialize particle systems
document.addEventListener('DOMContentLoaded', () => {
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    new ParticleSystem(particlesContainer);
  }
  
  new FloatingElements();
  
  // Initialize cursor trail only on desktop
  if (window.innerWidth > 768) {
    new CursorTrail();
  }
});

// Export for external use
if (typeof window !== 'undefined') {
  window.ParticleSystem = ParticleSystem;
  window.FloatingElements = FloatingElements;
  window.CursorTrail = CursorTrail;
}