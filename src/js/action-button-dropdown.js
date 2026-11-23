document.addEventListener("click", e => {
    const toggle = e.target.closest(".dropdown-toggle-btn");

    // Close all dropdown menus
    const closeMenus = () => {
        document.querySelectorAll(
            ".inquiry-action-menu.show, .lead-action-menu.show"
        ).forEach(menu => menu.classList.remove("show"));
    };

    // Main dropdown toggle (Inquiry + Leads)
    if (toggle) {
        e.stopPropagation();

        const dropdown = toggle.closest(
            ".inquiry-action-dropdown, .lead-action-dropdown"
        );

        const menu = dropdown?.querySelector(
            ".inquiry-action-menu, .lead-action-menu"
        );

        if (!menu) return;

        const isOpen = menu.classList.contains("show");

        closeMenus();

        if (isOpen) return;

        menu.classList.add("show");

        const rect = toggle.getBoundingClientRect();

        menu.style.left = `${Math.max(
            8,
            Math.min(
                rect.right - menu.offsetWidth,
                innerWidth - menu.offsetWidth - 8
            )
        )}px`;

        menu.style.top = `${innerHeight - rect.bottom >= menu.offsetHeight + 8
            ? rect.bottom + 5
            : Math.max(8, rect.top - menu.offsetHeight - 5)
        }px`;

        return;
    }

    // Close everything when clicking outside
    if (!e.target.closest(
        ".inquiry-action-dropdown, .lead-action-dropdown"
    )) {
        closeMenus();
    }
});

// Close dropdowns when scrolling
window.addEventListener("scroll", () => {
    document.querySelectorAll(
        ".inquiry-action-menu.show, .lead-action-menu.show"
    ).forEach(menu => menu.classList.remove("show"));
}, true);