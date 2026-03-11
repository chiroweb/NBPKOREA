import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { initI18n } from './i18n.js';
import { initNavTheme } from './nav-theme.js';

gsap.registerPlugin(ScrollTrigger);

const CUSTOM_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DURATION_FAST = 0.8;
const DURATION_MID = 1.0;
const DURATION_SLOW = 1.2;

function initHero() {
    // Hero Entry Animation
    const tl = gsap.timeline();
    tl.from('.hero-video', {
        opacity: 0,
        duration: DURATION_MID,
        ease: CUSTOM_EASE
    })
        .from('.hero-headline', {
            y: 40,
            opacity: 0,
            duration: DURATION_SLOW,
            ease: CUSTOM_EASE,
            clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' // Simple mask reveal
        }, "-=0.5");

    // Set proper clip-path to auto on complete if needed, but for now just animating y/opacity is ok
    gsap.set('.hero-headline', { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' });

    // Hero Scroll Animation
    gsap.to('.hero-video', {
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    gsap.to('.hero-headline', {
        opacity: 0,
        y: -100,
        ease: "none",
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom center',
            scrub: true
        }
    });
}



function initClientProof() {
    const items = gsap.utils.toArray('.client-item');
    const images = gsap.utils.toArray('.proof-image');

    // 초기 상태 설정
    gsap.set(images[0], { clipPath: 'inset(0 0 0% 0)' });    // 첫 번째는 처음부터 보임
    gsap.set(images.slice(1), { clipPath: 'inset(0 0 100% 0)' }); // 나머지는 숨김
    gsap.set(items[0], { opacity: 1, y: 0 });
    gsap.set(items.slice(1), { opacity: 0, y: 30 });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.proof',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
        }
    });

    // 0 → 1 전환: 블라인드 올리듯 img-1 위로 img-2가 올라옴
    tl.to(items[0], { opacity: 0, y: -30, duration: 0.8 })
      .to(images[1], { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power2.inOut' }, '<')
      .to(items[1], { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
      .to({}, { duration: 0.5 })

    // 1 → 2 전환
      .to(items[1], { opacity: 0, y: -30, duration: 0.8 })
      .to(images[2], { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power2.inOut' }, '<')
      .to(items[2], { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
      .to({}, { duration: 0.5 });
}

function initProducts() {
    const ProductItems = gsap.utils.toArray('.product-item');
    const ProductImages = gsap.utils.toArray('.product-img-featured');

    if (ProductItems.length === 0 || ProductImages.length === 0) return;

    ProductItems.forEach((item, i) => {
        // Use ScrollTrigger to detect when each product description is in the center of the viewport
        ScrollTrigger.create({
            trigger: item,
            start: "top 60%", // When the top of the text hits 60% down the viewport
            end: "bottom 40%", // When the bottom of the text hits 40% down the viewport
            onEnter: () => activateProduct(i),
            onEnterBack: () => activateProduct(i),
        });
    });

    // 초기 상태: 첫 번째 이미지만 보임
    gsap.set(ProductImages[0], { clipPath: 'inset(0 0 0% 0)', zIndex: 2 });
    gsap.set(ProductImages.slice(1), { clipPath: 'inset(100% 0 0 0)', zIndex: 1 });

    let current = 0;

    function activateProduct(index) {
        if (index === current) return;

        // 텍스트
        ProductItems.forEach((item, i) => {
            gsap.to(item, {
                opacity: i === index ? 1 : 0.3,
                y: i === index ? 0 : 20,
                duration: 0.5, ease: 'power2.out'
            });
        });

        // 블라인드 내리듯 새 이미지 등장 (위에서 아래로)
        gsap.set(ProductImages[index], { zIndex: 2, clipPath: 'inset(100% 0 0 0)' });
        gsap.set(ProductImages[current], { zIndex: 1 });
        gsap.to(ProductImages[index], {
            clipPath: 'inset(0% 0 0 0)',
            duration: 0.9,
            ease: 'power2.inOut'
        });

        current = index;
    }

    // Initialize first state
    activateProduct(0);
    current = 0;
}

function initTechnology() {
    // We pin the entire section.
    // The animation will take place over 150vh of scrolling.
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.technology',
            start: 'top top',    // Pin when the top of the section hits the top of the viewport
            end: '+=150%',       // Keep it pinned for 150% of the viewport height
            pin: true,           // Pin the section
            scrub: 1             // Smooth scrubbing
        }
    });

    // We animate the cards in
    // Cards 1 and 3 (up) start from way below the screen
    tl.fromTo('.tech-card-up',
        { y: '100vh', opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
        0 // Start at the beginning of the timeline
    );

    // Card 2 (down) starts from way above the screen
    tl.fromTo('.tech-card-down',
        { y: '-100vh', opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
        0 // Start at the beginning of the timeline
    );

    // Brief pause after cards land, then reveal text from below
    tl.to({}, { duration: 0.2 });

    tl.to('.tech-text', {
        y: '0%',
        duration: 0.7,
        ease: "power3.out"
    });

    // Hold at end
    tl.to({}, { duration: 0.3 });
}

function initProjects() {
    const track = document.querySelector('.projects-track');

    // Calculate total scroll distance based on track width vs viewport
    // Wait for layout to settle or use function based

    // We animate track x based on scroll trigger progress
    gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth + 240), // 240 is compensation for paddings/margins
        ease: "none",
        scrollTrigger: {
            trigger: '.projects-scene',
            start: 'top top',
            end: 'bottom bottom', // the 400vh space controls the speed
            scrub: 1, // smooth scrub
            invalidateOnRefresh: true // recalculate on resize
        }
    });

    // Add some parallax to the project images wrapper for a nicer feel
    gsap.utils.toArray('.project-img-wrapper').forEach(wrapper => {
        // Just setting up the wrappers, the CSS does the aspect ratio
    });
}

function initContact() {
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
    initI18n();
    initNavTheme();
    initHero();
    initClientProof();
    initProducts();
    initTechnology();
    initProjects();
    initContact();
});
