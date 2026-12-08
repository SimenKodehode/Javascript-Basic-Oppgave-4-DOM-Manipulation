const units = [
  // array containing all the units
  { name: "Devilfish", points: 95 },
  { name: "Twin lance", points: 185 },
  { name: "Commander Farsight", points: 70 },
  { name: "Breacher team", points: 110 },
  { name: "Crisis battlesuits x3", points: 195 },
  { name: "Stealth battlesuits x5", points: 100 },
  { name: "Broadside battlesuit", points: 75 },
  { name: "Ghostkeel battlesuit", points: 170 },
];
// empty array we fill when building our list
let armyList = [];

const yourListEl = document.getElementById("your-list");
const totalPointsEl = document.getElementById("total-points");
const list = document.getElementById("roster");
const maxPointsLimit = document.getElementById("points-limit");

maxPointsLimit.addEventListener("input", renderArmy); //event listener that checks if your over your max point limit

// function for checking total points
function calculateTotalPoints() {
  let totalPoints = 0;
  // Loop to check how many points total you army costs
  for (let i = 0; i < armyList.length; i++) {
    totalPoints += armyList[i].points;
  }
  return totalPoints;
}
// Loop that builds the list in the your army list
function renderArmy() {
  yourListEl.innerHTML = "";
  for (let i = 0; i < armyList.length; i++) {
    const li = document.createElement("li");
    li.textContent = `${armyList[i].name} - ${armyList[i].points} pts`;

    const btn = document.createElement("button"); //creates the remove bitton
    btn.textContent = "remove";

    li.appendChild(btn); //appends the button to the html
    yourListEl.appendChild(li); //appends the list to the html

    // event listener for checking if you click the remove button
    btn.addEventListener("click", function () {
      armyList.splice(i, 1);
      renderArmy();
    });
  }
  totalPointsEl.textContent = calculateTotalPoints();

  // IF ELSE check for if the list is over the max allocated points and changes the points text to red
  const limit = Number(maxPointsLimit.value);
  if (limit < calculateTotalPoints() && limit > 0) {
    totalPointsEl.style.color = "red";
  } else {
    totalPointsEl.style.color = "";
  }
}

//Loop that builds the avalable units list
for (let i = 0; i < units.length; i++) {
  const li = document.createElement("li");
  li.textContent = `${units[i].name} - ${units[i].points} pts `;

  const btn = document.createElement("button"); //creates the "add" button on the avalable units list
  btn.textContent = "add";

  li.appendChild(btn); //appends the button to the html
  list.appendChild(li); //appends the list to the html

  // event listener that checks if you click the add button
  btn.addEventListener("click", function () {
    armyList.push(units[i]);
    renderArmy();
  });
}
