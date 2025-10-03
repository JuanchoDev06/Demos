const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const bgMusic = document.getElementById("bgMusic");
const enterBtn = document.getElementById("enterBtn");
const overlay = document.getElementById("overlay");
const backToTop = document.getElementById("backToTop");
bgMusic.volume = 0.3;

document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
    });
});

function closeModal() { modal.style.display = "none"; }

window.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

let scrolling = false;
let animationId = null;

function smoothScrollDown(duration = 20000) {
    scrolling = true;
    const start = 0;
    const end = document.body.scrollHeight - window.innerHeight;
    const startTime = performance.now();

    function easeInOutQuad(t) {
    return t < 0.5 ? 2*t*t : -1 + (4-2*t)*t;
    }

    function scrollStep(currentTime) {
    if (!scrolling) return;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutQuad(progress);
    window.scrollTo(0, start + (end - start) * eased);
    if (progress < 1) animationId = requestAnimationFrame(scrollStep);
    }

    animationId = requestAnimationFrame(scrollStep);
}

function cancelScroll() {
    scrolling = false;
    if (animationId) cancelAnimationFrame(animationId);
}

// 🚀 Cancelar scroll cuando se da clic en el menú
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
    cancelScroll();
    });
});

window.addEventListener("wheel", cancelScroll, { passive: true });
window.addEventListener("touchstart", cancelScroll, { passive: true });
window.addEventListener("keydown", cancelScroll);

enterBtn.addEventListener("click", () => {
    window.scrollTo(0, 0);
    overlay.style.display = "none";
    bgMusic.volume = 0.3;

    // 🔊 Forzar reproducción segura
    bgMusic.play().catch(err => {
    console.log("Reproducción bloqueada, intentando desbloquear:", err);
    // Mostrar un botón extra si no deja reproducir
    const unlockBtn = document.createElement("button");
    unlockBtn.textContent = "▶ Reproducir música";
    unlockBtn.style.cssText = `
        background:#ff7755;color:#fff;
        font-weight:bold;padding:12px 24px;
        border:none;border-radius:30px;
        margin-top:15px;cursor:pointer;
    `;
    overlay.appendChild(unlockBtn);
    unlockBtn.addEventListener("click", () => {
        bgMusic.play();
        unlockBtn.remove();
    });
    });

    smoothScrollDown(60000);
});

document.querySelectorAll("video").forEach(video => {
    video.addEventListener("play", () => bgMusic.pause());
    video.addEventListener("pause", () => bgMusic.play());
    video.addEventListener("ended", () => bgMusic.play());
});

// 🔇 Pausar música al salir de la pestaña
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
    bgMusic.pause();
    } else {
    bgMusic.play();
    }
});

// Mostrar flecha al hacer scroll
window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
    backToTop.classList.add("show");
    } else {
    backToTop.classList.remove("show");
    }
});

function abrirModal(src, texto) {
    document.getElementById("modal").style.display = "block";
    document.getElementById("modal-img").src = src;
    document.getElementById("modal-caption").innerText = texto;
}
function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}