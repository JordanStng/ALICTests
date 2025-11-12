// A Light in Chorus Inspired Particle System
// Neon Pointillism Aesthetic

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Neon color palette inspired by A Light in Chorus
const colors = [
    { r: 255, g: 255, b: 255 }, // White
    { r: 100, g: 200, b: 255 }, // Cyan/Blue
    { r: 100, g: 255, b: 200 }, // Green
    { r: 255, g: 100, b: 200 }, // Pink
    { r: 200, g: 100, b: 255 }, // Purple
    { r: 255, g: 200, b: 100 }, // Orange/Gold
];

// Particle class
class Particle {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
        this.opacity = Math.random();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -10;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedY = Math.random() * 0.5 + 0.1;
        this.speedX = (Math.random() - 0.5) * 0.3;

        // Assign a neon color
        this.color = colors[Math.floor(Math.random() * colors.length)];

        // Pulsing effect
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulsePhase = Math.random() * Math.PI * 2;

        // Opacity
        this.baseOpacity = Math.random() * 0.6 + 0.4;
        this.opacity = this.baseOpacity;

        // Wave effect
        this.waveAmplitude = Math.random() * 20 + 10;
        this.waveFrequency = Math.random() * 0.02 + 0.01;
        this.waveOffset = Math.random() * 1000;
    }

    update() {
        // Floating movement
        this.y += this.speedY;
        this.x += this.speedX;

        // Wave motion (like underwater or SONAR)
        this.x += Math.sin(this.y * this.waveFrequency + this.waveOffset) * 0.3;

        // Pulsing opacity
        this.pulsePhase += this.pulseSpeed;
        this.opacity = this.baseOpacity + Math.sin(this.pulsePhase) * 0.3;

        // Reset if particle goes off screen
        if (this.y > canvas.height + 10) {
            this.reset();
        }
        if (this.x < -10 || this.x > canvas.width + 10) {
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();

        // Create glow effect
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, this.size * 3
        );

        gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`);
        gradient.addColorStop(0.5, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity * 0.5})`);
        gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core particle
        ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

// Create particles
const particleCount = 300;
const particles = [];
for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

// Mouse interaction
let mouse = {
    x: null,
    y: null,
    radius: 150
};

canvas.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
});

// Connect nearby particles with lines (constellation effect)
function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                const opacity = (1 - distance / 100) * 0.15;
                ctx.strokeStyle = `rgba(100, 200, 255, ${opacity})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

// Mouse interaction effect
function handleMouseInteraction() {
    if (mouse.x && mouse.y) {
        particles.forEach(particle => {
            const dx = mouse.x - particle.x;
            const dy = mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {
                const force = (mouse.radius - distance) / mouse.radius;
                const angle = Math.atan2(dy, dx);

                // Repel particles from mouse
                particle.x -= Math.cos(angle) * force * 2;
                particle.y -= Math.sin(angle) * force * 2;

                // Increase glow near mouse
                particle.opacity = Math.min(1, particle.baseOpacity + force * 0.5);
            }
        });
    }
}

// Animation loop
function animate() {
    // Fade effect instead of clearing (creates trailing effect)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    // Connect particles for constellation effect
    connectParticles();

    // Handle mouse interaction
    handleMouseInteraction();

    requestAnimationFrame(animate);
}

// Start animation
animate();

// Add some sparkle particles on click
canvas.addEventListener('click', (e) => {
    for (let i = 0; i < 20; i++) {
        const particle = new Particle();
        particle.x = e.x + (Math.random() - 0.5) * 50;
        particle.y = e.y + (Math.random() - 0.5) * 50;
        particle.speedY = (Math.random() - 0.5) * 2;
        particle.speedX = (Math.random() - 0.5) * 2;
        particle.size = Math.random() * 3 + 1;
        particles.push(particle);

        // Remove after some time
        setTimeout(() => {
            const index = particles.indexOf(particle);
            if (index > -1) particles.splice(index, 1);
        }, 2000);
    }
});
