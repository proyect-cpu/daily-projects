#!/usr/bin/env node
// pasa números a palabras en español. lo hice pensando en cheques/recibos
// donde hay que poner "son: mil doscientos pesos con 50/100"

const unidades = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
  'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
  'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis',
  'veintisiete', 'veintiocho', 'veintinueve']
const decenas = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']
const centenas = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos',
  'seiscientos', 'setecientos', 'ochocientos', 'novecientos']

// 0..999
function tres(n) {
  if (n === 100) return 'cien'
  const c = Math.floor(n / 100)
  const r = n % 100
  let out = []
  if (c) out.push(centenas[c])
  if (r) {
    if (r < 30) out.push(unidades[r])
    else {
      const d = Math.floor(r / 10), u = r % 10
      out.push(u ? `${decenas[d]} y ${unidades[u]}` : decenas[d])
    }
  }
  return out.join(' ')
}

// "uno" se apocopa antes de mil/millón: "veintiún mil", "un millón"
const apocope = s => s.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un')

// escala larga: millón = 10^6, billón = 10^12 (no el billion gringo)
const escalas = [
  [10n ** 12n, 'billón', 'billones'],
  [10n ** 6n, 'millón', 'millones'],
]

function enteroALetras(n) {
  n = BigInt(n)
  if (n === 0n) return 'cero'
  if (n < 0n) return 'menos ' + enteroALetras(-n)

  for (const [base, sing, plur] of escalas) {
    if (n >= base) {
      const q = n / base, r = n % base
      const cab = q === 1n ? `un ${sing}` : `${apocope(enteroALetras(q))} ${plur}`
      return r ? `${cab} ${enteroALetras(r)}` : cab
    }
  }

  // menos de un millón
  const num = Number(n)
  const miles = Math.floor(num / 1000), resto = num % 1000
  let partes = []
  if (miles === 1) partes.push('mil')
  else if (miles > 1) partes.push(apocope(tres(miles)) + ' mil')
  if (resto) partes.push(tres(resto))
  return partes.join(' ')
}

function aLetras(txt, { moneda } = {}) {
  txt = String(txt).trim().replace(/[\s_]/g, '')
  if (!/^-?\d+([.,]\d+)?$/.test(txt)) throw new Error(`no entiendo "${txt}"`)
  let [ent, dec = ''] = txt.split(/[.,]/)

  if (moneda) {
    // centavos: redondeo a 2 dígitos a lo bruto (ojo: 0.999 queda en 99, no sube)
    const cts = (dec + '00').slice(0, 2)
    let palabras = enteroALetras(ent)
    // "un peso", "veintiún pesos", "un millón de pesos"
    palabras = apocope(palabras)
    const de = /(millón|millones|billón|billones)$/.test(palabras) ? 'de ' : ''
    const nombre = palabras === 'un' ? moneda.replace(/s$/, '') : moneda
    return `${palabras} ${de}${nombre} con ${cts}/100`
  }

  let s = enteroALetras(ent)
  if (dec) {
    // decimales leídos tal cual, dígito por dígito si empiezan con cero
    s += ' coma ' + (dec.startsWith('0') ? [...dec].map(d => unidades[d]).join(' ') : enteroALetras(dec))
  }
  return s
}

module.exports = { aLetras, enteroALetras }

if (require.main === module) {
  const args = process.argv.slice(2)
  let moneda = null
  const i = args.indexOf('--pesos')
  if (i >= 0) { moneda = 'pesos'; args.splice(i, 1) }

  if (!args.length) {
    console.log('uso: node letras.js [--pesos] 1234.50 ...')
    process.exit(1)
  }
  for (const a of args) {
    try {
      const s = aLetras(a, { moneda })
      console.log(args.length > 1 ? `${a}: ${s}` : s)
    } catch (e) {
      console.error(e.message)
      process.exitCode = 1
    }
  }
}
