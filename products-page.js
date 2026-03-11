import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { initNavTheme } from './nav-theme.js';

gsap.registerPlugin(ScrollTrigger);

const CUSTOM_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DURATION_FAST = 0.8;
const DURATION_MID = 1.0;
const DURATION_SLOW = 1.2;

/* ─── IMAGE CROSSFADE ─── */
function setActiveImage(stack, index) {
    if (!stack) return;
    stack.querySelectorAll('.prod-img').forEach((img, i) => {
        img.classList.toggle('active', i === index);
    });
}

/* ─── PRODUCT EXPLORER: sticky-scroll crossfade ─── */
let productTriggers = [];

function initProductExplorer(listEl, stackEl) {
    if (!listEl || !stackEl) return;
    const entries = listEl.querySelectorAll('.product-entry');
    entries.forEach((entry, i) => {
        const trigger = ScrollTrigger.create({
            trigger: entry,
            start: 'top 60%',
            end: 'bottom 40%',
            onEnter: () => setActiveImage(stackEl, i),
            onEnterBack: () => setActiveImage(stackEl, i),
        });
        productTriggers.push(trigger);
    });
}

function killProductTriggers() {
    productTriggers.forEach(t => t.kill());
    productTriggers = [];
}

/* ─── TAB SWITCHING ─── */
let currentTab = 'env';

function switchTab(tabId) {
    if (tabId === currentTab) return;

    const outEl = document.getElementById('tab-' + currentTab);
    const inEl  = document.getElementById('tab-' + tabId);
    if (!outEl || !inEl) return;

    killProductTriggers();

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
    });

    // Scroll to tab nav first (smooth)
    const tabNav = document.getElementById('products-section');
    if (tabNav) {
        window.scrollTo({ top: tabNav.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' });
    }

    gsap.to(outEl, {
        opacity: 0, y: 16, duration: 0.25, ease: 'power2.in',
        onComplete: () => {
            outEl.classList.remove('active');
            gsap.set(outEl, { clearProps: 'opacity,y,display' });

            inEl.classList.add('active');
            gsap.fromTo(inEl,
                { opacity: 0, y: 20 },
                {
                    opacity: 1, y: 0, duration: 0.5, ease: CUSTOM_EASE,
                    onComplete: () => {
                        gsap.set(inEl, { clearProps: 'opacity,y' });
                        ScrollTrigger.refresh();
                        initTabTriggers(tabId);
                    }
                }
            );
        }
    });

    currentTab = tabId;
}

function initTabTriggers(tabId) {
    if (tabId === 'env') {
        const list  = document.getElementById('env-list');
        const stack = document.getElementById('env-img-stack');
        initProductExplorer(list, stack);
    } else if (tabId === 'comb') {
        initSubcatTrigger(currentSubcat);
    } else if (tabId === 'burner') {
        const list  = document.getElementById('burner-list');
        const stack = document.getElementById('burner-img-stack');
        initProductExplorer(list, stack);
    }
}

/* ─── SUB-CATEGORY SWITCHING (연소탭) ─── */
let currentSubcat = 'direct';

function switchSubcat(subcatId) {
    if (subcatId === currentSubcat) return;

    const outEl = document.getElementById('subcat-' + currentSubcat);
    const inEl  = document.getElementById('subcat-' + subcatId);
    if (!outEl || !inEl) return;

    killProductTriggers();

    document.querySelectorAll('.subcat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.subcat === subcatId);
    });

    gsap.to(outEl, {
        opacity: 0, y: 10, duration: 0.2, ease: 'power2.in',
        onComplete: () => {
            outEl.classList.remove('active');
            gsap.set(outEl, { clearProps: 'opacity,y,display' });

            inEl.classList.add('active');
            gsap.fromTo(inEl,
                { opacity: 0, y: 16 },
                {
                    opacity: 1, y: 0, duration: 0.4, ease: CUSTOM_EASE,
                    onComplete: () => {
                        gsap.set(inEl, { clearProps: 'opacity,y' });
                        ScrollTrigger.refresh();
                        initSubcatTrigger(subcatId);
                    }
                }
            );
        }
    });

    currentSubcat = subcatId;
}

function initSubcatTrigger(subcatId) {
    if (subcatId === 'direct') {
        const list  = document.getElementById('direct-list');
        const stack = document.getElementById('direct-img-stack');
        initProductExplorer(list, stack);
    } else if (subcatId === 'indirect') {
        const list  = document.getElementById('indirect-list');
        const stack = document.getElementById('indirect-img-stack');
        initProductExplorer(list, stack);
    }
    // dehumid / dryer: single product each — no crossfade needed
}

/* ─── HERO ─── */
function initHero() {
    gsap.set(['.page-hero-eyebrow', '.page-hero-headline', '.page-hero-sub', '.hero-cat-btns'], { y: 30 });

    const tl = gsap.timeline({ delay: 0.1 });
    tl.to('.page-hero-eyebrow', { opacity: 1, y: 0, duration: DURATION_FAST, ease: CUSTOM_EASE })
      .to('.page-hero-headline', { opacity: 1, y: 0, duration: DURATION_SLOW, ease: CUSTOM_EASE }, '-=0.5')
      .to('.page-hero-sub',      { opacity: 1, y: 0, duration: DURATION_MID,  ease: CUSTOM_EASE }, '-=0.7')
      .to('.hero-cat-btns',      { opacity: 1, y: 0, duration: DURATION_MID,  ease: CUSTOM_EASE }, '-=0.5');

    gsap.to('.page-hero-bg', {
        scale: 1.08, ease: 'none',
        scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.page-hero-content', {
        opacity: 0, y: -80, ease: 'none',
        scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'center top', scrub: true }
    });

    // Hero category buttons → tab select + scroll
    document.querySelectorAll('.hero-cat-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = btn.dataset.tab;
            if (tabId === currentTab) {
                const tabNav = document.getElementById('products-section');
                if (tabNav) window.scrollTo({ top: tabNav.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' });
            } else {
                switchTab(tabId);
            }
        });
    });
}

/* ─── CTA ─── */
function initCTA() {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.contact', start: 'top 80%' } });
    tl.from('.huge-headline',        { y: 60, opacity: 0, duration: DURATION_SLOW, ease: CUSTOM_EASE })
      .from('.contact-form-wrapper', { y: 40, opacity: 0, duration: DURATION_MID,  ease: CUSTOM_EASE }, '-=0.8');
}

/* ─── CHAPTER HEADER REVEAL ─── */
function initChapterReveal() {
    gsap.utils.toArray('.chapter-header').forEach(header => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: header, start: 'top 82%' } });
        tl.from(header.querySelector('.chapter-label'),    { opacity: 0, y: 16, duration: DURATION_FAST, ease: CUSTOM_EASE }, 0)
          .from(header.querySelector('.chapter-headline'), { opacity: 0, y: 24, duration: DURATION_MID,  ease: CUSTOM_EASE }, 0.1)
          .from(header.querySelector('.chapter-sub'),      { opacity: 0, y: 16, duration: DURATION_MID,  ease: CUSTOM_EASE }, 0.2);
    });

    // Application pills stagger
    gsap.utils.toArray('.application-section').forEach(section => {
        gsap.from(section.querySelectorAll('.application-pill'), {
            opacity: 0, y: 12, stagger: 0.03, duration: 0.6, ease: CUSTOM_EASE,
            scrollTrigger: { trigger: section, start: 'top 85%' }
        });
    });
}

/* ─── INIT ─── */
window.addEventListener('load', () => {
    initNavTheme();
    initHero();
    initChapterReveal();

    // Tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Sub-cat buttons
    document.querySelectorAll('.subcat-btn').forEach(btn => {
        btn.addEventListener('click', () => switchSubcat(btn.dataset.subcat));
    });

    // Initial tab: env — init sticky-scroll
    initProductExplorer(
        document.getElementById('env-list'),
        document.getElementById('env-img-stack')
    );

    initCTA();
});
