from vida import PATRONES, colocar_patron, siguiente_generacion, tablero_vacio


def vivas(tablero):
    return {(r, c) for r, fila in enumerate(tablero) for c, v in enumerate(fila) if v}


def test_blinker_oscila():
    t = colocar_patron(5, 5, PATRONES["blinker"])
    t1 = siguiente_generacion(t)
    t2 = siguiente_generacion(t1)
    assert vivas(t1) != vivas(t)
    assert vivas(t2) == vivas(t)


def test_bloque_es_estable():
    t = tablero_vacio(4, 4)
    for r, c in [(1, 1), (1, 2), (2, 1), (2, 2)]:
        t[r][c] = True
    assert vivas(siguiente_generacion(t)) == vivas(t)


def test_glider_conserva_celdas():
    t = colocar_patron(10, 10, PATRONES["glider"])
    for _ in range(4):
        t = siguiente_generacion(t)
    assert len(vivas(t)) == 5


if __name__ == "__main__":
    test_blinker_oscila()
    test_bloque_es_estable()
    test_glider_conserva_celdas()
    print("OK: 3 pruebas pasaron")
