const units = [
  { name: "devilfish", points: 95 },
  { name: "twin lance", points: 185 },
  { name: "commander farsight", points: 70 },
  { name: "breacher team", points: 110 },
  { name: "crisis battlesuits x3", points: 195 },
  { name: "stealth battlesuits x5", points: 100 },
  { name: "broadside battlesuit", points: 75 },
  { name: "ghostkeel battlesuit", points: 170 },
];

let armyList = [];

const yourListEl = document.getElementById("your-list");
const totalPointsEl = document.getElementById("total-points");
const list = document.getElementById("roster");

function renderArmy() {
  yourListEl.innerHTML = "";
}

for (let i = 0; i < units.length; i++) {
  const li = document.createElement("li");
  li.textContent = `${units[i].name} ${units[i].points} pts `;

  const btn = document.createElement("button");
  btn.textContent = "add";

  li.appendChild(btn);
  list.appendChild(li);

  btn.addEventListener("click", function () {
    armyList.push(units[i]);
    console.log(armyList);
  });
}
