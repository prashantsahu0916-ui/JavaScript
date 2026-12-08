console.log("Hello World !");
// a= 12; it is a bag in js never use it
var a; //delcare
var a = 12; //declare and initialize
// whenever we use var
// window mein add karta hai
//always function scoped hota hai
// aap firse declar kar sakte ho and error nahi aayega same name se bhi
// same as var but it gives error when we declar agian with same name that by we use let
let a = 12;
const a = 12; // we have to initilize we any value and we can't change its value further
// scop (global , block , functional)
// without braces(block ) it is global use anyware
// block inside block use only within block
// funtional use in funtion use in anyware in fuction
// reassignment , redeclaration
// reassigment -> reassign value again
// redeclare allow for var we can redeclare with same name agian
// temporal Dead Zone (tdz) ->
/*  console.log(a)
     let a = 2;
     error will come referance error  can't acces before inilization // js knows a is exist in code 
     tdz -> utna area jitne main js ko pata to hai variable exist karta hai par wo apko vlue acees nai
     kar sakte          */
// Hoisting impace per type ->
// hoisting ek varuable ko jab js me bnate hai to wo variable do hisso me toot jata hai and uska declare
// part upar chala jaata hai and uska initialization part neeche reh jata hai
/* 
    var a = undefined;
    console.log(a);
    var a = 12; 
    no erro,  massge  undefined
    var -> hoist - undefined 
    let - hoist - no value error 
    cost - hoist - no value error  

     var me tdz nahi hota 
     console.log(a);
     var a = 12; 
     messge undefined  - defult hoist 

     var x =1;  // global 
     {
      var x = 23; // global reinlize value but in let , inside and outside same value 

      }
   let a = 10; // global 
   {
   let a = 20; 
   insie value hogi 20 outsie 10 
   }
   

*/
