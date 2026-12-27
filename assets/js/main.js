
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");
const emptyMessage = document.querySelector(".empty-message");

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    let visible = 0;

    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");

    cards.forEach((card) => {
      const matches =
        category === "ALL" ||
        card.dataset.category === category;

      card.hidden = !matches;

      if (matches) visible++;
    });

    if (emptyMessage) {
      emptyMessage.hidden = visible !== 0;
    }
  });
});
