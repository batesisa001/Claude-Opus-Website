/* ========================================
   BOARDWALK CAPITAL — Scripts
   ======================================== */

(function () {
    'use strict';

    /* ---------- Header scroll effect ---------- */
    var header = document.getElementById('header');

    function onScroll() {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile navigation ---------- */
    var toggle = document.querySelector('.mobile-toggle');
    var nav = document.getElementById('nav');

    toggle.addEventListener('click', function () {
        nav.classList.toggle('open');
    });

    // Close mobile nav when a link is clicked
    var navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            nav.classList.remove('open');
        });
    });

    /* ---------- Smooth scroll for all anchor links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                var offset = 72; // header height
                var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    /* ---------- Contact form ---------- */
    var form = document.getElementById('contactForm');
    var success = document.getElementById('formSuccess');

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        // In production, replace with actual form submission logic
        form.reset();
        success.classList.add('visible');
        setTimeout(function () {
            success.classList.remove('visible');
        }, 5000);
    });

    /* ---------- Fade-in on scroll ---------- */
    var fadeElements = document.querySelectorAll(
        '.strategy-card, .pillar, .about-text, .about-stats, .contact-form, .contact-info'
    );

    var observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    fadeElements.forEach(function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
})();
