"""Juego de la Vida de Conway en la terminal.

Uso:
    python vida.py                  # patron aleatorio
    python vida.py --patron glider  # patron predefinido
    python vida.py --ancho 60 --alto 25 --generaciones 200 --velocidad 0.05
"""

import argparse
import os
import random
import time

PATRONES = {
    "glider": [(0, 1), (1, 2), (2, 0), (2, 1), (2, 2)],
    "blinker": [(1, 0), (1, 1), (1, 2)],
    "pulsar": [
        (r, c)
        for r in (0, 5, 7, 12)
        for c in (2, 3, 4, 8, 9, 10)
    ]
    + [
        (r, c)
        for c in (0, 5, 7, 12)
        for r in (2, 3, 4, 8, 9, 10)
    ],
    "gosper": [
        (5, 1), (5, 2), (6, 1), (6, 2),
        (5, 11), (6, 11), (7, 11), (4, 12), (8, 12), (3, 13), (9, 13),
        (3, 14), (9, 14), (6, 15), (4, 16), (8, 16), (5, 17), (6, 17),
        (7, 17), (6, 18),
        (3, 21), (4, 21), (5, 21), (3, 22), (4, 22), (5, 22), (2, 23),
        (6, 23), (1, 25), (2, 25), (6, 25), (7, 25),
        (3, 35), (4, 35), (3, 36), (4, 36),
    ],
}


def tablero_vacio(alto, ancho):
    return [[False] * ancho for _ in range(alto)]


def tablero_aleatorio(alto, ancho, densidad=0.25):
    return [[random.random() < densidad for _ in range(ancho)] for _ in range(alto)]


def colocar_patron(alto, ancho, celdas):
    tablero = tablero_vacio(alto, ancho)
    max_r = max(r for r, _ in celdas)
    max_c = max(c for _, c in celdas)
    off_r = max(0, (alto - max_r) // 2)
    off_c = max(0, (ancho - max_c) // 2)
    for r, c in celdas:
        rr, cc = r + off_r, c + off_c
        if 0 <= rr < alto and 0 <= cc < ancho:
            tablero[rr][cc] = True
    return tablero


def vecinos_vivos(tablero, r, c):
    alto, ancho = len(tablero), len(tablero[0])
    total = 0
    for dr in (-1, 0, 1):
        for dc in (-1, 0, 1):
            if dr == 0 and dc == 0:
                continue
            # Bordes toroidales: lo que sale por un lado entra por el otro
            if tablero[(r + dr) % alto][(c + dc) % ancho]:
                total += 1
    return total


def siguiente_generacion(tablero):
    alto, ancho = len(tablero), len(tablero[0])
    nuevo = tablero_vacio(alto, ancho)
    for r in range(alto):
        for c in range(ancho):
            n = vecinos_vivos(tablero, r, c)
            nuevo[r][c] = n == 3 or (tablero[r][c] and n == 2)
    return nuevo


def dibujar(tablero, generacion):
    lineas = ["".join("█" if v else " " for v in fila) for fila in tablero]
    vivas = sum(sum(fila) for fila in tablero)
    os.system("cls" if os.name == "nt" else "clear")
    print("\n".join(lineas))
    print(f"Generación {generacion} · células vivas: {vivas} · Ctrl+C para salir")


def main():
    p = argparse.ArgumentParser(description="Juego de la Vida de Conway")
    p.add_argument("--ancho", type=int, default=60)
    p.add_argument("--alto", type=int, default=25)
    p.add_argument("--generaciones", type=int, default=300)
    p.add_argument("--velocidad", type=float, default=0.08, help="segundos por generación")
    p.add_argument("--patron", choices=sorted(PATRONES), help="patrón inicial")
    p.add_argument("--semilla", type=int, help="semilla para el modo aleatorio")
    args = p.parse_args()

    if args.semilla is not None:
        random.seed(args.semilla)

    if args.patron:
        tablero = colocar_patron(args.alto, args.ancho, PATRONES[args.patron])
    else:
        tablero = tablero_aleatorio(args.alto, args.ancho)

    try:
        for gen in range(args.generaciones):
            dibujar(tablero, gen)
            tablero = siguiente_generacion(tablero)
            time.sleep(args.velocidad)
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
