// ===== Datos demo =====
const IMAGES = [
{
    id: 1,
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=",
    tag: "preparacion",
    time: "19:05",
},
{
    id: 2,
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=",
    tag: "recepcion",
    time: "20:12",
},
{
    id: 3,
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=",
    tag: "baile",
    time: "21:00",
},
{
    id: 4,
    src: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=",
    tag: "amigos",
    time: "22:00",
},
{
    id: 5,
    src: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=",
    tag: "after",
    time: "23:30",
},
];

const TIMELINE = [
{
    tag: "Preparación",
    time: "4:00 PM",
    media: [
    { type: "img", src: "https://source.unsplash.com/200x120/?makeup" },
    { type: "img", src: "https://source.unsplash.com/200x120/?dress" },
    {
        type: "video",
        src: "https://www.w3schools.com/html/mov_bbb.mp4",
    },
    ],
},
{
    tag: "Entrada",
    time: "6:00 PM",
    media: [
    { type: "img", src: "https://source.unsplash.com/200x120/?car" },
    {
        type: "img",
        src: "https://source.unsplash.com/200x120/?redcarpet",
    },
    ],
},
{
    tag: "Vals",
    time: "7:00 PM",
    media: [
    { type: "img", src: "https://source.unsplash.com/200x120/?dance" },
    { type: "img", src: "https://source.unsplash.com/200x120/?couple" },
    { type: "img", src: "https://source.unsplash.com/200x120/?party" },
    ],
},
];

// ===== Helpers & initialization =====
const gallery = document.getElementById("gallery");
const timeline = document.getElementById("timeline");
const dedications = document.getElementById("dedications");
const topMoments = document.getElementById("topMoments");
const activeCount = document.getElementById("activeCount");

function renderGallery() {
gallery.innerHTML = "";
IMAGES.forEach((img) => {
    const t = document.createElement("div");
    t.className = "tile";
    t.style.backgroundImage = `url(${img.src})`;
    t.innerHTML = `<div class='meta'>${img.tag} • ${img.time} <span style='float:right' class='muted'>❤ <span data-id='${img.id}' class='likes'>0</span></span></div>`;
    t.onclick = () => openStory(img);
    gallery.appendChild(t);
});
}

function renderTimeline() {
timeline.innerHTML = "";
IMAGES.forEach((img) => {
    const ev = document.createElement("div");
    ev.className = "event";
    ev.innerHTML = `
<div class='dot'></div>
<div class='bubble'>
<strong>${img.tag}</strong>
<div class='muted'>${img.time}</div>
<div style='margin-top:10px'>
    <img src='${img.src}' style='width:160px;height:90px;object-fit:cover;border-radius:10px;box-shadow:0 4px 10px rgba(0,0,0,0.5)'/>
</div>
</div>`;
    timeline.appendChild(ev);
});
}

function renderDedications() {
dedications.innerHTML = "";
const demos = [
    { text: "Feliz 15, que cumplas muchos sueños ❤️" },
    { text: "Siempre estaré para ti. Te amo." },
    { text: "Tu abuela: orgullosa siempre" },
    { text: "Gracias por invitarme, la pasé increíble 🎉" },
    { text: "Eres la luz de la familia ✨ sigue brillando" },
    { text: "Que todos tus deseos se hagan realidad 💕" },
];
demos.forEach((d) => {
    const c = document.createElement("div");
    c.className = "ded-card";
    c.innerHTML = `
<div style='font-weight:700'>${d.text
.split(" ")
.slice(0, 5)
.join(" ")}...</div>
<div class='muted' style='font-size:13px'>Pulsa para ver</div>`;
    c.onclick = () => alert(d.text);
    dedications.appendChild(c);
});
}

function renderTopMoments() {
topMoments.innerHTML = `
<div class="top-intro">✨ Elige tus momentos favoritos votando. ¡Los más votados se destacarán al final del evento!</div>
`;
IMAGES.forEach((img) => {
    const card = document.createElement("div");
    card.className = "vote-card";
    card.innerHTML = `
<div class="thumb" style="background-image:url(${img.src})"></div>
<div class="bottom">
<div class='muted'>${img.tag}</div>
<div class='vote'>
    <button class='btn' data-vote='${img.id}'>👍</button>
    <div id='score-${img.id}' style="margin-left:6px">0</div>
</div>
</div>`;
    topMoments.appendChild(card);
});
}

// ===== story modal =====
const storiesModal = document.getElementById("storiesModal");
function openStory(img) {
document.getElementById("storyImg").src = img.src;
storiesModal.classList.add("active");
}
document.getElementById("openStories").onclick = () =>
storiesModal.classList.add("active");
document.getElementById("closeStories").onclick = () =>
storiesModal.classList.remove("active");

// ===== QR generation (Google Charts quick) =====
document.getElementById("showQR").onclick = () => {
const url = encodeURIComponent(location.href + "?evento=valentina15");
const qr = `https://chart.googleapis.com/chart?cht=qr&chs=300x300&chl=${url}`;
document.getElementById("qrImg").src = qr;
document.getElementById("qrModal").style.display = "flex";
};

// ===== Theme changer (simula adaptacion al color del vestido) =====
const themeBtn = document.getElementById("themeBtn");
themeBtn.onclick = () => {
// cicla entre palettes
const palettes = [
    { name: "Rosado", c: "#e56aa6", c2: "#ffd3e8" },
    { name: "Lavanda", c: "#8b5cf6", c2: "#e9d5ff" },
    { name: "Dorado", c: "#d4a017", c2: "#fff0c9" },
    { name: "Azul", c: "#4f46e5", c2: "#dbeafe" },
];
const cur =
    document.documentElement.style.getPropertyValue("--accent") ||
    getComputedStyle(document.documentElement).getPropertyValue(
    "--accent"
    );
let idx = palettes.findIndex((p) => p.c === cur.trim());
idx = (idx + 1) % palettes.length;
document.documentElement.style.setProperty("--accent", palettes[idx].c);
document.documentElement.style.setProperty(
    "--accent-2",
    palettes[idx].c2
);
document.getElementById("colorChip").innerText =
    "Tema: " + palettes[idx].name;
};

// ===== Simple interactivity =====
document.addEventListener("DOMContentLoaded", () => {
renderGallery();
renderTimeline();
renderDedications();
renderTopMoments();
activeCount.innerText = Math.floor(Math.random() * 48) + 2;
});

// voting
document.body.addEventListener("click", (e) => {
if (e.target.dataset && e.target.dataset.vote) {
    const id = e.target.dataset.vote;
    const el = document.getElementById("score-" + id);
    el.innerText = parseInt(el.innerText) + 1;
}
if (e.target.classList && e.target.classList.contains("likes")) {
    e.target.innerText = parseInt(e.target.innerText) + 1;
}
});

// upload demo (simulates live upload from guests)
document.getElementById("uploadBtn").onclick = () => {
const url = prompt("Pega la URL de la foto (demo):");
if (url) {
    IMAGES.push({
    id: Date.now(),
    src: url,
    tag: "subida",
    time: new Date().toLocaleTimeString(),
    });
    renderGallery();
    renderTimeline();
    renderTopMoments();
    activeCount.innerText = parseInt(activeCount.innerText) + 1;
}
};

// simple download selected (downloads all images shown)
document.getElementById("downloadSelected").onclick = () => {
IMAGES.forEach((img) => {
    const a = document.createElement("a");
    a.href = img.src;
    a.download = "foto-" + img.id + ".jpg";
    document.body.appendChild(a);
    a.click();
    a.remove();
});
};

// flip pages (simple simulated rotate)
let p = 0;
document.getElementById("prevPage").onclick = () => {
p = Math.max(0, p - 1);
document
    .querySelectorAll(".page")
    .forEach(
    (pg, i) => (pg.style.transform = `rotateY(${(i - p) * -12}deg)`)
    );
};
document.getElementById("nextPage").onclick = () => {
p = Math.min(4, p + 1);
document
    .querySelectorAll(".page")
    .forEach(
    (pg, i) => (pg.style.transform = `rotateY(${(i - p) * -12}deg)`)
    );
};

// dedications modal + audio recording
let mediaRecorder,
audioChunks = [];
document.getElementById("openDed").onclick = () =>
(document.getElementById("dedModal").style.display = "flex");
document.getElementById("startRec").onclick = async () => {
try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(s);
    audioChunks = [];
    mediaRecorder.ondataavailable = (e) => audioChunks.push(e.data);
    mediaRecorder.onstop = () => {
    const blob = new Blob(audioChunks, { type: "audio/webm" });
    const url = URL.createObjectURL(blob);
    // store demo in page as clickable element
    const c = document.createElement("div");
    c.className = "ded-card";
    c.innerHTML = `<div style='font-weight:700'>Mensaje de voz</div><div class='muted'>Pulsa para reproducir</div>`;
    c.onclick = () => {
        new Audio(url).play();
    };
    document.getElementById("dedications").prepend(c);
    };
    mediaRecorder.start();
    document.getElementById("startRec").disabled = true;
    document.getElementById("stopRec").disabled = false;
} catch (err) {
    alert("No se pudo activar el micrófono: " + err.message);
}
};
document.getElementById("stopRec").onclick = () => {
if (mediaRecorder) {
    mediaRecorder.stop();
    document.getElementById("startRec").disabled = false;
    document.getElementById("stopRec").disabled = true;
    document.getElementById("dedModal").style.display = "none";
}
};
document.getElementById("saveDed").onclick = () => {
const t = document.getElementById("dedText").value;
if (t.trim() == "") {
    alert("Escribe algo primero!");
    return;
}
const c = document.createElement("div");
c.className = "ded-card";
c.innerHTML = `<div style='font-weight:700'>${t}</div><div class='muted'>Texto guardado</div>`;
document.getElementById("dedications").prepend(c);
document.getElementById("dedModal").style.display = "none";
document.getElementById("dedText").value = "";
};

// highlight reel (simple slideshow export as zip of images is complex—here we create a timed slideshow)
document.getElementById("generateReel").onclick = () => {
const win = window.open("", "Reel", "width=900,height=600");
const html = `<!doctype html><html><head><title>Highlight Reel</title><style>body{margin:0;background:black;color:white;display:flex;align-items:center;justify-content:center;height:100vh}img{max-width:100%;max-height:100%;object-fit:contain}</style></head><body><img id="i" src="${
    IMAGES[0].src
}"/><script>const imgs=${JSON.stringify(
    IMAGES.map((i) => i.src)
)};let idx=0;setInterval(()=>{idx=(idx+1)%imgs.length;document.getElementById('i').src=imgs[idx]},2000);<\/script></body></html>`;
win.document.write(html);
win.document.close();
};