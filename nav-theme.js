import ScrollTrigger from 'gsap/ScrollTrigger';

/**
 * 히어로 섹션(어두운 배경) 위에 있을 때 nav에 is-dark 클래스를 추가/제거.
 * 메인페이지: .hero / 서브페이지: .page-hero
 */
export function initNavTheme() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    const darkSection = document.querySelector('.hero, .page-hero');
    if (!darkSection) return;

    ScrollTrigger.create({
        trigger: darkSection,
        start: 'top top',
        end: 'bottom top',
        onEnter:     () => nav.classList.add('is-dark'),
        onLeave:     () => nav.classList.remove('is-dark'),
        onEnterBack: () => nav.classList.add('is-dark'),
        onLeaveBack: () => nav.classList.remove('is-dark'),
    });

    // 페이지 로드 시 초기 상태
    const rect = darkSection.getBoundingClientRect();
    if (rect.top <= 0 && rect.bottom > 0) {
        nav.classList.add('is-dark');
    }
}
