document.addEventListener('DOMContentLoaded',function(){
const btn=document.getElementById("btn");
const ruta=document.getElementById("ruta");
 const audio = new Audio("vine.mp3");


btn.addEventListener('click', function(){
  audio.play();
  ruta.classList.add("synlig");
  ruta.classList.remove("osynlig");
  console.log("Ruta synlig")
  btn.classList.remove("synlig");
  btn.classList.add("osynlig");
  console.log("Knapp osynlig")
});

ruta.addEventListener('click', function(){
  ruta.classList.add("osynlig");
  ruta.classList.remove("synlig");
  btn.classList.remove("osynlig");
  btn.classList.add("synlig");

});



});