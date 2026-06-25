/* ==================== MOBILE MENU TOGGLE ==================== */
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
        // Toggle icon between bars and times
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('show-menu')) {
            icon.className = 'fas fa-times';
        } else {
            icon.className = 'fas fa-bars';
        }
    });
}

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('show-menu');
            const icon = navToggle.querySelector('i');
            if (icon) icon.className = 'fas fa-bars';
        }
    });
});

/* ==================== ACTIVE SECTION SCROLL HIGHLIGHT ==================== */
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 96; // Offset for sticky navbar
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

/* ==================== TERMINAL LOG SIMULATOR ==================== */
const terminalBody = document.getElementById('terminal-body');

const terminalLogs = [
    { type: 'info', text: 'Initializing Selenium WebDriver...' },
    { type: 'info', text: 'Browser capability: Chrome Headless v122.0' },
    { type: 'info', text: 'Connecting to Cloud Grid Hub...' },
    { type: 'pass', text: 'Connection established. Ping: 24ms.' },
    { type: 'info', text: 'Executing test runner [Rimac_Web_Regression]...' },
    { type: 'info', text: 'Test Suite: TC_01_LoginFunctional - Running...' },
    { type: 'pass', text: 'TC_01_LoginFunctional -> Passed in 1.45s' },
    { type: 'info', text: 'Test Suite: TC_02_PolicyCreation - Running...' },
    { type: 'warn', text: 'TC_02_PolicyCreation -> Implicity Wait exceeded on [Confirm_Btn]. Retrying...' },
    { type: 'pass', text: 'TC_02_PolicyCreation -> Element found, flow resumed.' },
    { type: 'pass', text: 'TC_02_PolicyCreation -> Passed in 4.12s (Auto-healed)' },
    { type: 'info', text: 'Executing REST API assertions (Postman collection)...' },
    { type: 'pass', text: 'GET /api/v1/client/profile - Status 200 OK (48ms)' },
    { type: 'pass', text: 'POST /api/v1/coverage/calculate - Status 201 Created (120ms)' },
    { type: 'pass', text: 'Schema assertions validated successfully.' },
    { type: 'info', text: 'Running integration smoke tests on AWS Aurora Database...' },
    { type: 'pass', text: 'DB Integrity: Data structures matched. 0 inconsistencies.' },
    { type: 'info', text: 'Cleaning environment and generating HTML report...' },
    { type: 'pass', text: 'Allure Report generated: 148 tests executed.' },
    { type: 'success', text: 'RESULTS: 148 PASSED | 0 FAILED | 0 BUGS IN PRODUCTION' }
];

let logIndex = 3; // Start index after initial static logs

function addTerminalLog() {
    if (!terminalBody) return;

    // Get current log
    const log = terminalLogs[logIndex];
    
    // Create new line
    const line = document.createElement('div');
    line.className = 'terminal-line';
    
    let spanClass = 't-info';
    let spanText = '[INFO]';
    
    if (log.type === 'pass') {
        spanClass = 't-pass';
        spanText = '[PASS]';
    } else if (log.type === 'warn') {
        spanClass = 't-warn';
        spanText = '[WARN]';
    } else if (log.type === 'success') {
        spanClass = 't-pass';
        spanText = '[SUCCESS]';
    }
    
    line.innerHTML = `<span class="${spanClass}">${spanText}</span> ${log.text}`;
    terminalBody.appendChild(line);
    
    // Auto scroll to bottom
    terminalBody.scrollTop = terminalBody.scrollHeight;
    
    // Increment index, loop back to start if finished
    logIndex = (logIndex + 1) % terminalLogs.length;

    // Limit line count to prevent infinite DOM expansion
    if (terminalBody.childElementCount > 15) {
        terminalBody.removeChild(terminalBody.children[0]);
    }
    
    // Random stagger interval for realism
    const nextInterval = Math.floor(Math.random() * 2000) + 1500; // between 1.5s and 3.5s
    setTimeout(addTerminalLog, nextInterval);
}

// Start terminal loops after a short delay
setTimeout(addTerminalLog, 2000);

/* ==================== INTERACTIVE QA GAME (BUG HUNTER) ==================== */
const customCursor = document.getElementById('custom-cursor');
const gameHud = document.getElementById('game-hud');
const squashedCountEl = document.getElementById('squashed-count');
const btnGameToggle = document.getElementById('btn-game-toggle');
const btnExitGame = document.getElementById('btn-exit-game');
const heroGameBtn = document.getElementById('hero-game-btn');
const scannerBug = document.getElementById('scanner-bug');

let gameActive = false;
let squashedCount = 0;
let bugsSpawned = 0;

// Track Cursor
document.addEventListener('mousemove', (e) => {
    if (!gameActive || !customCursor) return;
    customCursor.style.left = e.clientX + 'px';
    customCursor.style.top = e.clientY + 'px';
});

// Sound generator (Web Audio API)
function playZapSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.type = 'sine';
        // Classic high-to-low digital beep/zap
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.15);
        
        gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
        
        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.15);
    } catch(e) {
        console.warn("Web Audio API blocked or not supported.");
    }
}

// Start Game Mode
function startQAMode() {
    if (gameActive) return;
    
    gameActive = true;
    document.body.classList.add('qa-mode-active');
    
    // Reset HUD
    squashedCount = 0;
    bugsSpawned = 0;
    if (squashedCountEl) squashedCountEl.textContent = squashedCount;
    
    // Spawn initial bug
    spawnBug();
    bugsSpawned++;
    
    // Spawn second bug after a short delay for dynamic feel
    setTimeout(() => {
        if (gameActive && bugsSpawned < 4) {
            spawnBug();
            bugsSpawned++;
        }
    }, 600);
    
    console.log("%c[QA MODE INITIALIZED] Caza los 4 bugs críticos.", "color: #00ffff; font-weight: bold; font-size: 14px;");
}

// Exit Game Mode
function exitQAMode() {
    if (!gameActive) return;
    
    gameActive = false;
    document.body.classList.remove('qa-mode-active');
    
    const activeBugs = document.querySelectorAll('.crawler-bug');
    activeBugs.forEach(bug => bug.remove());
}

// Toggle Game Mode
function toggleQAMode() {
    if (gameActive) {
        exitQAMode();
    } else {
        startQAMode();
    }
}

// Spawner logic for bugs
function spawnBug() {
    if (!gameActive) return;

    const bug = document.createElement('div');
    bug.className = 'crawler-bug';
    bug.innerHTML = '<i class="fas fa-bug"></i>';
    
    // Random position starting edges of viewport
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    let startX = Math.random() * (width - 100) + 50;
    let startY = Math.random() * (height - 100) + 50;
    
    bug.style.left = startX + 'px';
    bug.style.top = startY + 'px';
    
    document.body.appendChild(bug);
    
    // Animate bug movement - REDUCED SPEED for easier clicking
    let angle = Math.random() * 2 * Math.PI;
    let speed = 0.8 + Math.random() * 0.8; // range [0.8, 1.6] px per frame (previously [2.0, 5.0])
    let stepCount = 0;

    function moveBug() {
        if (!gameActive || !bug.parentNode) return;
        
        // Randomly turn slightly
        if (stepCount % 30 === 0) {
            angle += (Math.random() - 0.5) * 1.5;
        }
        
        startX += Math.cos(angle) * speed;
        startY += Math.sin(angle) * speed;
        
        // Boundaries collision redirect
        if (startX < 20 || startX > width - 40) {
            angle = Math.PI - angle;
            startX = Math.max(20, Math.min(startX, width - 40));
        }
        if (startY < 20 || startY > height - 40) {
            angle = -angle;
            startY = Math.max(20, Math.min(startY, height - 40));
        }
        
        bug.style.left = startX + 'px';
        bug.style.top = startY + 'px';
        bug.style.transform = `rotate(${angle + Math.PI/2}rad)`;
        
        stepCount++;
        requestAnimationFrame(moveBug);
    }
    
    requestAnimationFrame(moveBug);
    
    // Hit/Click event
    bug.addEventListener('click', (e) => {
        if (!gameActive) return;
        
        e.stopPropagation();
        
        // Play sound
        playZapSound();
        
        // Increment HUD
        squashedCount++;
        if (squashedCountEl) squashedCountEl.textContent = squashedCount;
        
        // Animation
        bug.classList.add('squashed');
        
        // Remove after animation completes
        setTimeout(() => {
            bug.remove();
            
            // Win condition check: 4 squashed bugs
            if (squashedCount >= 4) {
                setTimeout(() => {
                    exitQAMode();
                }, 200);
            } else if (bugsSpawned < 4) {
                // Spawn next bug if we haven't reached total limit of 4 spawns
                setTimeout(() => {
                    if (gameActive) {
                        spawnBug();
                        bugsSpawned++;
                    }
                }, 500);
            }
        }, 300);
    });
}

// Click events hook
if (btnGameToggle) btnGameToggle.addEventListener('click', toggleQAMode);
if (btnExitGame) btnExitGame.addEventListener('click', exitQAMode);
if (heroGameBtn) heroGameBtn.addEventListener('click', toggleQAMode);

// Listen to Escape key to exit QA mode
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') exitQAMode();
});

// Scanner bug click interaction (Normal Mode)
if (scannerBug) {
    scannerBug.addEventListener('click', () => {
        if (gameActive) return; // Ignore in game mode
        
        startQAMode();
    });
}

/* ==================== CONTACT FORM SUBMISSION ==================== */
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
        // We do NOT preventDefault() here so the browser submits the form to the target iframe
        
        const submitBtn = contactForm.querySelector('.btn-submit');
        const submitText = submitBtn.querySelector('.submit-text');
        
        // Loading state
        submitBtn.disabled = true;
        const originalText = submitText.textContent;
        submitText.textContent = "Enviando...";
        formStatus.textContent = "";
        formStatus.className = "form-status";
        
        // Give the iframe 1.5 seconds to submit the POST request
        setTimeout(() => {
            submitBtn.disabled = false;
            submitText.textContent = originalText;
            
            // Exact success message requested by user
            formStatus.textContent = "Mensaje Enviado, Gracias!";
            formStatus.className = "form-status success";
            
            // Clear inputs
            contactForm.reset();
            
            // Reset success text after 5s
            setTimeout(() => {
                formStatus.textContent = "";
                formStatus.className = "form-status";
            }, 5000);
        }, 1500);
    });
}

/* ==================== SCROLL TO TOP ==================== */
const scrollToTopBtn = document.getElementById('scroll-to-top');

function checkScrollToTop() {
    if (!scrollToTopBtn) return;
    
    if (window.scrollY >= 350) {
        scrollToTopBtn.classList.add('show-scroll');
    } else {
        scrollToTopBtn.classList.remove('show-scroll');
    }
}

window.addEventListener('scroll', checkScrollToTop);

if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
