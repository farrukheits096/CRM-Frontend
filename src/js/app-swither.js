document.addEventListener('DOMContentLoaded', function () {

    const switcher = document.querySelector('.app-switcher');

    if (!switcher) return;

    const trigger = switcher.querySelector('#appSwitcherTrigger');
    const menu = switcher.querySelector('#appSwitcherMenu');
    const appItems = switcher.querySelectorAll('.app-switcher-item');

    // Toggle dropdown
    trigger.addEventListener('click', function () {

        const isOpen = menu.classList.contains('show');

        menu.classList.toggle('show', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));

    });

    // Close dropdown
    function closeAppSwitcher() {
        menu.classList.remove('show');
        trigger.setAttribute('aria-expanded', 'false');
    }

    // Close when clicking outside
    document.addEventListener('click', function (event) {

        if (!switcher.contains(event.target)) {
            closeAppSwitcher();
        }

    });

    // Close with Escape key
    document.addEventListener('keydown', function (event) {

        if (event.key === 'Escape') {
            closeAppSwitcher();
            trigger.focus();
        }

    });

    // Set active application
    const currentApp = switcher.dataset.currentApp;

    appItems.forEach(function (item) {

        const isActive = item.dataset.app === currentApp;

        item.classList.toggle('active', isActive);

        if (isActive) {
            const title = item.dataset.title;
            const subtitle = item.dataset.subtitle;

            trigger.querySelector('.app-switcher-title').textContent = title;
            trigger.querySelector('.app-switcher-subtitle').textContent = subtitle;
        }

    });

});