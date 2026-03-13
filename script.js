const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const buyButtons = document.querySelectorAll(".buy-btn");
const featuredTicker = document.querySelector("#featuredTicker strong");

const syncTicker = (productName) => {
  if (featuredTicker) {
    featuredTicker.textContent = productName;
  }
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    productCards.forEach((card) => {
      const matches =
        selectedFilter === "all" || card.dataset.category === selectedFilter;

      card.classList.toggle("hidden", !matches);
    });
  });
});

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const productName = button.dataset.product;

    syncTicker(productName);

    button.textContent = "Добавлено";

    window.setTimeout(() => {
      button.textContent = "Купить";
    }, 1400);
  });
});

productCards.forEach((card) => {
  const productTitle = card.querySelector("h3");

  if (!productTitle) {
    return;
  }

  const updateProduct = () => syncTicker(productTitle.textContent.trim());

  card.addEventListener("mouseenter", updateProduct);
  card.addEventListener("focusin", updateProduct);
});
