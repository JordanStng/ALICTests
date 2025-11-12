// A Light in Chorus Inspired Particle System
// Particle Flower - Neon Pointillism Aesthetic

const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Recalculate flower center on resize
    flowerCenter.x = canvas.width / 2;
    flowerCenter.y = canvas.height / 2;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Flower center position
const flowerCenter = {
    x: canvas.width / 2,
    y: canvas.height / 2
};

// Neon color palette inspired by A Light in Chorus
const colors = {
    white: { r: 255, g: 255, b: 255 },
    cyan: { r: 100, g: 200, b: 255 },
    green: { r: 100, g: 255, b: 200 },
    pink: { r: 255, g: 100, b: 200 },
    purple: { r: 200, g: 100, b: 255 },
    gold: { r: 255, g: 200, b: 100 },
};

// Particle class for flower
class FlowerParticle {
    constructor(targetX, targetY, color, type, size = null) {
        this.targetX = targetX;
        this.targetY = targetY;
        this.x = targetX + (Math.random() - 0.5) * 20;
        this.y = targetY + (Math.random() - 0.5) * 20;
        this.color = color;
        this.type = type; // 'petal', 'center', 'stem', 'leaf'
        this.size = size || (Math.random() * 1.5 + 1);

        // Pulsing effect
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulsePhase = Math.random() * Math.PI * 2;
        this.baseOpacity = Math.random() * 0.4 + 0.6;
        this.opacity = this.baseOpacity;

        // Orbit effect
        this.orbitRadius = Math.random() * 3 + 1;
        this.orbitSpeed = (Math.random() - 0.5) * 0.02;
        this.orbitAngle = Math.random() * Math.PI * 2;
    }

    update() {
        // Gentle orbit around target position
        this.orbitAngle += this.orbitSpeed;
        const offsetX = Math.cos(this.orbitAngle) * this.orbitRadius;
        const offsetY = Math.sin(this.orbitAngle) * this.orbitRadius;

        this.x = this.targetX + offsetX;
        this.y = this.targetY + offsetY;

        // Pulsing opacity
        this.pulsePhase += this.pulseSpeed;
        this.opacity = this.baseOpacity + Math.sin(this.pulsePhase) * 0.3;

        // Stem particles sway gently
        if (this.type === 'stem') {
            this.x += Math.sin(Date.now() * 0.001 + this.targetY * 0.01) * 0.5;
        }
    }

    draw() {
        ctx.save();

        // Create glow effect
        const glowSize = this.type === 'center' ? this.size * 4 : this.size * 3;
        const gradient = ctx.createRadialGradient(
            this.x, this.y, 0,
            this.x, this.y, glowSize
        );

        gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`);
        gradient.addColorStop(0.5, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity * 0.5})`);
        gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, glowSize, 0, Math.PI * 2);
        ctx.fill();

        // Core particle
        ctx.fillStyle = `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}

// Create flower structure
const particles = [];

function createFlower() {
    particles.length = 0; // Clear existing particles

    const centerX = flowerCenter.x;
    const centerY = flowerCenter.y;

    // Flower parameters
    const petalCount = 8;
    const petalLength = 120;
    const petalWidth = 60;
    const particlesPerPetal = 50;

    // Create petals
    for (let p = 0; p < petalCount; p++) {
        const angle = (p / petalCount) * Math.PI * 2;
        const petalColor = p % 2 === 0 ? colors.pink : colors.purple;

        for (let i = 0; i < particlesPerPetal; i++) {
            // Create elongated petal shape
            const t = i / particlesPerPetal;
            const distance = t * petalLength;
            const width = Math.sin(t * Math.PI) * petalWidth;

            const offsetAngle = (Math.random() - 0.5) * 0.5;
            const offsetDistance = (Math.random() - 0.5) * width;

            const x = centerX + Math.cos(angle + offsetAngle) * (distance + offsetDistance);
            const y = centerY + Math.sin(angle + offsetAngle) * (distance + offsetDistance);

            const size = (1 - t) * 2 + 0.5;
            particles.push(new FlowerParticle(x, y, petalColor, 'petal', size));
        }
    }

    // Create flower center
    const centerParticles = 80;
    const centerRadius = 30;
    for (let i = 0; i < centerParticles; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * centerRadius;
        const x = centerX + Math.cos(angle) * distance;
        const y = centerY + Math.sin(angle) * distance;

        const centerColor = i % 3 === 0 ? colors.gold : colors.white;
        particles.push(new FlowerParticle(x, y, centerColor, 'center', Math.random() * 2 + 1));
    }

    // Create stem
    const stemHeight = 200;
    const stemParticles = 100;
    for (let i = 0; i < stemParticles; i++) {
        const t = i / stemParticles;
        const x = centerX + (Math.random() - 0.5) * 8;
        const y = centerY + t * stemHeight;

        particles.push(new FlowerParticle(x, y, colors.green, 'stem', Math.random() * 1.5 + 0.5));
    }

    // Create leaves
    const leafPositions = [0.3, 0.6];
    leafPositions.forEach(leafPos => {
        const leafY = centerY + stemHeight * leafPos;
        const leafLength = 40;
        const leafParticles = 30;

        // Left leaf
        for (let i = 0; i < leafParticles; i++) {
            const t = i / leafParticles;
            const curve = Math.sin(t * Math.PI) * 15;
            const x = centerX - t * leafLength + (Math.random() - 0.5) * 5;
            const y = leafY + curve + (Math.random() - 0.5) * 5;

            particles.push(new FlowerParticle(x, y, colors.cyan, 'leaf', Math.random() * 1.2 + 0.5));
        }

        // Right leaf
        for (let i = 0; i < leafParticles; i++) {
            const t = i / leafParticles;
            const curve = Math.sin(t * Math.PI) * 15;
            const x = centerX + t * leafLength + (Math.random() - 0.5) * 5;
            const y = leafY - curve + (Math.random() - 0.5) * 5;

            particles.push(new FlowerParticle(x, y, colors.cyan, 'leaf', Math.random() * 1.2 + 0.5));
        }
    });
}

// Create initial flower
createFlower();

// Mouse interaction
let mouse = {
    x: null,
    y: null,
    radius: 100
};

canvas.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
});

// Connect nearby particles within same petal/structure
function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        // Only connect particles of same type occasionally
        if (Math.random() > 0.1) continue;

        for (let j = i + 1; j < Math.min(i + 10, particles.length); j++) {
            if (particles[i].type !== particles[j].type) continue;

            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 25) {
                const opacity = (1 - distance / 25) * 0.2;
                const color = particles[i].color;
                ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

// Mouse interaction - particles react to mouse
function handleMouseInteraction() {
    if (mouse.x && mouse.y) {
        particles.forEach(particle => {
            const dx = mouse.x - particle.x;
            const dy = mouse.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {
                const force = (mouse.radius - distance) / mouse.radius;
                const angle = Math.atan2(dy, dx);

                // Push particles away from mouse (but they snap back)
                const pushX = Math.cos(angle) * force * 15;
                const pushY = Math.sin(angle) * force * 15;

                particle.x -= pushX;
                particle.y -= pushY;

                // Increase glow near mouse
                particle.opacity = Math.min(1, particle.baseOpacity + force * 0.4);
                particle.size *= 1 + force * 0.3;
            }
        });
    }
}

// Animation loop
function animate() {
    // Clear canvas
    ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    // Connect nearby particles for detailed structure
    connectParticles();

    // Handle mouse interaction
    handleMouseInteraction();

    requestAnimationFrame(animate);
}

// Start animation
animate();

// Click to create sparkle effect around flower
canvas.addEventListener('click', (e) => {
    const tempParticles = [];

    for (let i = 0; i < 30; i++) {
        const angle = (i / 30) * Math.PI * 2;
        const distance = 20 + Math.random() * 30;
        const x = e.x + Math.cos(angle) * distance;
        const y = e.y + Math.sin(angle) * distance;

        const sparkle = new FlowerParticle(
            x, y,
            Object.values(colors)[Math.floor(Math.random() * Object.values(colors).length)],
            'sparkle',
            Math.random() * 2 + 1
        );

        sparkle.orbitSpeed *= 3;
        particles.push(sparkle);
        tempParticles.push(sparkle);
    }

    // Remove sparkles after animation
    setTimeout(() => {
        tempParticles.forEach(sparkle => {
            const index = particles.indexOf(sparkle);
            if (index > -1) particles.splice(index, 1);
        });
    }, 1500);
});

// Recreate flower on window resize
window.addEventListener('resize', () => {
    createFlower();
});
