/**
 * Portfolio Website - Main JavaScript
 * Handles navigation, form submission, and smooth scrolling
 */

(function() {
    'use strict';

    // Mark JS as enabled (used for CSS-driven animations without breaking no-JS)
    document.documentElement.classList.add('js');

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isAdminView = new URLSearchParams(window.location.search).get('admin') === '1';

    // ============================================
    // Toast Notifications (lightweight)
    // ============================================
    let toastRegion = null;

    function ensureToastRegion() {
        if (toastRegion) return toastRegion;
        toastRegion = document.createElement('div');
        toastRegion.className = 'toast-region';
        toastRegion.setAttribute('aria-live', 'polite');
        toastRegion.setAttribute('aria-relevant', 'additions');
        document.body.appendChild(toastRegion);
        return toastRegion;
    }

    function showNotification(message, title = 'Notification') {
        const region = ensureToastRegion();
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <div class="toast__title">${escapeHtml(title)}</div>
            <div class="toast__message">${escapeHtml(message)}</div>
        `;
        region.appendChild(toast);

        // Auto dismiss
        const ttl = 4200;
        setTimeout(() => {
            toast.classList.add('is-hiding');
            setTimeout(() => toast.remove(), 280);
        }, ttl);
    }

    function escapeHtml(str) {
        return String(str)
            .replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#039;');
    }

    // ============================================
    // Hero Name Animation (letter-by-letter)
    // ============================================
    function splitHeroName() {
        const nameEl = document.getElementById('heroName') || document.querySelector('.name');
        if (!nameEl) return;
        if (nameEl.dataset.split === 'true') return;

        const fullName = (nameEl.textContent || '').trim();
        if (!fullName) return;

        nameEl.dataset.split = 'true';
        nameEl.setAttribute('aria-label', fullName);
        nameEl.setAttribute('role', 'text');

        // Clear existing content
        nameEl.textContent = '';

        // Provide a single readable string for screen readers
        const sr = document.createElement('span');
        sr.className = 'sr-only';
        sr.textContent = fullName;
        nameEl.appendChild(sr);

        // Create animated characters
        Array.from(fullName).forEach((ch, i) => {
            const span = document.createElement('span');
            span.className = 'name__char';
            span.style.setProperty('--i', i);
            span.textContent = ch === ' ' ? '\u00A0' : ch;
            span.setAttribute('aria-hidden', 'true');
            nameEl.appendChild(span);
        });
    }

    function animateHeroIntro() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        if (prefersReducedMotion) return;
        // Trigger before first paint (script is loaded at end of body)
        hero.classList.add('is-animated');
    }

    // ============================================
    // Navigation Toggle (Mobile)
    // ============================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnToggle = navToggle.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnToggle && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // ============================================
    // Navbar Scroll Effect
    // ============================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // Smooth Scrolling for Anchor Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip empty hash links
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // Active Navigation Link Highlighting
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinksArray = Array.from(document.querySelectorAll('.nav-link'));

    function highlightActiveSection() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinksArray.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveSection);
    window.addEventListener('load', highlightActiveSection);

    // ============================================
    // Socket.IO Real-Time Notifications
    // ============================================
    let socket = null;
    
    // Initialize Socket.IO connection (only if Socket.IO is loaded)
    if (typeof io !== 'undefined') {
        const BACKEND_URL = window.location.hostname === 'localhost' 
            ? 'http://localhost:3000' 
            : window.location.origin.replace(/^https?:\/\/([^\/]+).*/, 'https://$1:3000');
        
        try {
            socket = io(BACKEND_URL);
            
            socket.on('connect', () => {
                console.log('Connected to backend server');
            });
            
            socket.on('new-message', (notification) => {
                console.log('New message received:', notification);
                // Only show real-time toasts in admin view to avoid distracting visitors
                if (isAdminView) {
                    showNotification(`New message from ${notification.name}`, 'New Contact');
                }
            });
            
            socket.on('disconnect', () => {
                console.log('Disconnected from backend server');
            });
        } catch (error) {
            console.warn('Socket.IO connection failed:', error);
        }
    }

    // ============================================
    // Contact Form Handling
    // ============================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = {
                name: document.getElementById('name').value.trim(),
                email: document.getElementById('email').value.trim(),
                message: document.getElementById('message').value.trim()
            };

            // Basic validation
            if (!formData.name || !formData.email || !formData.message) {
                showFormMessage('Please fill in all fields.', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(formData.email)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Show loading message
            showFormMessage('Sending message...', 'info');
            
            // Disable submit button
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.textContent;
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';

            // Backend API endpoint
            // Update this to match your backend deployment URL
            const API_URL = window.location.hostname === 'localhost' 
                ? 'http://localhost:3000/api/contact'
                : `${window.location.origin.replace(/^https?:\/\/([^\/]+).*/, 'https://$1:3000')}/api/contact`;

            // Send form data to backend
            fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showFormMessage('Thank you! Your message has been sent. I\'ll get back to you soon.', 'success');
                    showNotification('Message sent successfully. Thanks for reaching out!', 'Sent');
                    contactForm.reset();
                } else {
                    showFormMessage(data.error || 'Failed to send message. Please try again.', 'error');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showFormMessage('Unable to send message. Please check your connection and try again.', 'error');
            })
            .finally(() => {
                // Re-enable submit button
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            });
        });
    }

    /**
     * Display form message to user
     * @param {string} message - Message to display
     * @param {string} type - Message type: 'success', 'error', or 'info'
     */
    function showFormMessage(message, type) {
        // Remove existing message if any
        const existingMessage = contactForm.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `form-message form-message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            padding: 1rem;
            margin-bottom: 1rem;
            border-radius: 8px;
            font-weight: 500;
            animation: slideIn 0.3s ease;
        `;

        // Style based on type
        if (type === 'success') {
            messageEl.style.backgroundColor = '#d1fae5';
            messageEl.style.color = '#065f46';
            messageEl.style.border = '1px solid #6ee7b7';
        } else if (type === 'error') {
            messageEl.style.backgroundColor = '#fee2e2';
            messageEl.style.color = '#991b1b';
            messageEl.style.border = '1px solid #fca5a5';
        } else {
            messageEl.style.backgroundColor = '#dbeafe';
            messageEl.style.color = '#1e40af';
            messageEl.style.border = '1px solid #93c5fd';
        }

        // Insert message before submit button
        const submitButton = contactForm.querySelector('button[type="submit"]');
        contactForm.insertBefore(messageEl, submitButton);

        // Auto-remove success/info messages after 5 seconds
        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                messageEl.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (messageEl.parentNode) {
                        messageEl.remove();
                    }
                }, 300);
            }, 5000);
        }
    }

    // ============================================
    // Intersection Observer for Reveal Animations (staggered)
    // ============================================
    function initReveals() {
        const sections = document.querySelectorAll('section');
        const selectors = [
            '.section-title',
            '.about-text p',
            '.skill-category',
            '.project-card',
            '.education-card',
            '.contact-item',
            '.contact-form'
        ].join(', ');

        const all = [];

        sections.forEach(section => {
            const els = Array.from(section.querySelectorAll(selectors));
            els.forEach((el, i) => {
                el.classList.add('reveal');
                el.style.setProperty('--reveal-delay', `${Math.min(i * 70, 420)}ms`);
                all.push(el);
            });
        });

        if (prefersReducedMotion) {
            all.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

        all.forEach(el => observer.observe(el));
    }

    // Kick off hero + reveals
    splitHeroName();
    animateHeroIntro();
    initReveals();

    // ============================================
    // Scroll to Top Button (Optional Enhancement)
    // ============================================
    function createScrollToTopButton() {
        const button = document.createElement('button');
        button.innerHTML = '↑';
        button.className = 'scroll-to-top';
        button.setAttribute('aria-label', 'Scroll to top');
        button.style.cssText = `
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            width: 50px;
            height: 50px;
            background-color: #2563eb;
            color: white;
            border: none;
            border-radius: 50%;
            font-size: 1.5rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        `;

        button.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        document.body.appendChild(button);

        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                button.style.opacity = '1';
                button.style.visibility = 'visible';
            } else {
                button.style.opacity = '0';
                button.style.visibility = 'hidden';
            }
        });

        // Hover effect
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.backgroundColor = '#1e40af';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.backgroundColor = '#2563eb';
        });
    }

    // Initialize scroll to top button
    createScrollToTopButton();

    // ============================================
    // Performance Optimization: Lazy Loading Images
    // ============================================
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }

    // ============================================
    // Console Welcome Message
    // ============================================
    console.log('%c👋 Welcome to my portfolio!', 'font-size: 20px; font-weight: bold; color: #2563eb;');
    console.log('%cFeel free to explore the code and reach out if you have any questions.', 'font-size: 14px; color: #64748b;');

})();

