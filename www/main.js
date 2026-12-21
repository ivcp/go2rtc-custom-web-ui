(() => {
    const THEME_KEY = 'go2rtc-theme';

    const header = document.createElement('header');
    header.className = 'app-header';
    header.innerHTML = `
        <nav class="app-nav" aria-label="Primary">
            <a class="app-brand" href="index.html">go2rtc</a>
            <div class="nav-links">
                <a href="add.html" data-page="add.html">add</a>
                <a href="config.html" data-page="config.html">config</a>
                <a href="log.html" data-page="log.html">log</a>
                <a href="net.html" data-page="net.html">net</a>
            </div>
            <button class="theme-toggle" type="button">
                <svg class="theme-icon icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
                </svg>
                <svg class="theme-icon icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>
                </svg>
                <span class="theme-toggle-label"></span>
            </button>
        </nav>
    `;

    const page = location.pathname.split('/').pop() || 'index.html';
    header.querySelectorAll('.nav-links a').forEach(link => {
        if (link.dataset.page === page) {
            link.setAttribute('aria-current', 'page');
        }
    });

    const themeButton = header.querySelector('.theme-toggle');
    const themeLabel = header.querySelector('.theme-toggle-label');

    function getTheme() {
        return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    }

    function updateThemeButton() {
        const nextTheme = getTheme() === 'light' ? 'dark' : 'light';
        const label = nextTheme === 'light' ? 'Light' : 'Dark';
        const description = `Switch to ${nextTheme} theme`;
        themeLabel.textContent = label;
        themeButton.setAttribute('aria-label', description);
        themeButton.title = description;
    }

    themeButton.addEventListener('click', () => {
        const theme = getTheme() === 'light' ? 'dark' : 'light';
        document.documentElement.dataset.theme = theme;
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (e) {
            // localStorage can be unavailable in private or embedded contexts
        }
        updateThemeButton();
        window.dispatchEvent(new CustomEvent('themechange', {detail: {theme}}));
    });

    updateThemeButton();
    document.body.prepend(header);
})();
