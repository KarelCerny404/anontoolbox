import { setCookie, getCookie } from './cookies.js';

const themeSwitcher = document.getElementById('themeSwitcher');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark');


export function setupThemeSwitcher() {
    let themeOverride = '';
    try {
        themeOverride = getCookie('themeOverride');
    } catch {
        themeOverride = false;
    }

    if (prefersDarkScheme.matches) {
        document.body.classList.add('darkTheme');
        themeSwitcher.src = '/public/assets/light_mode.svg';
    } else {
        document.body.classList.remove('darkTheme');
    }

    if (themeOverride == 'dark') {
        document.body.classList.add('darkTheme');
        themeSwitcher.src = '/public/assets/light_mode.svg';
    } else if (themeOverride == 'light') {
        document.body.classList.remove('darkTheme');
        themeSwitcher.src = '/public/assets/dark_mode.svg';
    }

    themeSwitcher.addEventListener('click', () => {
        if (document.body.classList.contains('darkTheme')) {
            document.body.classList.remove('darkTheme');
            themeSwitcher.src = '/public/assets/dark_mode.svg';
            setCookie('themeOverride', 'light', 30);
        } else {
            document.body.classList.add('darkTheme');
            themeSwitcher.src = '/public/assets/light_mode.svg';
            setCookie('themeOverride', 'dark', 30);
        }
    });
}