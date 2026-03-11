import { translations } from './translations.js';

const STATE_KEY = 'nbpkorea_lang';

export function initI18n() {
    // Determine language from localStorage or default to 'ko'
    let currentLang = localStorage.getItem(STATE_KEY) || 'ko';

    // Initial render
    setLanguage(currentLang);

    // Attach event listeners to language toggle buttons
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedLang = e.target.dataset.lang;
            setLanguage(selectedLang);
        });
    });
}

export function setLanguage(lang) {
    if (!translations[lang]) return;

    // Save to local storage explicitly to persist across pages
    localStorage.setItem(STATE_KEY, lang);

    // Update active state on buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Translate DOM elements
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.dataset.i18n;
        const translationText = translations[lang][key];

        if (translationText) {
            // Use innerHTML so we can support <br> tags in headings (like the scale section)
            // If strictly text, textContent is safer, but we need HTML for breaks here.

            // For inputs/textareas, update placeholders instead of innerHTML
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translationText;
            } else {
                el.innerHTML = translationText;
            }
        }
    });

    // Dispatch a custom event in case other scripts (like GSAP) need to recalculate layouts after text change
    window.dispatchEvent(new Event('languageChanged'));
}
