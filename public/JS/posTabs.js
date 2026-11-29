const posRegisterView = document.querySelector(".pos-register-view");
const tabButtons = document.querySelectorAll(".pos-tab-btn");

export default function updateView(activeTab) {
  if (posRegisterView) {
    posRegisterView.hidden = activeTab !== "pos-register";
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
