# juego de la vida

El clásico de Conway, en la terminal. Lo quería hacer desde hace tiempo.

Reglas, por si acaso:
- viva con 2 o 3 vecinas → sigue viva
- muerta con 3 vecinas → nace
- lo demás → muere

Los bordes dan la vuelta (lo que sale por la derecha entra por la izquierda), así el glider no se muere contra la pared.

```
python vida.py
python vida.py --patron gosper
python vida.py --patron pulsar --velocidad 0.2
```

Patrones: `blinker`, `glider`, `gosper`, `pulsar`. Sin `--patron` arranca aleatorio (`--semilla 42` si quieres repetir uno).

Tests: `python test_vida.py`

TODO: dejar dibujar el patrón inicial a mano, y probar con numpy a ver qué tan rápido va en tableros grandes.
