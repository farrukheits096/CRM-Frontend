document.addEventListener("click", e => {
    const toggle = e.target.closest(".dropdown-toggle-btn");
    const nestedToggle = e.target.closest(".nested-dropdown-toggle");

    const closeMenus = () => {
        document.querySelectorAll(
            ".inquiry-action-menu.show, .lead-action-menu.show, .nested-dropdown-menu.show"
        ).forEach(menu => menu.classList.remove("show"));
    };

    // Main dropdown toggle (Inquiry + Leads)
    if (toggle) {
        e.stopPropagation();

        const dropdown = toggle.closest(".inquiry-action-dropdown, .lead-action-dropdown");
        const menu = dropdown.querySelector(".inquiry-action-menu, .lead-action-menu");
        const isOpen = menu.classList.contains("show");

        closeMenus();

        if (isOpen) return;

        menu.classList.add("show");

        const rect = toggle.getBoundingClientRect();

        menu.style.left = `${Math.max(8, Math.min(rect.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8))}px`;

        menu.style.top = `${innerHeight - rect.bottom >= menu.offsetHeight + 8
            ? rect.bottom + 5
            : Math.max(8, rect.top - menu.offsetHeight - 5)}px`;

        return;
    }

    // Nested Lead dropdown
    if (nestedToggle) {
        e.stopPropagation();

        const menu = nestedToggle.nextElementSibling;
        const main = nestedToggle.closest(".lead-action-menu");
        const rect = main.getBoundingClientRect();
        const toggleRect = nestedToggle.getBoundingClientRect();

        main.querySelectorAll(".nested-dropdown-menu.show")
            .forEach(item => item !== menu && item.classList.remove("show"));

        menu.classList.toggle("show");

        if (menu.classList.contains("show")) {
            menu.style.left = `${rect.left >= menu.offsetWidth + 8
                ? rect.left - menu.offsetWidth - 8
                : Math.min(rect.right + 8, innerWidth - menu.offsetWidth - 8)}px`;

            menu.style.top = `${Math.max(8, Math.min(toggleRect.top, innerHeight - menu.offsetHeight - 8))}px`;
        }

        return;
    }

    // Close everything when clicking outside
    if (!e.target.closest(".inquiry-action-dropdown, .lead-action-dropdown")) {
        closeMenus();
    }
});

// Close dropdowns when scrolling
window.addEventListener("scroll", () => {
    document.querySelectorAll(
        ".inquiry-action-menu.show, .lead-action-menu.show, .nested-dropdown-menu.show"
    ).forEach(menu => menu.classList.remove("show"));
}, true);