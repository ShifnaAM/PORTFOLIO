/**
 * Alex Chen - Personal Portfolio Interactivity
 * Features: Mobile Menu Toggle, Scroll-reveal animations, Active Link highlighting, Form handling.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. Mobile Menu Toggle
       -------------------------------------------------------------------------- */
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
            navToggle.classList.toggle('open');
        });

        // Close mobile menu when clicking any nav link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show-menu');
                navToggle.classList.remove('open');
            });
        });
    }

    /* --------------------------------------------------------------------------
       2. Sticky Header Shadow on Scroll
       -------------------------------------------------------------------------- */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY >= 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* --------------------------------------------------------------------------
       3. Active Navigation Link Highlight on Scroll
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');

    function scrollActive() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector('.nav-menu a[href*=' + sectionId + ']');

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', scrollActive);

    /* --------------------------------------------------------------------------
       4. Scroll Reveal Animations (IntersectionObserver)
       -------------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
                observer.unobserve(entry.target); // Reveal once
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* --------------------------------------------------------------------------
       5. Interactive Contact Form Submission
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('contact-submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Disable button temporarily & simulate submission
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending Message...';

            setTimeout(() => {
                // Show success status
                formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                formStatus.className = 'form-status success';

                // Reset form fields
                contactForm.reset();

                // Re-enable button
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';

                // Hide status message after 5 seconds
                setTimeout(() => {
                    formStatus.style.display = 'none';
                    formStatus.className = 'form-status';
                }, 5000);

            }, 1000);
        });
    }

    /* --------------------------------------------------------------------------
       6. Project Category Tab Filtering
       -------------------------------------------------------------------------- */
    const projectTabBtns = document.querySelectorAll('.project-tab-btn');
    const categoryIndependent = document.getElementById('category-independent');
    const categoryGroup = document.getElementById('category-group');

    if (projectTabBtns.length > 0) {
        projectTabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all tabs
                projectTabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                if (filter === 'all') {
                    if (categoryIndependent) categoryIndependent.classList.remove('hidden');
                    if (categoryGroup) categoryGroup.classList.remove('hidden');
                } else if (filter === 'independent') {
                    if (categoryIndependent) categoryIndependent.classList.remove('hidden');
                    if (categoryGroup) categoryGroup.classList.add('hidden');
                } else if (filter === 'group') {
                    if (categoryIndependent) categoryIndependent.classList.add('hidden');
                    if (categoryGroup) categoryGroup.classList.remove('hidden');
                }
            });
        });
    }
});
