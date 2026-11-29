const tabButtons = document.querySelectorAll(".pos-tab-btn");
const posRegisterView = document.querySelector(".pos-register-view");
let activeTab = "pos-register";

function updateView() {
  if (posRegisterView) {
    posRegisterView.hidden = activeTab !== "pos-register";
  }
}

updateView();

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("is-active");
    });

    btn.classList.add("is-active");

    activeTab = btn.dataset.tab;
    updateView();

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
