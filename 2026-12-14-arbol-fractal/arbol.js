// árbol fractal: cada rama se parte en dos, un poco más corta y girada

// rng con semilla para que el mismo árbol no cambie al mover un slider
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function ramas(o) {
  const segs = [];
  const r = rng(o.semilla);
  const rad = Math.PI / 180;

  function crecer(x, y, dir, len, n) {
    if (n === 0 || len < 1) return;
    const x2 = x + Math.cos(dir) * len;
    const y2 = y + Math.sin(dir) * len;
    segs.push({ x1: x, y1: y, x2, y2, n });
    // el desorden mueve el ángulo y el largo de cada hija un poco
    const d = o.desorden / 100;
    for (const lado of [-1, 1]) {
      const giro = (o.ang + (r() - 0.5) * o.ang * d) * lado + o.viento;
      const l = len * (o.acorte / 100) * (1 + (r() - 0.5) * d * 0.5);
      crecer(x2, y2, dir + giro * rad, l, n - 1);
    }
  }

  crecer(o.x, o.y, -Math.PI / 2, o.largo, o.prof);
  return segs;
}

function dibujar(ctx, segs, prof) {
  ctx.lineCap = 'round';
  for (const s of segs) {
    const t = s.n / prof; // 1 en el tronco, cerca de 0 en las puntas
    ctx.lineWidth = Math.max(0.6, t * t * 14);
    // tronco café, puntas verdes. no es muy científico
    const h = 30 + (1 - t) * 80;
    const l = 25 + (1 - t) * 20;
    ctx.strokeStyle = `hsl(${h}, 45%, ${l}%)`;
    ctx.beginPath();
    ctx.moveTo(s.x1, s.y1);
    ctx.lineTo(s.x2, s.y2);
    ctx.stroke();
  }
}

if (typeof module !== 'undefined') module.exports = { ramas, rng };

if (typeof document !== 'undefined') {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const ids = ['ang', 'prof', 'acorte', 'viento', 'desorden'];
  let semilla = 7;

  function pintar() {
    c.width = innerWidth;
    c.height = innerHeight;
    const o = { semilla, x: c.width / 2, y: c.height - 20, largo: c.height / 4.5 };
    for (const id of ids) {
      const el = document.getElementById(id);
      o[id] = +el.value;
      el.nextElementSibling.textContent = el.value;
    }
    dibujar(ctx, ramas(o), o.prof);
  }

  for (const id of ids) document.getElementById(id).addEventListener('input', pintar);
  document.getElementById('otro').onclick = () => { semilla = Math.random() * 1e9; pintar(); };
  addEventListener('resize', pintar);
  pintar();
}
