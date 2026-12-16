# cifrar, descifrar y (lo divertido) romper vigenère sin saber la clave
import sys
import unicodedata

ABC = "abcdefghijklmnopqrstuvwxyz"

# frecuencias del español en %, la ñ la sumé a la n porque igual la limpio
FREC = [12.53, 1.42, 4.68, 5.86, 13.68, 0.69, 1.01, 0.70, 6.25, 0.44, 0.02,
        4.97, 3.15, 7.02, 8.68, 2.51, 0.88, 6.87, 7.98, 4.63, 3.93, 0.90,
        0.01, 0.22, 0.90, 0.52]


def limpiar(txt):
    # saca tildes y todo lo que no sea letra. ojo: se pierden espacios y puntuación
    txt = unicodedata.normalize("NFD", txt.lower())
    return "".join(c for c in txt if c in ABC)


def cifrar(txt, clave, signo=1):
    txt, clave = limpiar(txt), limpiar(clave)
    out = []
    for i, c in enumerate(txt):
        k = ABC.index(clave[i % len(clave)])
        out.append(ABC[(ABC.index(c) + signo * k) % 26])
    return "".join(out)


def descifrar(txt, clave):
    return cifrar(txt, clave, -1)


def ic(s):
    # índice de coincidencia: probabilidad de sacar dos letras iguales al azar
    n = len(s)
    if n < 2:
        return 0
    return sum(s.count(c) * (s.count(c) - 1) for c in ABC) / (n * (n - 1))


def largo_clave(txt, maximo=16):
    # español anda por 0.075, texto random por 0.038.
    # me quedo con el primer largo que pase el umbral, si no los múltiplos
    # de la clave real también pasan y gana el más grande
    puntajes = []
    for L in range(1, maximo + 1):
        cols = [txt[i::L] for i in range(L)]
        prom = sum(ic(c) for c in cols) / L
        puntajes.append((L, prom))
    for L, p in puntajes:
        if p > 0.065:
            return L, puntajes
    return max(puntajes, key=lambda x: x[1])[0], puntajes


def mejor_corrimiento(col):
    # chi cuadrado contra las frecuencias, el corrimiento con menos error gana
    n = len(col)
    mejor = None
    for k in range(26):
        chi = 0
        for j in range(26):
            obs = col.count(ABC[(j + k) % 26])
            esp = FREC[j] / 100 * n
            chi += (obs - esp) ** 2 / esp
        if mejor is None or chi < mejor[1]:
            mejor = (k, chi)
    return mejor[0]


def romper(cifrado, maximo=16):
    txt = limpiar(cifrado)
    L, _ = largo_clave(txt, maximo)
    clave = "".join(ABC[mejor_corrimiento(txt[i::L])] for i in range(L))
    return clave, descifrar(txt, clave)


def main():
    args = sys.argv[1:]
    if not args:
        print("uso: python vigenere.py cifrar CLAVE < texto")
        print("     python vigenere.py descifrar CLAVE < texto")
        print("     python vigenere.py romper [-v] < texto")
        return
    # en windows stdin viene en cp1252 y las tildes se volvían "a", así que fuerzo utf-8
    sys.stdin.reconfigure(encoding="utf-8")
    txt = sys.stdin.read()
    cmd = args[0]
    if cmd == "cifrar":
        print(cifrar(txt, args[1]))
    elif cmd == "descifrar":
        print(descifrar(txt, args[1]))
    elif cmd == "romper":
        if "-v" in args:
            _, puntajes = largo_clave(limpiar(txt))
            for L, p in puntajes:
                print(f"{L:3} {p:.4f} " + "#" * int(p * 400))
        clave, plano = romper(txt)
        print("clave:", clave)
        print(plano)
    else:
        print("no conozco ese comando:", cmd)


if __name__ == "__main__":
    main()
