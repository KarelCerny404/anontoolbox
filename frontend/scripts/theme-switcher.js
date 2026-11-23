const themeSwitcher = document.getElementById('themeSwitcher');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark');


export function setupThemeSwitcher() {
    if (prefersDarkScheme.matches) {
        document.body.classList.add('darkTheme')
        themeSwitcher.src = 'assets/light_mode.svg'
    } else {
        document.body.classList.remove('darkTheme')
    }

    themeSwitcher.addEventListener('click', () => {
        if (document.body.classList.contains('darkTheme')) {
            document.body.classList.remove('darkTheme');
            themeSwitcher.src = 'assets/dark_mode.svg';
        } else {
            document.body.classList.add('darkTheme');
            themeSwitcher.src = 'assets/light_mode.svg';
        }
    });
}