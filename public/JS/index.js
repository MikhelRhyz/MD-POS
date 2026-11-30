import updateView from "./posTabs.js";
import { tabBtnClicked } from "./posTabs.js";
import updateProductsView from "./productFilter.js";
import { productFilter } from "./productFilter.js";

let activeTab = "pos-register";
let activeProduct = "all";

updateView(activeTab);
updateProductsView(activeProduct);

tabBtnClicked(activeTab);
productFilter(activeProduct);
