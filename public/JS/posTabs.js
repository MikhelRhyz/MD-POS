const posRegisterView = document.querySelector(".pos-register-view");
const tabButtons = document.querySelectorAll(".pos-tab-btn");
const dashboardView = document.querySelector(".dashboard-view");
const productCostView = document.querySelector(".product-cost-view");

export default function updateView(activeTab) {
  if (posRegisterView) {
    posRegisterView.hidden = activeTab !== "pos-register";
  }

  if (dashboardView) {
    dashboardView.hidden = activeTab !== "dashboard";
  }

  if (productCostView) {
    productCostView.hidden = activeTab !== "stock-costs";
  }
}

export function tabBtnClicked(activeTab) {
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => {
        b.classList.remove("is-active");
      });

      btn.classList.add("is-active");

      activeTab = btn.dataset.tab;
      updateView(activeTab);

      fetch("api/active-tab", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({ activeTab }),
      });
      console.log(activeTab);
    });
  });
}
