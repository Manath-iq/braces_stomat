document.addEventListener('DOMContentLoaded', () => {
    // 1. Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // 2. Hero Animation
    const heroTl = gsap.timeline();
    
    // Animate hero image scale
    heroTl.to('#hero-media', {
        scale: 1,
        duration: 2,
        ease: 'power3.out'
    }, 0);

    // Stagger text and elements
    heroTl.to('.hero .fade-up', {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out'
    }, 0.2);

    // 3. Scroll Reveal for all .fade-up elements
    const fadeElements = document.querySelectorAll('.fade-up:not(.hero .fade-up)');
    
    fadeElements.forEach((el) => {
        gsap.to(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 1,
            ease: 'power3.out'
        });
    });

    // 4. Parallax effect for case studies
    gsap.utils.toArray('.case-card').forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                scrub: 1
            },
            y: -20 * (i % 2 === 0 ? 1 : 0),
            ease: 'none'
        });
    });

    // 5. Accordion Logic
    const accordions = document.querySelectorAll('.accordion-item');
    accordions.forEach(acc => {
        const header = acc.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            const isActive = acc.classList.contains('active');
            
            // Close all
            accordions.forEach(a => a.classList.remove('active'));
            
            // Toggle current
            if (!isActive) {
                acc.classList.add('active');
            }
        });
    });

    // 6. Mobile Sticky CTA Reveal
    const stickyCta = document.querySelector('.mobile-sticky-cta');
    if (stickyCta) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                stickyCta.classList.add('visible');
            } else {
                stickyCta.classList.remove('visible');
            }
        });
    }

    // 7. Navbar glass effect on scroll
    const navbar = document.querySelector('.nav-container');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.7)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.4)';
            navbar.style.boxShadow = 'none';
        }
    });
});
