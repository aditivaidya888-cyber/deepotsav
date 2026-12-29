
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width;
let height;
let particles = [];
let rockets = [];

const colors = [
    "#ffd700",
    "#ff5722",
    "#ff4081",
    "#00e5ff",
    "#ffffff",
    "#b388ff",
    "#ff9800"
];

const reducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

/* CREATE FIREWORK PARTICLES */

class Particle {
    constructor(x, y, color, velocityX, velocityY, size) {
        this.x = x;
        this.y = y;

        this.color = color;

        this.velocityX = velocityX;
        this.velocityY = velocityY;

        this.alpha = 1;
        this.size = size;

        this.gravity = 0.045;
        this.decay = 0.012 + Math.random() * 0.012;
    }

    update() {
        this.x += this.velocityX;
        this.y += this.velocityY;

        this.velocityY += this.gravity;

        this.velocityX *= 0.99;
        this.velocityY *= 0.99;

        this.alpha -= this.decay;
    }

    draw() {
        ctx.save();

        ctx.globalAlpha = Math.max(this.alpha, 0);
        ctx.fillStyle = this.color;

        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;

        ctx.beginPath();
        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fill();
        ctx.restore();
    }
}

/* CREATE A FIREWORK BURST */

function explode(x, y) {
    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const count = 65 + Math.floor(Math.random() * 45);

    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 5;

        const velocityX = Math.cos(angle) * speed;
        const velocityY = Math.sin(angle) * speed;

        particles.push(
            new Particle(
                x,
                y,
                color,
                velocityX,
                velocityY,
                1.5 + Math.random() * 2
            )
        );
    }
}

/* FIREWORK ROCKET */

class Rocket {
    constructor() {
        this.x = width * (0.15 + Math.random() * 0.7);
        this.y = height + 10;

        this.targetY = height * (0.15 + Math.random() * 0.4);

        this.velocityY = -(7 + Math.random() * 3);
        this.color = colors[
            Math.floor(Math.random() * colors.length)
        ];
    }

    update() {
        this.y += this.velocityY;

        particles.push(
            new Particle(
                this.x,
                this.y,
                this.color,
                (Math.random() - 0.5) * 0.8,
                Math.random() * 1.5,
                1.5
            )
        );

        if (this.y <= this.targetY) {
            explode(this.x, this.y);
            return false;
        }

        return true;
    }
}

/* ANAR-STYLE FOUNTAIN */

function createFountain(x) {
    for (let i = 0; i < 4; i++) {
        particles.push(
            new Particle(
                x + (Math.random() - 0.5) * 12,
                height - 12,
                "#ffcc55",
                (Math.random() - 0.5) * 2.5,
                -(3 + Math.random() * 5),
                1 + Math.random() * 2
            )
        );
    }
}

/* MAIN ANIMATION LOOP */

let lastLaunch = 0;

function animate(timestamp) {
    ctx.clearRect(0, 0, width, height);

    // Launch fireworks at random intervals
    if (
        !reducedMotion &&
        timestamp - lastLaunch > 950 + Math.random() * 1000
    ) {
        rockets.push(new Rocket());
        lastLaunch = timestamp;
    }

    // Anar fountains in the lower corners
    if (!reducedMotion && Math.random() > 0.45) {
        createFountain(18);
        createFountain(width - 18);
    }

    // Update rockets
    rockets = rockets.filter(rocket => rocket.update());

    // Update particles
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    particles = particles.filter(
        particle => particle.alpha > 0
    );

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);

/* CLICK ANYWHERE TO LAUNCH FIREWORKS */

window.addEventListener("pointerdown", event => {
    if (reducedMotion) return;

    explode(event.clientX, event.clientY);
});

/* SHARE GREETING */

async function shareGreeting() {
    const greeting =
        "शुभ दीपावली! 🪔\n" +
        "Wishing you peace, prosperity and happiness!\n" +
        "तमसो मा ज्योतिर्गमय।";

    try {
        if (navigator.share) {
            await navigator.share({
                title: "Deepotsav - Happy Diwali",
                text: greeting
            });
        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(greeting);
            alert("Diwali greeting copied! Share it with your loved ones.");
        } else {
            alert(greeting);
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            console.error("Sharing failed:", error);
        }
    }
}
