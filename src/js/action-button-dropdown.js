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