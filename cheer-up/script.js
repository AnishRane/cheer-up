// ============================================
// Flirty & Fun Quotes
// ============================================
const quotes = [
    "Working hard? We should fix that with coffee ☕",
    "Your dedication is lowkey impressive 🌟",
    "Is it weird that I'm thinking about you? Asking for a friend 😏",
    "Plot twist: You're the main character 🎬",
    "Somewhere, a penguin is jealous of how cool you are 🐧",
    "Breaking news: You're kind of amazing",
    "I'd send you a coffee through the screen if I could ☕",
    "Fun fact: This page was made just for you 😉",
    "You've got that 'handling chaos gracefully' energy",
    "Note to self: They're pretty awesome ✨",
    "Your boss better appreciate you after this!"
];

// ============================================
// Flirty Reasons (for the interactive section)
// ============================================
const flirtyReasons = [
    "✨ Your vibe is immaculate",
    "💬 I actually enjoy our conversations",
    "😏 I may have checked your profile more than once",
    "☕ I needed an excuse to ask you out",
    "🤔 I keep wondering what your actual name is",
    "📱 Bumble notifications from you > everything else",
    "🎯 You seem like someone worth knowing",
    "💭 I thought about this way more than I should admit",
    "🌟 You're interesting and I'm curious",
    "😊 Your energy is contagious (in a good way)",
    "🔥 Not gonna lie, your profile stood out",
    "💫 ...and honestly, I just want to talk to you more"
];

// ============================================
// Initialize Everything
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initFloatingElements();
    initSnowfall();
    initQuoteRotation();
    initLoveButton();
    initFloatingHearts();
    initFlirtyReasons();
});

// ============================================
// Floating Background Elements
// ============================================
function initFloatingElements() {
    const container = document.getElementById('floatingElements');
    const elements = ['✨', '🌟', '💫', '⭐', '🎄', '🎁', '❄️', '☕'];
    
    for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        element.className = 'floating-element';
        element.textContent = elements[Math.floor(Math.random() * elements.length)];
        element.style.left = `${Math.random() * 100}%`;
        element.style.top = `${Math.random() * 100}%`;
        element.style.animationDelay = `${Math.random() * 20}s`;
        element.style.animationDuration = `${15 + Math.random() * 15}s`;
        container.appendChild(element);
    }
}

// ============================================
// Snowfall Effect
// ============================================
function initSnowfall() {
    const container = document.getElementById('snowContainer');
    const snowflakes = ['❄', '❅', '❆', '✧', '✦'];
    
    function createSnowflake() {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        snowflake.style.left = `${Math.random() * 100}%`;
        snowflake.style.fontSize = `${8 + Math.random() * 16}px`;
        snowflake.style.opacity = 0.3 + Math.random() * 0.7;
        snowflake.style.animationDuration = `${5 + Math.random() * 10}s`;
        container.appendChild(snowflake);
        
        // Remove snowflake after animation
        setTimeout(() => {
            snowflake.remove();
        }, 15000);
    }
    
    // Create snowflakes periodically
    setInterval(createSnowflake, 200);
    
    // Create initial batch
    for (let i = 0; i < 30; i++) {
        setTimeout(createSnowflake, i * 100);
    }
}

// ============================================
// Quote Rotation
// ============================================
function initQuoteRotation() {
    const quoteElement = document.getElementById('quote');
    let currentIndex = 0;
    
    function changeQuote() {
        quoteElement.style.opacity = '0';
        quoteElement.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % quotes.length;
            quoteElement.textContent = quotes[currentIndex];
            quoteElement.style.opacity = '1';
            quoteElement.style.transform = 'translateY(0)';
        }, 500);
    }
    
    // Add transition styles
    quoteElement.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    // Change quote every 5 seconds
    setInterval(changeQuote, 5000);
}

// ============================================
// Interactive Flirty Reasons
// ============================================
function initFlirtyReasons() {
    const reasonsList = document.getElementById('reasonsList');
    const revealBtn = document.getElementById('revealBtn');
    const revealHint = document.getElementById('revealHint');
    
    // Shuffle the reasons array
    const shuffledReasons = [...flirtyReasons].sort(() => Math.random() - 0.5);
    let currentIndex = 0;
    let currentReason = null;
    
    const hints = [
        "Keep clicking... 👀",
        "There's more where that came from 😏",
        "Ooh, another one!",
        "You're curious, I like that ✨",
        "Still going? 😊",
        "Okay, okay, one more...",
        "Almost done... maybe 🤭"
    ];
    
    revealBtn.addEventListener('click', () => {
        if (currentIndex < shuffledReasons.length) {
            // Fade out old reason if exists
            if (currentReason) {
                currentReason.style.opacity = '0';
                currentReason.style.transform = 'translateX(20px)';
                setTimeout(() => {
                    currentReason.remove();
                    showNewReason();
                }, 200);
            } else {
                showNewReason();
            }
            
            function showNewReason() {
                // Create new reason element
                const reason = document.createElement('p');
                reason.className = 'reason';
                reason.textContent = shuffledReasons[currentIndex];
                reason.style.opacity = '0';
                reason.style.transform = 'translateX(-20px)';
                
                reasonsList.innerHTML = '';
                reasonsList.appendChild(reason);
                currentReason = reason;
                
                // Animate in
                setTimeout(() => {
                    reason.style.opacity = '1';
                    reason.style.transform = 'translateX(0)';
                }, 50);
                
                // Show hint
                if (currentIndex < shuffledReasons.length - 1) {
                    revealHint.textContent = hints[Math.min(currentIndex, hints.length - 1)];
                }
                
                currentIndex++;
                createFloatingHeart();
                
                // Update button text
                if (currentIndex >= shuffledReasons.length) {
                    revealBtn.textContent = "That's all! 💖";
                    revealBtn.disabled = true;
                    revealBtn.style.opacity = '0.6';
                    revealHint.textContent = "...told you I put thought into this 😏";
                } else if (currentIndex > 8) {
                    revealBtn.textContent = "Last few... 🙈";
                } else if (currentIndex > 5) {
                    revealBtn.textContent = "Keep going? 😏";
                } else if (currentIndex > 2) {
                    revealBtn.textContent = "More... 👀";
                }
            }
        }
    });
}

// ============================================
// Multi-Step Surprise Flow
// ============================================
function initLoveButton() {
    const btn = document.getElementById('loveBtn');
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const stepFinal = document.getElementById('stepFinal');
    
    const nextBtn1 = document.getElementById('nextBtn1');
    const nextBtn2 = document.getElementById('nextBtn2');
    const nextBtn3 = document.getElementById('nextBtn3');
    
    let started = false;
    
    // Initial button click - show step 1
    btn.addEventListener('click', () => {
        if (!started) {
            started = true;
            step1.classList.add('active');
            btn.style.display = 'none';
            
            // Trigger confetti
            createConfetti();
            
            // Create burst of hearts
            for (let i = 0; i < 15; i++) {
                setTimeout(() => createFloatingHeart(), i * 100);
            }
            
            // Scroll to step 1
            setTimeout(() => {
                step1.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        }
    });
    
    // Step 1 -> Step 2 (Coffee -> Name)
    nextBtn1.addEventListener('click', () => {
        step1.classList.remove('active');
        
        setTimeout(() => {
            step2.classList.add('active');
            createFloatingHeart();
            step2.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 200);
    });
    
    // Step 2 -> Step 3 (Name -> Instagram)
    nextBtn2.addEventListener('click', () => {
        step2.classList.remove('active');
        
        setTimeout(() => {
            step3.classList.add('active');
            // Little confetti for the Instagram ask
            for (let i = 0; i < 5; i++) {
                setTimeout(() => createFloatingHeart(), i * 100);
            }
            step3.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 200);
    });
    
    // Step 3 -> Final (Instagram -> Merry Christmas)
    nextBtn3.addEventListener('click', () => {
        step3.classList.remove('active');
        
        setTimeout(() => {
            stepFinal.classList.add('active');
            // Big celebration!
            createConfetti();
            for (let i = 0; i < 20; i++) {
                setTimeout(() => createFloatingHeart(), i * 80);
            }
            stepFinal.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 200);
    });
}

// ============================================
// Floating Hearts
// ============================================
function initFloatingHearts() {
    // Create a heart every 3 seconds
    setInterval(createFloatingHeart, 3000);
}

function createFloatingHeart() {
    const container = document.getElementById('floatingHearts');
    const hearts = ['💕', '💖', '💗', '💓', '💝', '❤️', '🧡', '💛'];
    
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = `${10 + Math.random() * 80}%`;
    heart.style.fontSize = `${16 + Math.random() * 24}px`;
    heart.style.animationDuration = `${3 + Math.random() * 3}s`;
    
    container.appendChild(heart);
    
    // Remove after animation
    setTimeout(() => heart.remove(), 6000);
}

// ============================================
// Confetti Effect
// ============================================
function createConfetti() {
    const colors = ['#ff6b9d', '#c86dd7', '#ffd700', '#667eea', '#764ba2', '#f5576c'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.top = '-10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = `${5 + Math.random() * 10}px`;
            confetti.style.height = `${5 + Math.random() * 10}px`;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            confetti.style.animationDuration = `${2 + Math.random() * 2}s`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// ============================================
// Music Toggle (Optional Enhancement)
// ============================================
const musicToggle = document.getElementById('musicToggle');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    musicToggle.classList.toggle('playing', isPlaying);
    musicToggle.textContent = isPlaying ? '🎶' : '🎵';
    
    // You can add actual audio here if you want
    // For now, it just toggles the visual state
    if (isPlaying) {
        // Create some extra hearts when music "plays"
        for (let i = 0; i < 10; i++) {
            setTimeout(() => createFloatingHeart(), i * 150);
        }
    }
});

// ============================================
// Easter Egg: Konami Code
// ============================================
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            // Easter egg activated!
            document.body.style.animation = 'rainbow 2s linear infinite';
            for (let i = 0; i < 100; i++) {
                setTimeout(() => createFloatingHeart(), i * 50);
            }
            createConfetti();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// Add rainbow animation
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ============================================
// Touch/Click anywhere for hearts
// ============================================
document.addEventListener('click', (e) => {
    // Don't trigger for buttons
    if (e.target.tagName === 'BUTTON') return;
    
    // Create a heart at click position
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = '💖';
    heart.style.left = `${e.clientX}px`;
    heart.style.bottom = `${window.innerHeight - e.clientY}px`;
    heart.style.fontSize = '24px';
    
    document.getElementById('floatingHearts').appendChild(heart);
    
    setTimeout(() => heart.remove(), 4000);
});

// ============================================
// Console Love Message
// ============================================
console.log('%c💖 Made with love! 💖', 'font-size: 24px; color: #ff6b9d;');
console.log('%cYou are amazing, and don\'t let anyone tell you otherwise!', 'font-size: 14px; color: #c86dd7;');
