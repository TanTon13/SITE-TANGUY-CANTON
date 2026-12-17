// Fait avancer le coureur le long d'un tracé SVG en fonction du scroll,
// et fait défiler ses positions de course pour qu'il ait l'air de courir.
type Options = {
  zone: HTMLElement;            // élément de référence (positionné en relative)
  svg: SVGSVGElement;           // le SVG qui contient le tracé
  path: SVGPathElement;         // le tracé à suivre
  coureur: HTMLElement;         // le bonhomme
  progression: () => number;    // renvoie 0 → 1
  vb: { w: number; h: number }; // viewBox du SVG
  trace?: SVGPathElement;       // tracé « déjà parcouru » qui se dessine derrière le coureur
  arrivee?: HTMLElement;        // élément placé au bout du tracé (drapeau)
  onProgress?: (p: number) => void;
};

export function suivreTrace(o: Options) {
  const len = o.path.getTotalLength();
  const versEcran = (pt: DOMPoint, z: DOMRect, s: DOMRect) => [
    s.left - z.left + (pt.x / o.vb.w) * s.width,
    s.top - z.top + (pt.y / o.vb.h) * s.height,
  ];
  // Longueur du tracé à l'écran (le SVG est étiré), pour dessiner la partie parcourue
  let longueurEcran = 0;
  const mesurer = () => {
    const z = o.zone.getBoundingClientRect(), s = o.svg.getBoundingClientRect();
    let L = 0, prev = versEcran(o.path.getPointAtLength(0), z, s);
    for (let i = 1; i <= 200; i++) {
      const q = versEcran(o.path.getPointAtLength((i / 200) * len), z, s);
      L += Math.hypot(q[0] - prev[0], q[1] - prev[1]); prev = q;
    }
    longueurEcran = L;
    if (o.trace) o.trace.style.strokeDasharray = `${L} ${L}`;
    if (o.arrivee) { const [ax, ay] = versEcran(o.path.getPointAtLength(len), z, s); o.arrivee.style.left = `${ax}px`; o.arrivee.style.top = `${ay}px`; }
  };
  mesurer();
  const dessiner = (p: number) => { if (o.trace) o.trace.style.strokeDashoffset = String(longueurEcran * (1 - p)); };
  // « Réduire les animations » (souvent activé sur iPhone) : le coureur suit
  // quand même le scroll, mais sans alterner ses foulées.
  const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let precX = 0, cumul = 0, precScroll = scrollY;
  const update = () => {
    const p = Math.min(1, Math.max(0, o.progression()));
    o.onProgress?.(p);
    dessiner(p);
    const z = o.zone.getBoundingClientRect();
    const s = o.svg.getBoundingClientRect();
    const [x, y] = versEcran(o.path.getPointAtLength(p * len), z, s);
    if (Math.abs(x - precX) > 0.5) o.coureur.classList.toggle('gauche', x < precX);
    precX = x;
    // une foulée tous les 22 px de scroll
    cumul += Math.abs(scrollY - precScroll);
    precScroll = scrollY;
    if (!reduit && p > 0 && p < 1) o.coureur.dataset.f = String(Math.floor(cumul / 22) % 4);
    o.coureur.style.setProperty('--x', `${x}px`);
    o.coureur.style.setProperty('--y', `${y}px`);
  };
  // Safari iOS : on regroupe les mises à jour sur l'image suivante
  let enAttente = false;
  const planifier = () => { if (enAttente) return; enAttente = true; requestAnimationFrame(() => { enAttente = false; update(); }); };
  addEventListener('scroll', planifier, { passive: true });
  document.addEventListener('scroll', planifier, { passive: true });
  addEventListener('touchmove', planifier, { passive: true });
  addEventListener('resize', () => { mesurer(); planifier(); });
  addEventListener('load', () => { mesurer(); update(); });
  update();
}
