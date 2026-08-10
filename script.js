// ===============================================
// THEME TOGGLE (light / dark via CSS custom props)
// ===============================================

(function initTheme() {
    const toggle = document.querySelector('.theme-toggle');
    const root = document.documentElement;
    const stored = localStorage.getItem('portfolio-theme');

    // Respect saved preference, otherwise the system colour-scheme default
    if (stored === 'dark' || stored === 'light') {
        root.setAttribute('data-theme', stored);
    }

    if (toggle) {
        toggle.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            localStorage.setItem('portfolio-theme', next);
            toggle.setAttribute('aria-pressed', next === 'dark');
        });
    }
})();

// ===============================================
// ANIMATED BACKGROUND TOGGLE (aurora theme)
// ===============================================

(function initBackgroundToggle() {
    const toggle = document.querySelector('.bg-toggle');
    if (!toggle) return;

    if (localStorage.getItem('portfolio-bg') === 'aurora') {
        document.body.classList.add('bg-aurora');
        toggle.setAttribute('aria-pressed', 'true');
    }

    toggle.addEventListener('click', () => {
        const active = document.body.classList.toggle('bg-aurora');
        localStorage.setItem('portfolio-bg', active ? 'aurora' : 'static');
        toggle.setAttribute('aria-pressed', active);
    });
})();

// ===============================================
// REVEAL-ON-SCROLL
// ===============================================

(function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
        items.forEach(el => io.observe(el));
    } else {
        items.forEach(el => el.classList.add('in-view'));
    }
})();

// ===============================================
// MOBILE MENU TOGGLE
// ===============================================

const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('nav')) {
            menuToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
        }
    });
}

// ===============================================
// FORM VALIDATION & SUBMISSION
// ===============================================

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    // Form validation
    const inputElements = contactForm.querySelectorAll(
        'input[type="text"], input[type="email"], input[type="tel"], select, textarea'
    );
    const privacyCheckbox = document.getElementById('privacy');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');

    // Enable/disable submit button based on form validity
    function updateSubmitButton() {
        const isValid = contactForm.checkValidity() && privacyCheckbox.checked;
        submitBtn.disabled = !isValid;
    }

    // Add event listeners to all form inputs
    inputElements.forEach(input => {
        input.addEventListener('input', updateSubmitButton);
        input.addEventListener('change', updateSubmitButton);
    });

    privacyCheckbox.addEventListener('change', updateSubmitButton);

    // Initial check
    updateSubmitButton();

    // Form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous messages
        formStatus.style.display = 'none';
        formStatus.innerHTML = '';

        // Validate form
        if (!contactForm.checkValidity()) {
            showFieldErrors();
            showFormStatus('Please fill in all required fields correctly.', 'error');
            return;
        }

        if (!privacyCheckbox.checked) {
            showFormStatus('Please agree to the privacy policy.', 'error');
            return;
        }

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Simulate form submission
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Simulate API call with timeout
        setTimeout(() => {
            // Success response
            showFormStatus(
                'Thank you for your message! I\'ll get back to you as soon as possible.',
                'success'
            );

            // Clear form
            contactForm.reset();
            clearFieldErrors();
            updateSubmitButton();
            submitBtn.textContent = 'Send Message';

            // Hide status after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        }, 1500);
    });

    // Show field errors
    function showFieldErrors() {
        inputElements.forEach(input => {
            if (!input.checkValidity() && input.value === '') {
                const errorElement = document.getElementById(
                    input.id.replace('-', '') + '-error'
                ) || document.querySelector(`[aria-describedby*="${input.id}"]`);
                
                if (errorElement) {
                    errorElement.textContent = `${input.name} is required`;
                    errorElement.classList.add('show');
                }
            }
        });

        if (!privacyCheckbox.checked) {
            const privacyError = document.getElementById('privacy-error');
            if (privacyError) {
                privacyError.textContent = 'You must agree to the privacy policy';
                privacyError.classList.add('show');
            }
        }
    }

    // Clear field errors
    function clearFieldErrors() {
        document.querySelectorAll('.form-error.show').forEach(error => {
            error.textContent = '';
            error.classList.remove('show');
        });
    }

    // Show form status
    function showFormStatus(message, type) {
        formStatus.innerHTML = message;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';
        formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Clear errors when user starts typing
    inputElements.forEach(input => {
        input.addEventListener('input', () => {
            const errorId = input.id ? `${input.id}-error` : null;
            if (errorId) {
                const errorElement = document.getElementById(errorId);
                if (errorElement) {
                    errorElement.textContent = '';
                    errorElement.classList.remove('show');
                }
            }
        });
    });
}

// ===============================================
// SMOOTH SCROLLING FOR ANCHOR LINKS
// ===============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#" or the skip link
        if (href === '#' || this.classList.contains('skip-link')) return;

        const targetElement = document.querySelector(href);
        
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Set focus to target for accessibility
            targetElement.focus();
        }
    });
});

// ===============================================
// LAZY LOADING IMAGES (if supported)
// ===============================================

if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ===============================================
// RESPONSIVE IMAGES WITH FALLBACK
// ===============================================

// Ensure images have alt text for accessibility
document.querySelectorAll('img:not([alt])').forEach(img => {
    img.setAttribute('alt', 'Portfolio image');
});

// ===============================================
// KEYBOARD NAVIGATION TESTING
// ===============================================

// Log when Tab key is pressed for accessibility testing
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        // Ensure focus is visible
        document.body.style.outline = 'none';
    }
});

// ===============================================
// ANALYTICS & TRACKING (Optional)
// ===============================================

// This is a placeholder for analytics
// Replace with your actual analytics code
function trackEvent(eventName, eventData = {}) {
    if (window.gtag) {
        gtag('event', eventName, eventData);
    }
}

// ===============================================
// PERFORMANCE MONITORING
// ===============================================

// Monitor Core Web Vitals if supported
if ('web-vital' in window) {
    // This would use Google's web-vitals library
    // Example: trackWebVitals();
}

// Monitor page load performance
window.addEventListener('load', () => {
    if (window.performance && window.performance.timing) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime + 'ms');
    }
});

// ===============================================
// ACCESSIBILITY ENHANCEMENTS
// ===============================================

// Ensure proper focus management
document.addEventListener('focusin', (e) => {
    // Add visual focus indicator if needed
    if (e.target.matches('a, button, input, textarea, select')) {
        e.target.classList.add('keyboard-focus');
    }
});

document.addEventListener('focusout', (e) => {
    e.target.classList.remove('keyboard-focus');
});

// Announce dynamic content changes
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.text = message;
    document.body.appendChild(announcement);

    // Remove after announcement is read
    setTimeout(() => {
        announcement.remove();
    }, 1000);
}

// ===============================================
// ERROR HANDLING
// ===============================================

// Global error handler
window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
    // You can send error logs to server here
});

// Handle unhandled promise rejections
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    // You can send error logs to server here
});

// ===============================================
// INITIALIZATION
// ===============================================

// Run when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website loaded successfully');
    
    // Additional initialization code can go here
    // Example: Initialize tooltips, popovers, etc.
});

// ===============================================
// SERVICE WORKER REGISTRATION (Optional PWA)
// ===============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable PWA functionality
        // navigator.serviceWorker.register('sw.js')
        //     .then(registration => console.log('SW registered'))
        //     .catch(error => console.log('SW registration failed:', error));
    });
}
