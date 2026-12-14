// chequeo rápido sin navegador: node prueba.js
const assert = require('assert');
const { ramas } = require('./arbol.js');

const base = { semilla: 1, x: 0, y: 0, largo: 100, ang: 25, prof: 8, acorte: 70, viento: 0, desorden: 0 };

// árbol binario completo: 2^prof - 1 ramas
assert.strictEqual(ramas(base).length, 2 ** 8 - 1);

// sin desorden ni viento tiene que ser simétrico
const s = ramas(base);
const sumX = s.reduce((a, r) => a + r.x2, 0);
assert(Math.abs(sumX) < 1e-6, 'no es simétrico: ' + sumX);

// misma semilla, mismo árbol
const a = ramas({ ...base, desorden: 80 }), b = ramas({ ...base, desorden: 80 });
assert.deepStrictEqual(a, b);

// ramas demasiado cortas se cortan solas
assert(ramas({ ...base, prof: 40, acorte: 50 }).length < 2 ** 12);

console.log('ok,', s.length, 'ramas');
