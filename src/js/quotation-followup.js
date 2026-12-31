const phaseBtn = document.getElementById("changePhaseBtn");
const phaseMenu = document.getElementById("phaseMenu");
const moreActionsBtn = document.getElementById("moreActionsBtn");
const moreActionsMenu = document.getElementById("moreActionsMenu");
const closeDropdowns = () => {
    document.querySelectorAll(".action-dropdown-menu.show").forEach(menu => {
        menu.classList.remove("show");
    });
};
if (phaseBtn && phaseMenu) {
    phaseBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = phaseMenu.classList.contains("show");
        closeDropdowns();
        if (!isOpen) {
            phaseMenu.classList.add("show");
        }
    });
}
if (moreActionsBtn && moreActionsMenu) {
    moreActionsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = moreActionsMenu.classList.contains("show");
        closeDropdowns();
        if (!isOpen) {
            moreActionsMenu.classList.add("show");
        }
    });
}
document.addEventListener("click", (e) => {
    if (!e.target.closest(".action-dropdown")) {
        closeDropdowns();
    }
});
document.querySelectorAll(".action-dropdown-menu button").forEach(item => {
    item.addEventListener("click", () => {
        console.log("Selected:", item.textContent.trim());
        closeDropdowns();
    });
});

const opportunitySelect = document.getElementById('mobileNumber');

if (opportunitySelect) {
    opportunitySelect.addEventListener('change', function () {
        const selectedOption = this.options[this.selectedIndex];

        document.getElementById('customerName').textContent =
            selectedOption.dataset.name || 'Select Customer';

        document.getElementById('customerType').textContent =
            selectedOption.dataset.type || 'Choose an opportunity';
    });
}