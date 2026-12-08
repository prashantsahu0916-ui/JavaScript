// ============================================================
// HEART CARD - JS SHORT NOTES
// Kaam: Photo par double-click karo -> heart pop hoga,
// upar udega, gayab hoga, phir reset ho jayega.
// ============================================================

// STEP 1: ELEMENT DHOONDHNA
// querySelector = page mein pehla matching element dhoondho
// 'img' = photo, '.card i' = card ke andar wala heart icon
// NOTE: '#love' mat likhna - HTML mein id="love" hai hi nahi,
// heart par sirf class hai, isliye '.card i' use karo
var img = document.querySelector("img");
var love = document.querySelector(".card i");

// STEP 2: EVENT SUNNA
// addEventListener = is element par nazar rakho
// 'dblclick' = mouse se 2 baar jaldi-jaldi click
// () => { } = double-click hote hi ye kaam chalao
img.addEventListener("dblclick", () => {
  // STEP 3: HEART DIKHANA (0ms)
  // .style = JS se CSS badlo
  // opacity: 0 = gayab, 1 = poora dikhega
  // transform: translate = hilana, scale = size, rotate = ghumana
  // translate(-50%, -50%) = bilkul center mein lao
  // scale(1.2) = size se 20% bada (CSS mein scale(0) tha = chhupa)
  // rotate(0deg) = seedha karo (CSS mein -60deg tedha tha)
  // CSS mein transition: 0.4s hai, isliye badlav dheere-dheere hoga
  love.style.opacity = 1;
  love.style.transform = "translate(-50%, -50%) scale(1.2) rotate(0deg)";

  // STEP 4: HEART KO UPAR UDAO (800ms baad)
  // setTimeout = ye kaam abhi mat karo, itne ms baad karo
  // 800ms = 0.8 second baad
  // translate(-50%, -300%) = heart bahut upar chala jayega
  // rotate(60deg) = udte hue tedha ho jayega
  setTimeout(function () {
    love.style.transform = "translate(-50%, -300%) scale(1.2) rotate(60deg)";
  }, 800);

  // STEP 5: HEART GAYAB KARO (1000ms baad)
  // opacity = 0, matlab upar jate-jate heart gayab ho jayega
  setTimeout(function () {
    love.style.opacity = 0;
  }, 1000);

  // STEP 6: RESET KARO (1200ms baad)
  // Heart ko pehli wali chhupi position par wapas lao
  // scale(0) + rotate(-60deg) = wahi CSS wali starting position
  // Taaki agli baar double-click par phir se dikh sake
  setTimeout(function () {
    love.style.transform = "translate(-50%, -50%) scale(0) rotate(-60deg)";
  }, 1200);
});

// ============================================================
// POORA TIMELINE - YAAD RAKHNE KE LIYE
// 0ms    : Heart dikhta hai, bada aur seedha hota hai
// 800ms  : Heart upar udne lagta hai
// 1000ms : Heart gayab ho jata hai
// 1200ms : Heart reset, agle double-click ke liye taiyaar
// ------------------------------------------------------------
// 3 GOLDEN RULES
// 1. querySelector = dhoondhna
// 2. addEventListener = intezaar karna
// 3. style + setTimeout = samay par CSS badalna
// NOTE: JS khud animate nahi karta, wo sirf CSS value badalta hai.
// Animate karna CSS ke 'transition' ka kaam hai.
// CSS FIX YAAD RAKHO: .card mein 'position: relative' zaroor
// likhna, warna heart card ke center mein nahi, screen ke
// center mein aayega.
// ============================================================
