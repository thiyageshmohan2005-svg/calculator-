$(document).ready(function(){
 $('#btn').click(function(){
   // alert("na tha da leoo");
   $('.box').fadeToggle(1000);
 })  
 $('.box').mouseenter(function(){
    $(this).css("background-color","yellow");
 })

 $('.box').mouseleave(function(){
    $(this).css("background-color","pink");
 })
})