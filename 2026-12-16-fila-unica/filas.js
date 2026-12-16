// fila única vs una fila por caja, simulando un súper
// uso: node filas.js [cajas] [clientes por minuto] [minutos] [semilla]

const [cajas = 4, tasa = 1.7, minutos = 600, semilla = 7] = process.argv.slice(2).map(Number);

// generador con semilla para que las dos versiones vean exactamente los mismos clientes
function rng(s) {
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function exponencial(r, media) {
  return -Math.log(1 - r()) * media;
}

function clientes(n, seed) {
  const r = rng(seed);
  const out = [];
  let t = 0;
  while (t < n) {
    t += exponencial(r, 1 / tasa);
    // la mayoría compra poco, algunos llenan el carrito
    const atencion = r() < 0.15 ? 3 + exponencial(r, 4) : 0.4 + exponencial(r, 0.8);
    out.push({ llega: t, atencion });
  }
  return out;
}

// una sola fila: el que sigue va a la primera caja que se libere
function filaUnica(lista) {
  const libre = Array(cajas).fill(0);
  return lista.map(c => {
    let i = 0;
    for (let k = 1; k < cajas; k++) if (libre[k] < libre[i]) i = k;
    const empieza = Math.max(c.llega, libre[i]);
    libre[i] = empieza + c.atencion;
    return empieza - c.llega;
  });
}

// una fila por caja: cada uno elige la que tiene menos gente al llegar
// (no ve cuánto lleva cada carrito, que es justamente el problema)
function variasFilas(lista) {
  const filas = Array.from({ length: cajas }, () => []); // horarios de salida
  return lista.map(c => {
    for (const f of filas) while (f.length && f[0] <= c.llega) f.shift();
    let i = 0;
    for (let k = 1; k < cajas; k++) if (filas[k].length < filas[i].length) i = k;
    const f = filas[i];
    const empieza = Math.max(c.llega, f.length ? f[f.length - 1] : 0);
    f.push(empieza + c.atencion);
    return empieza - c.llega;
  });
}

function resumen(esperas) {
  const s = [...esperas].sort((a, b) => a - b);
  const p = q => s[Math.min(s.length - 1, Math.floor(q * s.length))];
  const media = s.reduce((a, b) => a + b, 0) / s.length;
  return { media, p90: p(0.9), peor: s[s.length - 1] };
}

const lista = clientes(minutos, semilla);
const a = resumen(filaUnica(lista));
const b = resumen(variasFilas(lista));

const fmt = x => x.toFixed(1).padStart(6) + ' min';
console.log(`${lista.length} clientes, ${cajas} cajas, ${minutos} minutos\n`);
console.log('                 promedio      p90     peor');
console.log(`fila única     ${fmt(a.media)} ${fmt(a.p90)} ${fmt(a.peor)}`);
console.log(`varias filas   ${fmt(b.media)} ${fmt(b.p90)} ${fmt(b.peor)}`);

// ojo: si tasa * atención media >= cajas la fila crece sin fin y los números no significan nada
const carga = tasa * (0.85 * 1.2 + 0.15 * 7) / cajas;
if (carga >= 1) console.log(`\nojo: las cajas no dan abasto (carga ${carga.toFixed(2)})`);
