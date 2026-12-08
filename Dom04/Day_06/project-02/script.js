var h2 = document.querySelector("h2");
var addfriend= document.querySelector("#add");
var remover = document.querySelector("#remove");
 addfriend.addEventListener("click", function(){
    h2.innerHTML = "Friends";
    h2.style.color = "green";
})
remover.addEventListener("click",function(){
    h2.innerHTML= "Stranger";
    h2.style.color= "red";

})
