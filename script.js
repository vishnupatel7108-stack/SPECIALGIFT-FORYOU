document.addEventListener("DOMContentLoaded", () => {
    // ==========================================================================
    // DOM ELEMENTS & NAVIGATION CONTROLLER
    // ==========================================================================
    const screens = {
        loader: document.getElementById("loader-screen"),
        welcome: document.getElementById("welcome-screen"),
        letter: document.getElementById("letter-screen"),
        gallery: document.getElementById("gallery-screen"),
        reasons: document.getElementById("reasons-screen"),
        proposal: document.getElementById("proposal-screen"),
        success: document.getElementById("success-screen")
    };

    function switchScreen(from, to) {
        from.classList.remove("active");
        from.classList.add("hidden");
        
        setTimeout(() => {
            to.classList.remove("hidden");
            to.classList.add("active");
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 150);
    }

    // ==========================================================================
    // BACKGROUND FLOATING HEARTS RAIN SYSTEM
    // ==========================================================================
    const heartsContainer = document.getElementById("hearts-container");
    const heartSymbols = ["❤️", "💖", "💝", "💕"];
    
    function createHeartParticle() {
        const heart = document.createElement("div");
        heart.classList.add("floating-heart-particle");
        heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 3 + 4) + "s";
        heart.style.fontSize = (Math.random() * 16 + 12) + "px";
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }
    setInterval(createHeartParticle, 400);

    // ==========================================================================
    // FLOW 1: AUTO LOADER TIMEOUT
    // ==========================================================================
    setTimeout(() => {
        switchScreen(screens.loader, screens.welcome);
    }, 3000);

    // ==========================================================================
    // FLOW 2: WELCOME TO LETTER
    // ==========================================================================
    document.getElementById("open-heart-btn").addEventListener("click", () => {
        switchScreen(screens.welcome, screens.letter);
        startTypewriter();
    });

    // ==========================================================================
    // FLOW 3: TYPEWRITER NARRATIVE SYSTEM (CUSTOMIZED FOR MANSHI)
    // ==========================================================================
    const messages = [
        "Hi Manshi ❤️",
        "I made something special only for you.",
        "Every heartbeat reminds me of you.",
        "Every smile of yours makes my day brighter.",
        "You are the most beautiful chapter of my life.",
        "I don't know what destiny has planned.",
        "But my heart has already chosen you.",
        "No matter where life takes us, you'll always have a special place in my heart.",
        "I'll always respect you, support you and care for you.",
        "Thank you for existing.",
        "I have only one question for you..."
    ];

    let currentMsgIndex = 0;
    const typewriterText = document.getElementById("typewriter-text");
    const letterNextBtn = document.getElementById("letter-next-btn");

    function startTypewriter() {
        typewriterText.innerText = "";
        letterNextBtn.classList.add("hidden");
        let charIndex = 0;
        let currentStr = messages[currentMsgIndex];

        function type() {
            if (charIndex < currentStr.length) {
                typewriterText.append(currentStr.charAt(charIndex));
                charIndex++;
                setTimeout(type, 50);
            } else {
                letterNextBtn.classList.remove("hidden");
            }
        }
        type();
    }

    letterNextBtn.addEventListener("click", () => {
        if (currentMsgIndex < messages.length - 1) {
            currentMsgIndex++;
            startTypewriter();
        } else {
            switchScreen(screens.letter, screens.gallery);
        }
    });

    // ==========================================================================
    // FLOW 4 & 5: SEQUENTIAL INTERMEDIATE PAGES
    // ==========================================================================
    document.getElementById("gallery-next-btn").addEventListener("click", () => {
        switchScreen(screens.gallery, screens.reasons);
    });

    document.getElementById("reasons-next-btn").addEventListener("click", () => {
        switchScreen(screens.reasons, screens.proposal);
    });

    // ==========================================================================
    // FLOW 6: NO BUTTON ESCAPISM & YES SCALING INTELLIGENCE
    // ==========================================================================
    const yesBtn = document.getElementById("yes-btn");
    const noBtn = document.getElementById("no-btn");
    let scaleMultiplier = 1;

    function escapeNoButton() {
        const padding = 60;
        const maxX = window.innerWidth - noBtn.offsetWidth - padding;
        const maxY = window.innerHeight - noBtn.offsetHeight - padding;
        
        const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
        const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

        noBtn.style.position = "fixed";
        noBtn.style.left = randomX + "px";
        noBtn.style.top = randomY + "px";

        scaleMultiplier += 0.3;
        yesBtn.style.transform = `scale(${scaleMultiplier})`;
    }

    noBtn.addEventListener("mouseenter", escapeNoButton);
    noBtn.addEventListener("click", (e) => {
        e.preventDefault();
        escapeNoButton();
    });

    yesBtn.addEventListener("click", () => {
        switchScreen(screens.proposal, screens.success);
        initCelebration();
    });

    // ==========================================================================
    // FLOW 7: HIGH PERFORMANCE CANVAS CELEBRATION (CONFETTI & HEART EXPLOSION)
    // ==========================================================================
    const canvas = document.getElementById("celebration-canvas");
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);

    class CelebParticle {
        constructor() {
            this.x = canvas.width / 2;
            this.y = canvas.height / 2;
            this.type = Math.random() > 0.45 ? 'confetti' : 'heart';
            this.size = Math.random() * 11 + 5;
            this.color = `hsl(${Math.random() * 40 + 340}, 100%, ${Math.random() * 25 + 60}%)`;
            this.speedX = (Math.random() - 0.5) * 14;
            this.speedY = (Math.random() - 0.75) * 14 - 4;
            this.gravity = 0.16;
            this.opacity = 1;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 6;
        }

        update() {
            this.speedY += this.gravity;
            this.x += this.speedX;
            this.y += this.speedY;
            this.opacity -= 0.007;
            this.rotation += this.rotationSpeed;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = this.opacity;
            ctx.fillStyle = this.color;

            if (this.type === 'confetti') {
                ctx.fillRect(-this.size/2, -this.size/2, this.size, this.size);
            } else {
                ctx.beginPath();
                ctx.moveTo(0, -this.size/4);
                ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, -this.size/4, -this.size, this.size/4);
                ctx.bezierCurveTo(-this.size, this.size/2, -this.size/2, this.size*0.75, 0, this.size);
                ctx.bezierCurveTo(this.size/2, this.size*0.75, this.size, this.size/2, this.size, this.size/4);
                ctx.bezierCurveTo(this.size, -this.size/4, this.size/2, -this.size/2, 0, -this.size/4);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        }
    }

    function initCelebration() {
        resizeCanvas();
        particles = [];
        
        const loop = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            if (particles.length < 180) {
                for (let i = 0; i < 6; i++) particles.push(new CelebParticle());
            }

            particles.forEach((p, idx) => {
                p.update();
                p.draw();
                if (p.opacity <= 0) particles.splice(idx, 1);
            });

            animationFrameId = requestAnimationFrame(loop);
        };
        loop();
    }

    // ==========================================================================
    // RESTART MANAGEMENT SYSTEM
    // ==========================================================================
    document.getElementById("restart-btn").addEventListener("click", () => {
        cancelAnimationFrame(animationFrameId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        currentMsgIndex = 0;
        scaleMultiplier = 1;
        yesBtn.style.transform = "scale(1)";
        noBtn.style.position = "static";

        switchScreen(screens.success, screens.welcome);
    });
});