const chipButtons = document.querySelectorAll(".chip-btn");
const juiceProduct = document.querySelector(".juice-product");
const shakeProduct = document.querySelector(".shake-product");

export default function updateProductsView(activeProduct) {
  if (activeProduct === "all" || activeProduct === "add-on") {
    juiceProduct.classList.remove("hidden");
    shakeProduct.classList.remove("hidden");
  } else if (activeProduct === "juice") {
    juiceProduct.classList.remove("hidden");
    shakeProduct.classList.add("hidden");
  } else {
    juiceProduct.classList.add("hidden");
    shakeProduct.classList.remove("hidden");
  }
}

export function productFilter(activeProduct) {
  chipButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      chipButtons.forEach((b) => {
        b.classList.remove("is-active");
      });

      btn.classList.add("is-active");

      activeProduct = btn.dataset.tab;
      updateProductsView(activeProduct);
    });
  });
}
