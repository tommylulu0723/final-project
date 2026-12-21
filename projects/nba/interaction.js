let capMessage = document.getElementById("cap-message");
let keyPoint = document.querySelector("#key-point");
let buttons = document.querySelectorAll(".interactive-btn");

let facts = [
  "The NBA has a soft cap. Teams can go over it when they qualify for an exception.",
  "The luxury tax line is higher than the salary cap. A team can be over the cap and still pay no luxury tax.",
  "Bird rights can help a team re-sign its own free agent when the team is over the cap.",
  "First-round draft picks sign rookie-scale contracts, which helps teams plan their payroll."
];
let factNumber = 0;

function showCapFact() {
  capMessage.textContent = facts[factNumber];
  factNumber++;
  if (factNumber >= facts.length) {
    factNumber = 0;
  }
}

function highlightPoint() {
  let highlighted = keyPoint.classList.toggle("point-highlight");
  document.getElementById("style-button").setAttribute("aria-pressed", highlighted);
}

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function (event) {
    if (event.currentTarget.id === "fact-button") {
      showCapFact();
    }
    if (event.currentTarget.id === "style-button") {
      highlightPoint();
    }
  });
}
