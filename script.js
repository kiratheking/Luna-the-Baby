// Helpers
const $ = (id) => document.getElementById(id);
const showPage = (n) => {
  ["page1","page2","page3"].forEach(p => $(p).classList.remove("active"));
  $(`page${n}`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
};
// Floating hearts
const heartsLayer = $("hearts-layer");
function spawnHeart(){
  const h = document.createElement("div");
  h.className = "heart";
  const hearts = ["💗","💖","💘","💕","❤️","💞"];
  h.textContent = hearts[Math.floor(Math.random()*hearts.length)];

  const left = Math.random()*100;
  const size = 14 + Math.random()*22;
  const dur = 3.5 + Math.random()*3.5;
  const drift = (Math.random()*120 - 60).toFixed(0) + "px";

  h.style.left = left + "vw";
  h.style.fontSize = size + "px";
  h.style.animationDuration = dur + "s";
  h.style.setProperty("--drift", drift);

  heartsLayer.appendChild(h);
  setTimeout(() => h.remove(), dur*1000 + 200);
}
setInterval(spawnHeart, 180);

// PAGE 1: No begs forever + Yes grows bigger
const yesBtn = $("yesBtn");
const noBtn  = $("noBtn");
const begText = $("begText");

let noCount = 0;
let yesScale = 1;

const begLines = [
  "pls pls pls say yes 😭",
  "babe… don’t do me like that 🥺",
  "i’ll be the best valentine ever 😔",
  "okay i’m literally on my knees rn 🙇‍♂️",
  "i’ll buy u snacks… okay? 🍫",
  "bro… i made a whole website… 💀",
  "one YES = unlimited love 💞",
  "NO is not an option 😌",
  "plssss my love 🥹"
];

noBtn.addEventListener("click", () => {
  noCount++;
  begText.textContent = begLines[noCount % begLines.length];

  yesScale += 0.08;
  yesBtn.style.transform = `scale(${yesScale})`;

  const x = (Math.random()*140 - 70).toFixed(0);
  const y = (Math.random()*60 - 30).toFixed(0);
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

const bgMusic = document.getElementById("bgMusic");
bgMusic.volume = 0.5;

yesBtn.addEventListener("click", async () => {
  try { await bgMusic.play(); } catch(e) { console.log(e); }
  showPage(2);
});



async function startMusic() {
  try {
    await bgMusic.play();
    console.log("Music playing ✅");
  } catch (e) {
    console.log("Music blocked ❌", e);
  }
}

yesBtn.addEventListener("click", () => {
  startMusic();
  showPage(2);
});





// PAGE 2: Blow candle -> bouquet rises
const blowBtn = $("blowBtn");
const bouquetImg = $("bouquetImg");
const afterGift = $("afterGift");
const toLetterBtn = $("toLetterBtn");

let blown = false;

blowBtn.addEventListener("click", () => {
  if (blown) return;
  blown = true;

  blowBtn.disabled = true;
  blowBtn.textContent = "Candle blown 😚";

  // bouquet rises from bottom
  bouquetImg.classList.remove("hidden");
  bouquetImg.classList.add("rise");

  // show message after bouquet finishes
  setTimeout(() => {
    afterGift.classList.remove("hidden");
  }, 2700);
});

toLetterBtn.addEventListener("click", () => showPage(3));

// Replay
$("replayBtn").addEventListener("click", () => {
  noCount = 0;
  yesScale = 1;
  begText.textContent = "";
  yesBtn.style.transform = "scale(1)";
  noBtn.style.transform = "translate(0,0)";

  blown = false;
  blowBtn.disabled = false;
  blowBtn.textContent = "Blow the Candle 🕯️";
  bouquetImg.classList.add("hidden");
  bouquetImg.classList.remove("rise");
  afterGift.classList.add("hidden");

  showPage(1);
});


