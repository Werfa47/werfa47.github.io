
document.addEventListener("DOMContentLoaded", () => {
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".project-card");
  const emptyMessage = document.querySelector(".empty-message");

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const category = filter.dataset.filter;
      let visibleCount = 0;

      filters.forEach((item) => {
        item.classList.remove("active");
      });

      filter.classList.add("active");

      cards.forEach((card) => {
        const cardCategory = card.dataset.category;

        const matches =
          category === "ALL" ||
          cardCategory === category;

        card.hidden = !matches;

        if (matches) {
          visibleCount++;
        }
      });

      if (emptyMessage) {
        emptyMessage.hidden = visibleCount > 0;
      }
    });
  });
});
