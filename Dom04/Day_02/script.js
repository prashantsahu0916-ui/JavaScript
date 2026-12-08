// ============================================================
// IPL GUESS GAME - JS SHORT NOTES
// Kaam: Change dabao -> random team dikhegi,
// Confirm dabao -> sahi hai to jeet, galat hai to haar.
// Winner: RCB (arr[1]) - 2025 IPL winner
// ============================================================

// STEP 1: TEAMS KA DATA
// arr = 8 teams ki list, har team ek object hai
// Har object mein 3 cheezein hain:
// team = team ka naam, primaryColor / secondaryColor = uske rang
// arr[0] = CSK, arr[1] = RCB, arr[2] = KKR ... aise hi
// NOTE: arr[1] hi winner hai, isliye arr ka order mat badalna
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

// STEP 2: ELEMENT DHOONDHNA
// getElementById = id se element dhoondho
// querySelector = pehla matching element dhoondho
// btn2 = Change button, btn1 = Confirm button
// b1 = box ke andar team ka naam dikhane wala h1 (#team)
// main = poora page, box = rang wala dabba (#box1)
// NOTE: btn1 ki id "btn1" hi honi chahiye, "btn2" likh di to
// Confirm button dead ho jayega, dono ek hi button ko pakdenge
var btn2 = document.getElementById("btn2");
var btn1 = document.getElementById("btn1");
var b1 = document.getElementById("team");
var main = document.querySelector("main");
var box = document.getElementById("box1");

// STEP 3: CHANGE KO BAHAR BANAO
// change = abhi dikh rahi team, shuru mein null = koi team nahi
// Ye dono listener ke BAHAR banana zaroori hai
// Agar Change ke andar banate, to Confirm ko dikhta hi nahi,
// scope ka rule hai: function ke andar ki cheez bahar nahi dikhti
var change = null;

// STEP 4: RESULT WALA H1 EK BAAR HI BANAO
// createElement = naya element banao, appendChild = page mein lagao
// Ye listener ke BAHAR ek baar hi banega
// Agar Confirm ke andar banate, to har Confirm par naya h1 banta,
// purane pile up hote jate, page bhar jata
var result = document.createElement("h1");

// STEP 5: RESULT KI POSITION THEEK KARO
// position: absolute = main ke andar apni marzi ki jagah par rakho
// top: 68% = box ke neeche, buttons (80%) ke upar, beech ki jagah
// left: 50% + translate(-50%, -50%) = bilkul center mein lao
// fontSize: 40px = main wale h1 ka 70px bahut bada tha
// width: 100% + textAlign: center = lamba message bhi center mein
// zIndex: 10 = sabse upar dikhega, kisi ke peeche nahi chhupega
result.style.position = "absolute";
result.style.top = "10%";
result.style.left = "50%";
result.style.transform = "translate(-50%, -50%)";
result.style.fontSize = "40px";
result.style.width = "100%";
result.style.textAlign = "center";
result.style.zIndex = "10";
main.appendChild(result);

// STEP 6: CHANGE BUTTON - RANDOM TEAM DIKHAO
// addEventListener('click') = button dabane ka intezaar karo
// Math.random() = 0 se 1 ke beech random number
// Math.random() * arr.length = 0 se 8 ke beech
// Math.floor() = decimal hatakar poora number banao, jaise 5.7 -> 5
// arr[5] = us number wali team mil jayegi
btn2.addEventListener("click", function () {
  // Pehle purana result khaali kar do
  // Nahi to "You are wrong" Change dabane ke baad bhi dikhta rahega,
  // bina Confirm kare. Result sirf Confirm ke baad dikhna chahiye.
  result.innerHTML = "";
  change = arr[Math.floor(Math.random() * arr.length)];
  // Team ka naam box mein dikhao
  b1.innerHTML = change.team;
  // Box ka background team ke dono rang se gradient banao
  // ` ` wale backtick mein ${ } se variable ki value aati hai
  box.style.background = `linear-gradient(to right, ${change.primaryColor}, ${change.secondaryColor})`;
  // Poore page ka background team ke primary rang se bhar do
  main.style.backgroundColor = change.primaryColor;
});

// STEP 7: WINNER TAY KARO
// winner = arr[1] = RCB, 2025 ka IPL winner
// Ye Change ke baad banana hai, kyunki winner fixed hai,
// random nahi hai
var winner = arr[1];

// STEP 8: CONFIRM BUTTON - SAHI YA GALAT CHECK KARO
btn1.addEventListener("click", function () {
  // NULL CHECK - sabse pehle ye check karo
  // Agar Change dabaye bina Confirm dabaya, to change abhi null hai
  // Tab "You are wrong" mat dikhao, "Pehle Change dabao" dikhao
  // return = yahin ruk jao, aage ka code mat chalao
  if (change === null) {
    result.innerHTML = "Pehle Change dabao";
    return;
  }

  // WINNER CHECK - == se object ka reference milta hai
  // change arr se hi aaya hai, to RCB aane par winner == change true hoga
  // Kyunki dono ek hi object ko pakad rahe hain, naam milana nahi hai
  if (winner == change) {
    result.innerHTML = "Congratulations 🏆🏆 You win";
    // Jeetne ke baad dono button band kar do, game yahin rukega
    // pointerEvents: none = mouse se button dabega hi nahi
    // NOTE: Dobara khelne ke liye abhi koi Play Again nahi hai,
    // jeetne ke baad page refresh karna padega
    btn2.style.pointerEvents = "none";
    btn1.style.pointerEvents = "none";
  } else {
    // Galat hai to sirf isi ek result jagah ka text badlo,
    // naya h1 mat banao
    result.innerHTML = "You are wrong 😒😒";
  }
});

// ============================================================
// POORA TIMELINE - YAAD RAKHNE KE LIYE
// Page kholo      : Result khaali, change = null, team = ***
// Confirm pehle   : "Pehle Change dabao" dikhega
// Change dabao    : Purana result gayab, random team + uske rang
// Confirm, RCB    : "Congratulations 🏆🏆 You win", dono button band
// Confirm, aur    : "You are wrong", Change dabate hi gayab
// ------------------------------------------------------------
// 3 GOLDEN RULES
// 1. change ko dono listener ke BAHAR banao - scope ka rule
// 2. Result ke liye ek hi jagah rakho - har baar naya element mat banao
// 3. Pehle null check karo, phir winner check karo - order matter karta hai
// NOTE: Ye game abhi lottery hai, guess nahi hai - user team choose
// nahi karta, random team aati hai. Asli guess ke liye user ko
// pehle team chunni hogi, ye agla step hai.
// ============================================================
