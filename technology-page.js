import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { initNavTheme } from './nav-theme.js';

gsap.registerPlugin(ScrollTrigger);

const CUSTOM_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DURATION_FAST = 0.8;
const DURATION_MID = 1.0;
const DURATION_SLOW = 1.2;

function initHero() {
    gsap.set(['.page-hero-eyebrow', '.page-hero-headline', '.page-hero-sub'], { y: 30 });

    const tl = gsap.timeline({ delay: 0.1 });
    tl.to('.page-hero-eyebrow', {
        opacity: 1, y: 0,
        duration: DURATION_FAST,
        ease: CUSTOM_EASE
    })
    .to('.page-hero-headline', {
        opacity: 1, y: 0,
        duration: DURATION_SLOW,
        ease: CUSTOM_EASE
    }, "-=0.5")
    .to('.page-hero-sub', {
        opacity: 1, y: 0,
        duration: DURATION_MID,
        ease: CUSTOM_EASE
    }, "-=0.7");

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

    gsap.to('.page-hero-content', {
        opacity: 0, y: -80,
        ease: "none",
        scrollTrigger: {
            trigger: '.page-hero',
            start: 'top top',
            end: 'center top',
            scrub: true
        }
    });
}

function initTechItems() {
    gsap.from('.tech-intro .section-label', {
        opacity: 0, y: 20,
        duration: DURATION_FAST,
        ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.tech-section', start: 'top 80%' }
    });
    gsap.from('.tech-intro .section-headline', {
        opacity: 0, y: 30,
        duration: DURATION_MID,
        ease: CUSTOM_EASE,
        delay: 0.15,
        scrollTrigger: { trigger: '.tech-section', start: 'top 80%' }
    });

    gsap.utils.toArray('.tech-item').forEach((item, i) => {
        const image = item.querySelector('.tech-image');
        const body = item.querySelector('.tech-body');
        const isReverse = item.classList.contains('reverse');

        gsap.to(item, {
            opacity: 1,
            duration: DURATION_SLOW,
            ease: CUSTOM_EASE,
            scrollTrigger: { trigger: item, start: 'top 82%' }
        });

        gsap.from(image, {
            x: isReverse ? 60 : -60,
            opacity: 0,
            duration: DURATION_SLOW,
            ease: CUSTOM_EASE,
            scrollTrigger: { trigger: item, start: 'top 82%' }
        });

        gsap.from(body, {
            x: isReverse ? -60 : 60,
            opacity: 0,
            duration: DURATION_SLOW,
            ease: CUSTOM_EASE,
            delay: 0.1,
            scrollTrigger: { trigger: item, start: 'top 82%' }
        });
    });
}

function initPartners() {
    gsap.from('.partners-header .section-label', {
        opacity: 0, y: 20,
        duration: DURATION_FAST,
        ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.partners-section', start: 'top 80%' }
    });
    gsap.from('.partners-header .section-headline', {
        opacity: 0, y: 30,
        duration: DURATION_MID,
        ease: CUSTOM_EASE,
        delay: 0.15,
        scrollTrigger: { trigger: '.partners-section', start: 'top 80%' }
    });

    gsap.utils.toArray('.partner-card').forEach((card, i) => {
        gsap.to(card, {
            opacity: 1, y: 0,
            duration: DURATION_SLOW,
            ease: CUSTOM_EASE,
            delay: i * 0.15,
            scrollTrigger: { trigger: '.partner-grid', start: 'top 82%' }
        });
    });
}

function initAwards() {
    gsap.from('.awards-header .section-label', {
        opacity: 0, y: 20,
        duration: DURATION_FAST,
        ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.awards-section', start: 'top 80%' }
    });
    gsap.from('.awards-header .section-headline', {
        opacity: 0, y: 30,
        duration: DURATION_MID,
        ease: CUSTOM_EASE,
        delay: 0.15,
        scrollTrigger: { trigger: '.awards-section', start: 'top 80%' }
    });

    gsap.utils.toArray('.award-card').forEach((card, i) => {
        gsap.to(card, {
            opacity: 1, y: 0,
            duration: DURATION_MID,
            ease: CUSTOM_EASE,
            delay: i * 0.08,
            scrollTrigger: { trigger: '.awards-grid', start: 'top 85%' }
        });
    });

    gsap.utils.toArray('.cert-item').forEach((item, i) => {
        gsap.to(item, {
            opacity: 1, y: 0,
            duration: DURATION_MID,
            ease: CUSTOM_EASE,
            delay: i * 0.1,
            scrollTrigger: { trigger: '.cert-row', start: 'top 85%' }
        });
    });
}

function initRnD() {
    gsap.from('.rnd-header .section-label', {
        opacity: 0, y: 20,
        duration: DURATION_FAST,
        ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.rnd-section', start: 'top 80%' }
    });
    gsap.from('.rnd-header .section-headline', {
        opacity: 0, y: 30,
        duration: DURATION_MID,
        ease: CUSTOM_EASE,
        delay: 0.15,
        scrollTrigger: { trigger: '.rnd-section', start: 'top 80%' }
    });
    gsap.from('.rnd-sub', {
        opacity: 0, y: 20,
        duration: DURATION_MID,
        ease: CUSTOM_EASE,
        delay: 0.25,
        scrollTrigger: { trigger: '.rnd-section', start: 'top 80%' }
    });

    gsap.utils.toArray('.rnd-img-wrap').forEach((wrap, i) => {
        gsap.to(wrap, {
            opacity: 1, y: 0,
            duration: DURATION_SLOW,
            ease: CUSTOM_EASE,
            delay: i * 0.15,
            scrollTrigger: { trigger: '.rnd-images', start: 'top 85%' }
        });
    });
}

function initCTA() {
    const tl = gsap.timeline({
        scrollTrigger: { trigger: '.contact', start: 'top 80%' }
    });
    tl.from('.huge-headline', {
        y: 60, opacity: 0,
        duration: DURATION_SLOW,
        ease: CUSTOM_EASE
    })
    .from('.contact-form-wrapper', {
        y: 40, opacity: 0,
        duration: DURATION_MID,
        ease: CUSTOM_EASE
    }, "-=0.8");
}

window.addEventListener('load', () => {
    initNavTheme();
    initHero();
    initTechItems();
    initPartners();
    initAwards();
    initRnD();
    initCTA();
});
