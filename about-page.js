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

/* ─── IMPACT NUMBERS (카운트업) ─── */
function initImpact() {
    gsap.utils.toArray('.impact-item').forEach((item, i) => {
        gsap.to(item, {
            opacity: 1, y: 0, duration: DURATION_MID, ease: CUSTOM_EASE,
            delay: i * 0.12,
            scrollTrigger: { trigger: '.impact-section', start: 'top 80%', toggleActions: 'play none none none' }
        });
    });

    // 카운트업 애니메이션
    ScrollTrigger.create({
        trigger: '.impact-section',
        start: 'top 75%',
        once: true,
        onEnter: () => {
            document.querySelectorAll('.count').forEach(el => {
                const target = parseInt(el.dataset.target);
                const duration = 1.8;
                const start = performance.now();
                function update(now) {
                    const elapsed = (now - start) / 1000;
                    const progress = Math.min(elapsed / duration, 1);
                    // ease out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.round(eased * target);
                    if (progress < 1) requestAnimationFrame(update);
                }
                requestAnimationFrame(update);
            });
        }
    });
}

/* ─── CEO MESSAGE ─── */
function initCeo() {
    gsap.to('.ceo-photo-wrap', {
        opacity: 1, x: 0, duration: DURATION_SLOW, ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.ceo-section', start: 'top 78%' }
    });
    gsap.to('.ceo-body', {
        opacity: 1, x: 0, duration: DURATION_SLOW, ease: CUSTOM_EASE, delay: 0.15,
        scrollTrigger: { trigger: '.ceo-section', start: 'top 78%' }
    });
}

/* ─── HISTORY (가로 스크롤) ─── */
function initHistory() {
    const track = document.querySelector('.history-track');
    const cards = document.querySelectorAll('.history-card');

    gsap.from('.history-header .section-label', {
        opacity: 0, y: 20, duration: DURATION_FAST, ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.history-scene', start: 'top 80%' }
    });
    gsap.from('.history-header .section-headline', {
        opacity: 0, y: 30, duration: DURATION_MID, ease: CUSTOM_EASE, delay: 0.15,
        scrollTrigger: { trigger: '.history-scene', start: 'top 80%' }
    });

    // 가로 스크롤
    gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 240),
        ease: "none",
        scrollTrigger: {
            trigger: '.history-scene',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
                // 진행도에 따라 active 카드 표시
                const idx = Math.round(self.progress * (cards.length - 1));
                cards.forEach((card, i) => {
                    card.classList.toggle('active', i <= idx);
                });
            }
        }
    });
}

/* ─── PATENTS ─── */
function initPatents() {
    gsap.from('.patents-header .section-label', {
        opacity: 0, y: 20, duration: DURATION_FAST, ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.patents-section', start: 'top 80%' }
    });
    gsap.from('.patents-header .section-headline', {
        opacity: 0, y: 30, duration: DURATION_MID, ease: CUSTOM_EASE, delay: 0.15,
        scrollTrigger: { trigger: '.patents-section', start: 'top 80%' }
    });

    // 처음 6개 카드 reveal
    const visibleCards = document.querySelectorAll('.patent-card:not(.hidden)');
    visibleCards.forEach((card, i) => {
        gsap.to(card, {
            opacity: 1, y: 0, duration: DURATION_MID, ease: CUSTOM_EASE,
            delay: i * 0.06,
            scrollTrigger: { trigger: '.patents-grid', start: 'top 85%', toggleActions: 'play none none none' }
        });
    });

    // 더보기 토글
    const btn = document.getElementById('patentsToggle');
    let expanded = false;
    btn.addEventListener('click', () => {
        expanded = !expanded;
        const hiddenCards = document.querySelectorAll('.patent-card.hidden');
        if (expanded) {
            hiddenCards.forEach((card, i) => {
                card.style.display = 'block';
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                gsap.to(card, { opacity: 1, y: 0, duration: 0.6, ease: CUSTOM_EASE, delay: i * 0.04 });
            });
            btn.textContent = '접기 −';
        } else {
            hiddenCards.forEach(card => { card.style.display = 'none'; });
            btn.textContent = '더보기 +';
            ScrollTrigger.refresh();
        }
    });
}

/* ─── LOGO SECTION ─── */
function initLogos() {
    gsap.from('.logo-header', {
        opacity: 0, y: 30, duration: DURATION_MID, ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.logo-section', start: 'top 80%' }
    });
}

/* ─── DIRECTIONS ─── */
function initDirections() {
    gsap.from('.directions-header', {
        opacity: 0, y: 30, duration: DURATION_MID, ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.directions-section', start: 'top 80%' }
    });
    gsap.to('.map-wrap', {
        opacity: 1, duration: DURATION_MID, ease: CUSTOM_EASE,
        scrollTrigger: { trigger: '.directions-section', start: 'top 75%' }
    });
    gsap.to('.directions-info', {
        opacity: 1, x: 0, duration: DURATION_SLOW, ease: CUSTOM_EASE, delay: 0.2,
        scrollTrigger: { trigger: '.directions-section', start: 'top 75%' }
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
    initImpact();
    initCeo();
    initHistory();
    initPatents();
    initLogos();
    initDirections();
    initCTA();
});
