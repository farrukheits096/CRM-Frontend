const servicesSelect = document.getElementById("services");
const selectedTags = document.getElementById("selectedTags");

if (servicesSelect && selectedTags) {

servicesSelect.addEventListener("change", function () {
    const value = this.value;
    const text = this.options[this.selectedIndex].text;

    if (!value) return;

    // Prevent duplicate selections
    if (selectedTags.querySelector(`[data-value="${value}"]`)) {
        this.value = "";
        return;
    }

    // Create selected tag
    const tag = document.createElement("span");
    tag.className = "selected-tag";
    tag.dataset.value = value;

    const tagText = document.createElement("span");
    tagText.textContent = text;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-tag";
    removeButton.innerHTML = "&times;";
    removeButton.setAttribute("aria-label", `Remove ${text}`);

    tag.append(tagText, removeButton);

    selectedTags.insertBefore(tag, servicesSelect);

    // Reset dropdown
    this.value = "";
});
// Remove tag
selectedTags.addEventListener("click", function (e) {
    const removeButton = e.target.closest(".remove-tag");

    if (removeButton) {
        removeButton.closest(".selected-tag").remove();
    }
});
}