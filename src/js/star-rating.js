const starRating = document.getElementById("starRating");
const ratingValue = document.getElementById("ratingValue");
const ratingLabel = document.getElementById("ratingLabel");
if (starRating && ratingValue && ratingLabel) {
    const stars = starRating.querySelectorAll(".star");
    const ratingLabels = {
        1: "Very Low",
        2: "Low",
        3: "Medium",
        4: "High",
        5: "Very High"
    };
    stars.forEach((star) => {
        star.addEventListener("click", function () {
            const selectedRating = Number(this.dataset.rating);
            stars.forEach((item) => {
                const rating = Number(item.dataset.rating);
                const isActive = rating <= selectedRating;
                item.classList.toggle("active", isActive);
                const icon = item.querySelector("i");
                if (icon) {
                    icon.className = isActive
                        ? "bi bi-star-fill"
                        : "bi bi-star";
                }
            });
            // Update rating value
            ratingValue.value = selectedRating;
            // Update rating label
            ratingLabel.textContent = ratingLabels[selectedRating];
        });
    });
}