setTimeout(()=>{
document.getElementById("loading").style.display="none"
document.getElementById("app").style.display="block"
},3000)

function next(){
document.getElementById("music").play()
document.getElementById("text").innerHTML =
"Aku bersyukur kamu hadir di hidupku ❤️"
}

function prev(){
document.getElementById("text").innerHTML =
"Aku punya sesuatu untuk kamu..."
}

/* animasi hati */

setInterval(()=>{
let heart = document.createElement("div")
heart.className="heart"
heart.innerHTML="❤️"
heart.style.left=Math.random()*100+"vw"
heart.style.fontSize=(Math.random()*20+10)+"px"

document.body.appendChild(heart)

setTimeout(()=>{
heart.remove()
},6000)

},500)