document.querySelectorAll(".customer-type-btn").forEach(button => {
    button.addEventListener("click", function () {

        const buttons = this.closest(".customer-profile-selection__actions")
            .querySelectorAll(".customer-type-btn");

        buttons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

    });
});