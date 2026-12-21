// Color mode follows the js_behaviour_demo.

let colorModeButton = document.querySelector("#color-mode-button");
let pageBody = document.querySelector("body");

function toggleColorMode() {
  pageBody.classList.toggle("dark-mode");

  if (pageBody.classList.contains("dark-mode")) {
    colorModeButton.textContent = "Light Mode";
  } else {
    colorModeButton.textContent = "Dark Mode";
  }
}

colorModeButton.addEventListener("click", toggleColorMode);

let moreButtons = document.querySelectorAll(".more-button");

function showDetails(event) {
  let button = event.target;
  let details = document.getElementById(button.getAttribute("aria-controls"));

  details.hidden = !details.hidden;
  button.setAttribute("aria-expanded", !details.hidden);

  if (details.hidden) {
    button.textContent = "Show More";
  } else {
    button.textContent = "Show Less";
  }
}

for (let i = 0; i < moreButtons.length; i++) {
  moreButtons[i].addEventListener("click", showDetails);
}
