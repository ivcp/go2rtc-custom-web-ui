(() => {
    let theme = 'dark';
    try {
        if (localStorage.getItem('go2rtc-theme') === 'light') theme = 'light';
    } catch (e) {
        // localStorage can be unavailable in private or embedded contexts
    }
    document.documentElement.dataset.theme = theme;
})();
