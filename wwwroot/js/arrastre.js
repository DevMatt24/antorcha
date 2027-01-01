function arrastre(net) {
  let el, x, y, movido = false;
  const soltar = () => { if (el) { el.style.transform = ""; el.style.pointerEvents = ""; } el = null; };
  document.addEventListener("pointerdown", e => { el = e.target.closest("[data-item]"); x = e.clientX; y = e.clientY; movido = false; });
  document.addEventListener("pointermove", e => {
    if (!el) return;
    const dx = e.clientX - x, dy = e.clientY - y;
    if (!movido && Math.hypot(dx, dy) < 8) return;
    movido = true;
    el.style.pointerEvents = "none";
    el.style.transform = `translate(${dx}px, ${dy}px) scale(1.05)`;
  });
  document.addEventListener("pointerup", e => {
    if (el && movido) {
      const zona = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-zona]");
      if (zona) net.invokeMethodAsync("Soltar", el.dataset.item, zona.dataset.zona);
    }
    soltar();
    setTimeout(() => movido = false);
  });
  document.addEventListener("pointercancel", soltar);
  document.addEventListener("click", e => { if (movido) { e.stopPropagation(); e.preventDefault(); } }, true);
}

let audio;
function fx(tipo) {
  const notas = { bien: [660, 880], mal: [220, 160], aviso: [440, 440], fiesta: [523, 659, 784, 1047] }[tipo];
  audio ??= new AudioContext();
  audio.resume();
  notas.forEach((f, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.12;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    o.connect(g).connect(audio.destination);
    o.start(t); o.stop(t + 0.2);
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (tipo === "mal") document.querySelector("main")?.animate(
    { transform: ["none", "translateX(-10px)", "translateX(10px)", "translateX(-6px)", "none"] }, 350);
  const cantidad = tipo === "fiesta" ? 40 : tipo === "bien" ? 10 : 0;
  for (let i = 0; i < cantidad; i++) {
    const p = document.createElement("span");
    p.className = "chispa";
    p.textContent = ["✨", "🔥", "⭐"][i % 3];
    p.style.left = Math.random() * 95 + "vw";
    p.style.animationDelay = Math.random() * 0.4 + "s";
    document.body.append(p);
    setTimeout(() => p.remove(), 2200);
  }
}
