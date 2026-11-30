import updateView from "./posTabs.js";
import { tabBtnClicked } from "./posTabs.js";

let activeTab = "pos-register";
let activeProduct = "all";
const chipButtons = document.querySelectorAll(".chip-btn");
const juiceProduct = document.querySelector(".juice-product");
const shakeProduct = document.querySelector(".shake-product");

updateView(activeTab);
updateProductsView();

tabBtnClicked(activeTab);

function updateProductsView() {
  if (activeProduct === "all" || activeProduct === "add-on") {
    juiceProduct.classList.remove("hidden");
    shakeProduct.classList.remove("hidden");
  } else if (activeProduct === "juice") {
    juiceProduct.classList.remove("hidden");
    shakeProduct.classList.add("hidden");
  } else{
    juiceProduct.classList.add("hidden");
    shakeProduct.classList.remove("hidden");
  }
}

chipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    chipButtons.forEach((b) => {
      b.classList.remove("is-active");
    });

    btn.classList.add("is-active");

    activeProduct = btn.dataset.tab;
    updateProductsView();
  });
});
