import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { initNavTheme } from './nav-theme.js';

gsap.registerPlugin(ScrollTrigger);

const CUSTOM_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DURATION_FAST = 0.8;
const DURATION_MID = 1.0;
const DURATION_SLOW = 1.2;

/* ─── HERO ─── */
function initHero() {
    gsap.set(['.page-hero-eyebrow', '.page-hero-headline', '.page-hero-sub'], { y: 30 });

    const tl = gsap.timeline({ delay: 0.1 });
    tl.to('.page-hero-eyebrow', { opacity: 1, y: 0, duration: DURATION_FAST, ease: CUSTOM_EASE })
      .to('.page-hero-headline', { opacity: 1, y: 0, duration: DURATION_SLOW, ease: CUSTOM_EASE }, "-=0.5")
      .to('.page-hero-sub', { opacity: 1, y: 0, duration: DURATION_MID, ease: CUSTOM_EASE }, "-=0.7");

    gsap.to('.page-hero-bg', {
        scale: 1.08, ease: "none",
        scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.page-hero-content', {
        opacity: 0, y: -80, ease: "none",
        scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'center top', scrub: true }
    });
}

/* ─── INQUIRY CARDS ─── */
function initCards() {
    gsap.from('.inquiry-header', {
        opacity: 0, y: 30, duration: DURATION_MID, ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.inquiry-section', start: 'top 80%' }
    });

    gsap.utils.toArray('.inquiry-card').forEach((card, i) => {
        gsap.to(card, {
            opacity: 1, y: 0, duration: DURATION_MID, ease: CUSTOM_EASE,
            delay: i * 0.1,
            scrollTrigger: { trigger: '.inquiry-grid', start: 'top 85%', toggleActions: 'play none none none' }
        });
    });
}

/* ─── COMPANY INFO + MAP ─── */
function initInfo() {
    gsap.from('.company-header', {
        opacity: 0, y: 30, duration: DURATION_MID, ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.company-section', start: 'top 80%' }
    });
    gsap.to('.map-wrap', {
        opacity: 1, duration: DURATION_MID, ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.company-section', start: 'top 75%' }
    });
    gsap.to('.company-info', {
        opacity: 1, x: 0, duration: DURATION_SLOW, ease: CUSTOM_EASE, delay: 0.2,
        scrollTrigger: { trigger: '.company-section', start: 'top 75%' }
    });
}

/* ─── CTA ─── */
function initCTA() {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.contact', start: 'top 80%' } });
    tl.from('.huge-headline', { y: 60, opacity: 0, duration: DURATION_SLOW, ease: CUSTOM_EASE })
      .from('.contact-form-wrapper', { y: 40, opacity: 0, duration: DURATION_MID, ease: CUSTOM_EASE }, "-=0.8");
}

window.addEventListener('load', () => {
    initNavTheme();
    initHero();
    initCards();
    initInfo();
    initCTA();
});
