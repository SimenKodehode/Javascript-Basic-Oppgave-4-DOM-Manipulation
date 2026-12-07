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

let armylist = [];

const list = document.getElementById("my-units");

for (let i = 0; i < units.length; i++) {
  const li = document.createElement("li");
  li.textContent = `${units[i].name}  ${units[i].points} `;
  list.appendChild(li);
}
