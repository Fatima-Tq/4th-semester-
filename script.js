/* ============================================
   MedCore HMS — Login Page Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initRoleSelector();
    initPasswordToggle();
    initFormValidation();
});

/* ============================================
   Particle Background
   ============================================ */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.hue = Math.random() > 0.5 ? 220 : 210; // deep blue or sky blue
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 80%, 70%, ${this.opacity})`;
            ctx.fill();
        }
    }

    // Create particles
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                    const opacity = (1 - dist / 150) * 0.12;
                    ctx.beginPath();
                    ctx.strokeStyle = `hsla(220, 70%, 55%, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        animationId = requestAnimationFrame(animate);
    }

    animate();
}

/* ============================================
   Role Selector
   ============================================ */
function initRoleSelector() {
    const roleButtons = document.querySelectorAll('.role-btn');
    const emailInput = document.getElementById('email-input');

    const placeholders = {
        doctor: 'doctor@medcore.health',
        nurse: 'nurse@medcore.health',
        admin: 'admin@medcore.health'
    };

    roleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            roleButtons.forEach(b => b.classList.remove('active'));
            // Activate clicked
            btn.classList.add('active');

            // Update placeholder
            const role = btn.dataset.role;
            emailInput.placeholder = placeholders[role] || 'user@medcore.health';

            // Subtle animation
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
        });
    });
}

/* ============================================
   Password Toggle
   ============================================ */
function initPasswordToggle() {
    const toggleBtn = document.getElementById('toggle-password');
    const passwordInput = document.getElementById('password-input');
    const eyeOpen = toggleBtn.querySelector('.eye-open');
    const eyeClosed = toggleBtn.querySelector('.eye-closed');

    toggleBtn.addEventListener('click', () => {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        eyeOpen.style.display = isPassword ? 'none' : 'block';
        eyeClosed.style.display = isPassword ? 'block' : 'none';
    });
}

/* ============================================
   Form Validation & Submission
   ============================================ */
function initFormValidation() {
    const form = document.getElementById('login-form');
    const emailInput = document.getElementById('email-input');
    const passwordInput = document.getElementById('password-input');
    const emailGroup = document.getElementById('email-group');
    const passwordGroup = document.getElementById('password-group');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const submitBtn = document.getElementById('login-submit-btn');

    // Clear errors on input
    emailInput.addEventListener('input', () => {
        emailGroup.classList.remove('error');
        emailError.textContent = '';
    });

    passwordInput.addEventListener('input', () => {
        passwordGroup.classList.remove('error');
        passwordError.textContent = '';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        // Email validation
        const email = emailInput.value.trim();
        if (!email) {
            emailGroup.classList.add('error');
            emailError.textContent = 'Email address is required';
            valid = false;
        } else if (!isValidEmail(email)) {
            emailGroup.classList.add('error');
            emailError.textContent = 'Please enter a valid email address';
            valid = false;
        }

        // Password validation
        const password = passwordInput.value;
        if (!password) {
            passwordGroup.classList.add('error');
            passwordError.textContent = 'Password is required';
            valid = false;
        } else if (password.length < 6) {
            passwordGroup.classList.add('error');
            passwordError.textContent = 'Password must be at least 6 characters';
            valid = false;
        }

        if (!valid) {
            // Shake the form subtly
            form.style.animation = 'shake 0.4s ease-in-out';
            setTimeout(() => { form.style.animation = ''; }, 400);
            return;
        }

        // Perform real login
        performLogin(email, password, submitBtn);
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function performLogin(email, password, btn) {
    const btnText = btn.querySelector('.btn-text');
    const btnLoader = btn.querySelector('.btn-loader');

    // Show loader
    btn.classList.add('loading');
    btnText.style.display = 'none';
    btnLoader.style.display = 'flex';

    // Get selected role
    const activeRole = document.querySelector('.role-btn.active');
    const role = activeRole ? activeRole.dataset.role : 'doctor';

    try {
        const response = await fetch('api/login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password, role })
        });

        const data = await response.json();

        if (data.success) {
            showToast(data.message, 'success');
            // Redirect after a short delay
            setTimeout(() => {
                window.location.href = data.redirect || 'dashboard.php';
            }, 1000);
        } else {
            // Re-enable button
            btn.classList.remove('loading');
            btnText.style.display = '';
            btnLoader.style.display = 'none';
            
            showToast(data.message || 'Login failed', 'error');
        }
    } catch (error) {
        btn.classList.remove('loading');
        btnText.style.display = '';
        btnLoader.style.display = 'none';
        
        showToast('Network error or server unreachable.', 'error');
    }
}

/* ============================================
   Toast Notifications
   ============================================ */
function showToast(message, type = 'success') {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const iconSvg = type === 'success'
        ? `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
               <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
           </svg>`
        : `<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
               <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
           </svg>`;

    toast.innerHTML = `${iconSvg}<span>${message}</span>`;
    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    // Auto dismiss
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

/* ============================================
   CSS Shake Animation (injected)
   ============================================ */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
    }
`;
document.head.appendChild(shakeStyle);
