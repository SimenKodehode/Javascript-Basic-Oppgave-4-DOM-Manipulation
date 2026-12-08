// Army list builder for the tabletop game Warhammer 40K
// The user can add/remove units from a preselected roster
//A running tally keeps track of the total points cost and
// warns the user when the total exceeds the amount they put as their max point limit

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

maxPointsLimit.addEventListener("input", renderArmy); //event listener that triggers when the point total changes

// function that adds up total point cost of your army list
function calculateTotalPoints() {
  let totalPoints = 0;
  // Loop that adds up the points
  for (let i = 0; i < armyList.length; i++) {
    totalPoints += armyList[i].points;
  }
  return totalPoints;
}

// Function that rebuilds the army list, the total points and warning
function renderArmy() {
  yourListEl.innerHTML = ""; // clears old list so we dont get duplicates
  // Loop that builds the army list
  for (let i = 0; i < armyList.length; i++) {
    const li = document.createElement("li");
    li.textContent = `${armyList[i].name} - ${armyList[i].points} pts`;

    const btn = document.createElement("button"); //creates the "remove" button
    btn.textContent = "remove";

    li.appendChild(btn); //appends the button to the li
    yourListEl.appendChild(li); //appends the li to the list

    // event listener for removing units that triggers when you click the remove button
    btn.addEventListener("click", function () {
      armyList.splice(i, 1);
      renderArmy();
    });
  }
  totalPointsEl.textContent = calculateTotalPoints();

  // IF ELSE check for if the list is over the max allocated points and changes the points text to red
  const limit = Number(maxPointsLimit.value);
  if (limit < calculateTotalPoints() && limit > 0) {
    totalPointsEl.style.color = "#ff0000";
  } else {
    totalPointsEl.style.color = "";
  }
}

//Loop that builds the available units list
for (let i = 0; i < units.length; i++) {
  const li = document.createElement("li");
  li.textContent = `${units[i].name} - ${units[i].points} pts `;

  const btn = document.createElement("button"); //creates the "add" button on the available units list
  btn.textContent = "add";

  li.appendChild(btn); //appends the button to the li
  list.appendChild(li); //appends the li to the list

  // event listener for adding units that triggers if you click the add button
  btn.addEventListener("click", function () {
    armyList.push(units[i]);
    renderArmy();
  });
}
