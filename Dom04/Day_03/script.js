var btn = document.querySelector("#btn2");
 var main = document.querySelector("main");
btn.addEventListener("click", function () {
    var x = Math.random() * 100;
    var y = Math.random() * 100;
    var c1 = Math.floor(Math.random() * 256); 
    var c2 = Math.floor(Math.random() * 256);
    var c3 = Math.floor(Math.random() * 256);
    var r = Math.floor(Math.random() * 360);
  var div = document.createElement("div");
  div.style.width = "100px";
  div.style.height = "100px";
  div.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;
  div.style.position = "absolute";
  div.style.transform = `rotate(${r}deg)`;
  div.style.left = x + '%';
  div.style.top = y + '%';
 main.appendChild(div);
})