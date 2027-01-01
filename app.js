// Yahan apne dost ka naam likho, jaise: const FRIEND_NAME = "Rahul";
const FRIEND_NAME = "Mere Dost";

// [mahina, 2026 mein kya hua, joke]
const MONTHS = [
  ["January", "India Open badminton mein ek bandar match dekhne pahunch gaya 🐒",
   "Bandar bina ticket andar, aur hum OTP, ID proof aur teen security check ke baad bhi line mein! Agle janam mein seedha VIP bandar banna hai."],
  ["February", "AI summit ke robot-dog vivaad ke baad \"Your 6 could be my 9\" viral hua 🤖",
   "Exam mein maine bhi yahi try kiya: \"Sir, aapka 6 mera 9 ho sakta hai.\" Sir bole, \"Beta, tumhara 9 bhi mera 0 hai.\""],
  ["March", "India ne New Zealand ko 96 run se harakar T20 World Cup jeeta 🏆",
   "Match ke baad har Indian expert ban gaya. Jo gali cricket mein 2 run nahi bana paata, woh bhi bol raha tha: \"Humne achha khela.\""],
  ["April", "Artemis II ke astronauts Chaand ka chakkar lagakar aaye 🌕",
   "Itni door jaakar bina utre wapas! Bilkul waise jaise hum mall jaate hain, sab dekhte hain aur kuch khareede bina laut aate hain."],
  ["May", "RCB ne lagataar doosri baar IPL jeeta ❤️",
   "\"Ee sala cup namde\" wale ab do-do cup lekar ghoom rahe hain. Memes banane wale bechare berozgaar ho gaye."],
  ["June", "Ravi Kishan ka dialogue \"Money follows my brother\" viral hua 💸",
   "Maine bhi kaafi wait kiya ki paisa peechhe aaye. Peechhe mudke dekha toh sirf EMI wale aa rahe the."],
  ["July", "Spain ne Argentina ko harakar FIFA World Cup jeeta ⚽",
   "Raat bhar jaagkar final dekha, ek hi goal hua, woh bhi extra time mein. Utni der mein toh mummy teen baar \"so jao\" bol chuki thi."],
  ["August", "\"Vaseline\" ko \"Baseline\" bolne wali reel viral hui 🧴",
   "Poora August sab \"Baseline\" bolte rahe. Dukaandaar ne bhi poochna band kar diya, seedha dabba pakda deta tha."],
  ["September", "Japan mein Asian Games, India ke 85 medals 🏅",
   "Khiladi medal laaye, aur hum sofe par lete \"remote dhoondhne\" mein gold ke daavedaar the."],
  ["October", "Poora internet GTA 6 ka intezaar kar raha tha ⏳",
   "\"GTA 6 se pehle humein yeh bhi mil gaya\" bolte bolte saal nikal gaya. Bas salary hike GTA 6 se pehle nahi mili."],
  ["November", "13 saal ke intezaar ke baad GTA 6 aa gaya 🎮",
   "Game aate hi dost aise gayab hue jaise udhaar maangne par hote hain. Ab milna ho toh Vice City mein hi milenge."],
  ["December", "Chennai ke Vandalur zoo se ek tiger nikal bhaaga 🐅 (baad mein pakda gaya)",
   "Tiger bhi bola, \"Saal khatam ho raha hai, thoda ghoom loon.\" Aur hum abhi tak Goa plan ke group mein \"dekhte hain\" par atke hain."]
];

const LUCKY = [
  "Is saal paisa bhi aayega aur chain ki neend bhi 💰", "Ek achanak wali khushkhabri tumhara intezaar kar rahi hai 📩",
  "Is saal Goa plan sach mein banega 🏖️", "Tumhari mehnat sabko dikhne wali hai 🌟",
  "Ek naya dost, ek nayi yaad 🤝", "Phone ki battery aur tumhara mood, dono full rahenge 🔋"
];
const CHALLENGES = [
  "Aaj kisi purane dost ko call karo.", "Ghar walon ko bina wajah thank you bolo.",
  "20 minute koi nayi skill seekho.", "Aaj kisi ek ko zor se hansao.",
  "Apni ek achievement likh kar rakho.", "Ek ghanta phone door rakho. Haan, ho sakta hai!"
];
const COLORS = ["#ffd166", "#ff6b8a", "#70e1ff", "#b99aff", "#8df0c8", "#ffad66"];

// [emoji, gift ka naam, wish]
const GIFTS = [
  ["😄", "Khushiyon ka dabba", "2027 mein itni hansi mile ki gaal dukhne lagein."],
  ["🏆", "Kamyaabi ki trophy", "Jis kaam mein haath daalo, usme jeet tumhari ho."],
  ["🤝", "Dosti ka bandhan", "Saal badle, shehar badle, par apni dosti kabhi na badle."],
  ["💰", "Barkat ki potli", "Jeb bhari rahe, dil bada rahe aur ghar mein barkat bani rahe."]
];
// [emoji, card ka naam, wish]
const WISHES = [
  ["🌅", "Nayi subah", "Har din ek naya mauka lekar aaye aur tum use khul kar jiyo."],
  ["✈️", "Safar", "Is saal naye sheher dekho aur yaadon se bhara bag lekar lauto."],
  ["🏡", "Parivaar", "Ghar mein hamesha pyaar, sukoon aur hansi ki awaaz goonjti rahe."],
  ["✨", "Jaadu", "Woh ek cheez jo tum chupke se maang rahe ho, is saal mil jaaye."]
];

const $ = id => document.getElementById(id);
const pick = list => list[Math.floor(Math.random() * list.length)];
document.querySelectorAll("[data-friend]").forEach(el => el.textContent = FRIEND_NAME);

// ---------- Sound ----------
let soundOn = true, audio = null;
function getAudio() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!audio && Ctx) audio = new Ctx();
  if (audio && audio.state === "suspended") audio.resume();
  return audio;
}
function boom() {
  const ctx = soundOn && getAudio();
  if (!ctx) return;
  const t = ctx.currentTime, len = Math.floor(ctx.sampleRate * 0.6);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
  src.buffer = buf; filter.type = "lowpass"; filter.frequency.value = 1800; gain.gain.value = 0.3;
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start(t);
}

// ---------- Fireworks ----------
const canvas = $("sky"), g = canvas.getContext("2d");
let sparks = [], frame = null, timers = [];
function resize() {
  const r = 1;
  canvas.width = innerWidth * r; canvas.height = innerHeight * r;
  g.setTransform(r, 0, 0, r, 0, 0);
}
function draw() {
  g.clearRect(0, 0, innerWidth, innerHeight);
  sparks = sparks.filter(p => p.life > 0);
  for (const p of sparks) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.035; p.vx *= 0.99; p.life--;
    g.globalAlpha = Math.max(0, p.life / 80);
    g.fillStyle = p.color;
    g.fillRect(p.x - 2, p.y - 2, 4, 4);
  }
  g.globalAlpha = 1;
  frame = sparks.length ? requestAnimationFrame(draw) : null;
}
function burst(x = innerWidth * (0.15 + Math.random() * 0.7), y = innerHeight * (0.12 + Math.random() * 0.4), color = pick(COLORS)) {
  for (let i = 0; i < 50; i++) {
    const a = Math.PI * 2 * i / 50, s = 1 + Math.random() * 4.5;
    sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 55 + Math.random() * 30, color: Math.random() > .2 ? color : "#fff4d2" });
  }
  if (!frame) draw();
  boom();
}
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

// ---------- Glowing stars ----------
document.querySelectorAll(".stars").forEach(layer => {
  for (let i = 0; i < 60; i++) {
    const star = document.createElement("i");
    const size = 3 + Math.random() * 4;
    star.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-delay:-${Math.random() * 5}s;animation-duration:${2 + Math.random() * 3}s`;
    if (i % 4 === 0) star.className = "tw";
    if (i % 12 === 0) { star.className = "big tw"; star.textContent = "✦"; star.style.width = star.style.height = "auto"; }
    layer.appendChild(star);
  }
  for (let i = 0; i < 2; i++) {
    const shooting = document.createElement("b");
    shooting.style.cssText = `top:${8 + i * 22}%;left:${20 + i * 30}%;animation-delay:${i * 3.5 + 1}s`;
    layer.appendChild(shooting);
  }
});

// ---------- Finale ke gifts aur cards ----------
function buildSurprises() {
  $("gifts").innerHTML = GIFTS.map(([icon, title, wish]) => `
    <button class="giftbox" aria-expanded="false" aria-label="Gift kholo">
      <span class="box"><span class="lid">🎀</span><span class="body"></span></span>
      <span class="prize"><i>${icon}</i><strong>${title}</strong><small>${wish}</small></span>
    </button>`).join("");
  $("wish-cards").innerHTML = WISHES.map(([icon, title, wish]) => `
    <button class="flip" aria-pressed="false"><span class="face front"><i>${icon}</i><strong>${title}</strong><small>Tap karo</small></span><span class="face back">${wish}</span></button>`).join("");
}

// ---------- 12 month show ----------
let index = 0, state = "ready"; // ready | launching | joke | finale
function render() {
  const [name, event, joke] = MONTHS[index];
  const finale = state === "finale";
  $("joke").hidden = state !== "joke";
  $("finale").hidden = !finale;
  $("dots").hidden = finale;
  $("prev").hidden = finale;
  $("prev").disabled = index === 0 || state === "launching";
  $("joke-month").textContent = name + " 2026";
  $("joke-event").textContent = event;
  // Joke ek ek shabd karke aata hai
  $("joke-text").innerHTML = joke.split(" ").map((word, i) => `<span style="animation-delay:${(1 + i * 0.07).toFixed(2)}s">${word}</span>`).join(" ");
  if (state === "joke") { const box = $("joke"); box.hidden = true; void box.offsetWidth; box.hidden = false; }
  $("show-title").textContent = finale ? "" : state === "ready" ? `${name} ka firework taiyaar hai!` : state === "launching" ? "3… 2… 1… upar dekho!" : `Firework ${index + 1} / 12`;
  $("action").disabled = state === "launching";
  $("action").textContent = finale ? "🔁 Dobara dekho" : state !== "joke" ? `${name} ka firework chhodo 🎆` : index === 11 ? "Grand finale ✨" : "Agla mahina →";
  $("dots").innerHTML = MONTHS.map((_, i) => `<span class="${i === index ? "now" : i < index ? "done" : ""}">${i + 1}</span>`).join("");
}
function launch() {
  state = "launching"; render();
  if (soundOn) getAudio();
  const color = COLORS[index % COLORS.length];
  later(() => burst(undefined, undefined, color), 300);
  later(() => burst(undefined, undefined, color), 600);
  later(() => { burst(undefined, undefined, color); state = "joke"; render(); }, 950);
}
function finale() {
  state = "finale"; buildSurprises(); render();
  $("show").scrollTop = 0;
  for (let i = 0; i < 16; i++) later(() => burst(), i * 380);
}
function openShow() {
  index = 0; state = "ready"; sparks = [];
  $("show").hidden = false;
  document.body.style.overflow = "hidden";
  document.body.classList.add("in-show");
  resize(); render();
  $("action").focus();
}
function closeShow() {
  if ($("show").hidden) return;
  $("show").hidden = true;
  document.body.style.overflow = "";
  document.body.classList.remove("in-show");
  clearTimers(); cancelAnimationFrame(frame); frame = null; sparks = [];
  $("start-show").focus();
}
$("start-show").onclick = openShow;
$("close-show").onclick = closeShow;
$("action").onclick = () => {
  clearTimers();
  if (state === "ready") return launch();
  if (state === "finale") { index = 0; state = "ready"; return render(); }
  if (index === 11) return finale();
  index++; launch();
};
$("prev").onclick = () => { clearTimers(); index--; state = "joke"; render(); };
$("sound").onclick = e => {
  soundOn = !soundOn;
  e.currentTarget.textContent = soundOn ? "🔊 Sound on" : "🔇 Sound off";
  e.currentTarget.setAttribute("aria-pressed", soundOn);
};
// Khaali aasman par tap karo toh extra firework
$("show").addEventListener("click", e => { if (!e.target.closest("button, .joke")) burst(e.clientX, e.clientY); });
addEventListener("keydown", e => { if (e.key === "Escape") closeShow(); });
addEventListener("resize", resize);

// ---------- Envelope, activities, cards ----------
document.body.style.overflow = "hidden";
$("open-envelope").onclick = () => {
  $("envelope").classList.add("gone");
  document.body.style.overflow = "";
};
$("lucky-btn").onclick = () => $("lucky-text").textContent = pick(LUCKY);
$("challenge-btn").onclick = () => $("challenge-text").textContent = pick(CHALLENGES);
// Saare flip cards aur gift boxes (baad mein bane hue bhi)
document.addEventListener("click", e => {
  const card = e.target.closest(".flip");
  if (card) card.setAttribute("aria-pressed", card.classList.toggle("on"));
  const gift = e.target.closest(".giftbox");
  if (gift && !gift.classList.contains("open")) {
    gift.classList.add("open");
    gift.setAttribute("aria-expanded", "true");
    gift.removeAttribute("aria-label");
    const r = gift.getBoundingClientRect();
    if (!$("show").hidden) burst(r.left + r.width / 2, r.top + r.height / 3);
  }
});

// ---------- Greeting card flip ----------
function flipCard(open) {
  const book = $("book");
  book.classList.remove("turning"); void book.offsetWidth; book.classList.add("turning");
  book.classList.toggle("flipped", open);
  $("cover").inert = open;
  $("inside").inert = !open;
}
$("flip-open").onclick = () => flipCard(true);
$("flip-back").onclick = () => flipCard(false);
$("save-goal").onclick = () => {
  const value = $("goal").value.trim();
  if (!value) return $("saved").textContent = "Pehle ek goal likho 🙂";
  try { localStorage.setItem("newYear2027Goal", value); $("saved").textContent = "Is device par save ho gaya ✨"; }
  catch (_) { $("saved").textContent = "Yeh browser save nahi kar pa raha."; }
};
try { $("goal").value = localStorage.getItem("newYear2027Goal") || ""; } catch (_) {}
