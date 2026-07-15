const navigationButtons = document.querySelectorAll(".navigation-button");
const pageSections = document.querySelectorAll(".page-section");
for (const navigationButton of navigationButtons) {
  navigationButton.addEventListener("click", () => {
    const selectedSectionId = navigationButton.dataset.section;
    for (const pageSection of pageSections) {
      pageSection.classList.add("hidden-section");
      pageSection.classList.remove("active-section");
    }
    for (const button of navigationButtons) {
      button.classList.remove("active");
    }
    const selectedSection = document.querySelector(`#${selectedSectionId}`);
    selectedSection.classList.remove("hidden-section");
    selectedSection.classList.add("active-section");
    navigationButton.classList.add("active");
  });
}
