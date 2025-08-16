function showSetup() {
  document.querySelector('.splash').classList.add('hidden');
  document.querySelector('.setup').classList.remove('hidden');
}

function generateLink() {
  const sender = document.getElementById("sender").value;
  const crush = document.getElementById("crush").value;
  const msg = document.getElementById("message").value;
  const bgm = document.getElementById("bgm").value;

  const url = `${window.location.origin}${window.location.pathname}?from=${encodeURIComponent(sender)}&to=${encodeURIComponent(crush)}&msg=${encodeURIComponent(msg)}&bgm=${bgm}`;
  document.getElementById("linkResult").innerHTML = `<a href="${url}" target="_blank">${url}</a>`;
}

// Load confession if query params present
window.onload = () => {
  const params = new URLSearchParams(window.location.search);
  if(params.get("from")) {
    document.querySelector('.splash').classList.add('hidden');
    document.querySelector('.setup').classList.add('hidden');
    document.querySelector('.confession').classList.remove('hidden');

    document.getElementById("confessText").innerText = `Hey ${params.get("to")}, ${params.get("from")} has something to ask you 💌`;
    document.getElementById("confessMsg").innerText = params.get("msg");
    document.getElementById("bgmPlayer").src = params.get("bgm");
  }
}

function moveNo() {
  const noBtn = document.getElementById("noBtn");
  noBtn.style.position = "absolute";
  noBtn.style.top = Math.random() * window.innerHeight + "px";
  noBtn.style.left = Math.random() * window.innerWidth + "px";
}

function yesClicked() {
  document.getElementById("confession").classList.add("hidden");
  document.getElementById("celebration").classList.remove("hidden");
  heartRain();
}

function heartRain() {
  const canvas = document.getElementById("heartsCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const hearts = [];
  function Heart(x, y) {
    this.x = x; this.y = y;
    this.size = Math.random()*20+10;
    this.speed = Math.random()*2+1;
  }
  function drawHeart(h) {
    ctx.font = h.size+"px Arial";
    ctx.fillText("❤️", h.x, h.y);
  }
  function animate() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    hearts.forEach((h,i) => {
      h.y += h.speed;
      if(h.y > canvas.height) hearts.splice(i,1);
      drawHeart(h);
    });
    requestAnimationFrame(animate);
  }
  setInterval(()=> hearts.push(new Heart(Math.random()*canvas.width, 0)), 200);
  animate();
}

function showGames() {
  document.getElementById("celebration").classList.add("hidden");
  document.getElementById("games").classList.remove("hidden");
}

function loveCalc() {
  const n1 = document.getElementById("name1").value;
  const n2 = document.getElementById("name2").value;
  const percent = Math.floor(Math.random()*41)+60; // 60–100%
  document.getElementById("loveResult").innerText = `${n1} ❤️ ${n2} = ${percent}% Love!`;
}

function flames() {
  const flames = ["Friends","Love","Affection","Marriage","Enemies","Soulmates"];
  const res = flames[Math.floor(Math.random()*flames.length)];
  document.getElementById("flamesResult").innerText = "Your bond: " + res;
}