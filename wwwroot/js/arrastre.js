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
