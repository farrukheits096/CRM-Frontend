document.querySelectorAll(".dropdown-toggle-btn").forEach(button => {
    button.addEventListener("click", function (e) {
        e.stopPropagation();
        const menu = this.nextElementSibling;
        document.querySelectorAll(".inquiry-action-menu.show").forEach(item => {
            if (item !== menu) item.classList.remove("show");
        });
        menu.classList.toggle("show");
        if (menu.classList.contains("show")) {
            const rect = this.getBoundingClientRect();
            const menuWidth = menu.offsetWidth;
            const menuHeight = menu.offsetHeight;
            const spaceBelow = window.innerHeight - rect.bottom;
            menu.style.left = `${Math.max(8, Math.min(rect.right - menuWidth, window.innerWidth - menuWidth - 8))}px`;
            menu.style.top = spaceBelow >= menuHeight + 8
                ? `${rect.bottom + 5}px`
                : `${Math.max(8, rect.top - menuHeight - 5)}px`;
        }
    });
});
document.addEventListener("click", function (e) {
    if (!e.target.closest(".inquiry-action-dropdown")) {
        document.querySelectorAll(".inquiry-action-menu.show").forEach(menu => {
            menu.classList.remove("show");
        });
    }
});

// Leads Dropdown Js
document.addEventListener("click", e => {
    const toggle = e.target.closest(".dropdown-toggle-btn");
    const nestedToggle = e.target.closest(".nested-dropdown-toggle");
    const closeMenus = () => {
        document.querySelectorAll(".lead-action-menu.show, .nested-dropdown-menu.show")
            .forEach(menu => menu.classList.remove("show"));
    };
    if (toggle) {
        e.stopPropagation();
        const menu = toggle.closest(".lead-action-dropdown").querySelector(".lead-action-menu");
        closeMenus();
        menu.classList.add("show");
        const rect = toggle.getBoundingClientRect();
        menu.style.left = `${Math.max(8, Math.min(rect.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8))}px`;
        menu.style.top = `${innerHeight - rect.bottom >= menu.offsetHeight + 8 ? rect.bottom + 5 : Math.max(8, rect.top - menu.offsetHeight - 5)}px`;
        return;
    }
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
            menu.style.left = `${rect.left >= menu.offsetWidth + 8 ? rect.left - menu.offsetWidth - 8 : Math.min(rect.right + 8, innerWidth - menu.offsetWidth - 8)}px`;
            menu.style.top = `${Math.max(8, Math.min(toggleRect.top, innerHeight - menu.offsetHeight - 8))}px`;
        }
        return;
    }
    if (!e.target.closest(".lead-action-dropdown")) closeMenus();
});