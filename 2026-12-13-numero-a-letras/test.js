const assert = require('node:assert')
const { aLetras } = require('./letras')

// los casos que más me costaron
const casos = {
  '0': 'cero',
  '15': 'quince',
  '21': 'veintiuno',
  '45': 'cuarenta y cinco',
  '100': 'cien',
  '101': 'ciento uno',
  '555': 'quinientos cincuenta y cinco',
  '1000': 'mil',
  '1001': 'mil uno',
  '21000': 'veintiún mil',
  '101000': 'ciento un mil',
  '1000000': 'un millón',
  '2500000': 'dos millones quinientos mil',
  '21000000': 'veintiún millones',
  '1000000000000': 'un billón',
  '-7': 'menos siete',
  '3.14': 'tres coma catorce',
  '2,05': 'dos coma cero cinco',
}

let mal = 0
for (const [n, esperado] of Object.entries(casos)) {
  try {
    assert.strictEqual(aLetras(n), esperado)
  } catch (e) {
    mal++
    console.log(`${n}: "${e.actual}" en vez de "${esperado}"`)
  }
}

assert.strictEqual(aLetras('1', { moneda: 'pesos' }), 'un peso con 00/100')
assert.strictEqual(aLetras('1250.5', { moneda: 'pesos' }), 'mil doscientos cincuenta pesos con 50/100')
assert.strictEqual(aLetras('3000000', { moneda: 'pesos' }), 'tres millones de pesos con 00/100')
assert.throws(() => aLetras('12abc'))

console.log(mal ? `${mal} fallaron` : 'todo ok')
process.exitCode = mal ? 1 : 0
