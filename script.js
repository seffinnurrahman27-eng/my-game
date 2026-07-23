/* 🐱 EMOJI TERBANG */
setInterval(()=>{
  const e = document.createElement("div");
  e.className = "float";

  const emojis = ["🐱","💗","🌸","✨"];
  e.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

  e.style.left = Math.random()*100 + "vw";
  e.style.fontSize = (20 + Math.random()*20) + "px";

  document.body.appendChild(e);
  setTimeout(()=>e.remove(),5000);
},400);


/* 🌸 BUNGA JATUH */
setInterval(()=>{
  const l = document.createElement("img");
  l.className = "lily";

  l.src = "https://cdn-icons-png.flaticon.com/512/766/766187.png";

  l.style.left = Math.random()*100 + "vw";
  l.style.animationDuration = (3 + Math.random()*5) + "s";

  document.body.appendChild(l);
  setTimeout(()=>l.remove(),8000);
},700);


/* 🎵 MUSIK */
const audio = new Audio("https://files.catbox.moe/3x0lpf.mp3");
audio.loop = true;

function toggleMusic(){
  const btn = document.getElementById("btnMusic");

  if(audio.paused){
    audio.play();
    btn.innerText = "Pause 🎵";
  }else{
    audio.pause();
    btn.innerText = "Play 🎵";
  }
}


/* 📸 FOTO MUNCUL */
function showPhoto(){
  const img = document.createElement("img");

  img.src = "https://i.pinimg.com/564x/8f/5a/6e/8f5a6e8c3f1c3b5f6b7d6d6a1c.jpg";
  img.style.position = "absolute";
  img.style.top = "20%";
  img.style.left = "50%";
  img.style.transform = "translateX(-50%)";
  img.style.width = "200px";
  img.style.borderRadius = "20px";
  img.style.boxShadow = "0 0 20px rgba(255,105,180,0.6)";
  img.style.animation = "fadeIn 2s";

  document.body.appendChild(img);
}


/* ✨ AUTO FOTO */
window.addEventListener("load", ()=>{
  setTimeout(showPhoto,2000);
});