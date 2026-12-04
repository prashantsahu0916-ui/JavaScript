var arr = [
  {
    team: "CSK",
    primaryColor: "Yellow",
    secondaryColor: "Blue",
  },
  {
    team: "RCB",
    primaryColor: "Red",
    secondaryColor: "Blue",
  },
  {
    team: "KKR",
    primaryColor: "Purple",
    secondaryColor: "Gold",
  },
  {
    team: "MI",
    primaryColor: "Blue",
    secondaryColor: "white",
  },
  {
    team: "SRH",
    primaryColor: "Orange",
    secondaryColor: "Blue",
  },
  {
    team: "GT",
    primaryColor: "Blue",
    secondaryColor: "DarkGreen",
  },
  {
    team: "PBKS",
    primaryColor: "RED",
    secondaryColor: "PINK",
  },
  {
    team: "LSG",
    primaryColor: "red",
    secondaryColor: "Gold",
  },
];
var btn = document.getElementById("btn2");
var b1 = document.getElementById("team");
var main = document.getElementById("main");
btn.addEventListener("click", function () {
  var change = arr[Math.floor(Math.random() * arr.length)];
  b1.innerHTML = change.team;
  b1.style.background = `linear-gradient(to right, ${change.primaryColor}, ${change.secondaryColor})`;
});
