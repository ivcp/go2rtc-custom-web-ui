(() => {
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
        </nav>
    `;

    const page = location.pathname.split('/').pop() || 'index.html';
    header.querySelectorAll('.nav-links a').forEach(link => {
        if (link.dataset.page === page) {
            link.setAttribute('aria-current', 'page');
        }
    });

    document.body.prepend(header);
})();
