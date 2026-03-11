import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { initNavTheme } from './nav-theme.js';

gsap.registerPlugin(ScrollTrigger);

const CUSTOM_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DURATION_FAST = 0.8;
const DURATION_MID = 1.0;
const DURATION_SLOW = 1.2;

function initHero() {
    // Entry animation
    const tl = gsap.timeline({ delay: 0.1 });
    tl.to('.page-hero-eyebrow', {
        opacity: 1,
        y: 0,
        duration: DURATION_FAST,
        ease: CUSTOM_EASE
    })
    .to('.page-hero-headline', {
        opacity: 1,
        y: 0,
        duration: DURATION_SLOW,
        ease: CUSTOM_EASE
    }, "-=0.5")
    .to('.page-hero-sub', {
        opacity: 1,
        y: 0,
        duration: DURATION_MID,
        ease: CUSTOM_EASE
    }, "-=0.7");

    // Set initial state
    gsap.set(['.page-hero-eyebrow', '.page-hero-headline', '.page-hero-sub'], { y: 30 });

    // Scroll parallax on bg
    gsap.to('.page-hero-bg', {
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
            trigger: '.page-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // Fade out hero content on scroll
    gsap.to('.page-hero-content', {
        opacity: 0,
        y: -80,
        ease: "none",
        scrollTrigger: {
            trigger: '.page-hero',
            start: 'top top',
            end: 'center top',
            scrub: true
        }
    });
}

function initDivisionCards() {
    const cards = gsap.utils.toArray('.division-card');

    cards.forEach((card, i) => {
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: DURATION_SLOW,
            ease: CUSTOM_EASE,
            delay: i * 0.15,
            scrollTrigger: {
                trigger: card,
                start: 'top 82%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Section label + headline reveal
    gsap.from('.division-section .section-label', {
        opacity: 0,
        y: 20,
        duration: DURATION_FAST,
        ease: CUSTOM_EASE,
        scrollTrigger: {
            trigger: '.division-section',
            start: 'top 80%'
        }
    });

    gsap.from('.division-section .section-headline', {
        opacity: 0,
        y: 30,
        duration: DURATION_MID,
        ease: CUSTOM_EASE,
        scrollTrigger: {
            trigger: '.division-section',
            start: 'top 80%'
        },
        delay: 0.15
    });
}

function initIndustryGrid() {
    // Header reveal
    gsap.from('.industry-header .section-label', {
        opacity: 0,
        y: 20,
        duration: DURATION_FAST,
        ease: CUSTOM_EASE,
        scrollTrigger: {
            trigger: '.industry-section',
            start: 'top 80%'
        }
    });

    gsap.from('.industry-header .section-headline', {
        opacity: 0,
        y: 30,
        duration: DURATION_MID,
        ease: CUSTOM_EASE,
        scrollTrigger: {
            trigger: '.industry-section',
            start: 'top 80%'
        },
        delay: 0.15
    });

    // Cards stagger reveal
    const cards = gsap.utils.toArray('.industry-card');
    cards.forEach((card, i) => {
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: DURATION_SLOW,
            ease: CUSTOM_EASE,
            delay: i * 0.12,
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });
}

function initLogoSection() {
    gsap.from('.logo-header', {
        opacity: 0,
        y: 30,
        duration: DURATION_MID,
        ease: CUSTOM_EASE,
        scrollTrigger: {
            trigger: '.logo-section',
            start: 'top 80%'
        }
    });
}

function initCTA() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%'
        }
    });

    tl.from('.huge-headline', {
        y: 60,
        opacity: 0,
        duration: DURATION_SLOW,
        ease: CUSTOM_EASE
    })
    .from('.contact-form-wrapper', {
        y: 40,
        opacity: 0,
        duration: DURATION_MID,
        ease: CUSTOM_EASE
    }, "-=0.8");
}

window.addEventListener('load', () => {
    initNavTheme();
    initHero();
    initDivisionCards();
    initIndustryGrid();
    initLogoSection();
    initCTA();
});
