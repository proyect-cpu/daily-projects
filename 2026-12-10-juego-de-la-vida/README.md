# Día 1 · Juego de la Vida de Conway

**Fecha:** 2026-12-10 · **Lenguaje:** Python 3 (sin dependencias) · **Tema:** autómatas celulares

Simulación en la terminal del autómata celular de John Conway. Cada célula vive o muere según sus 8 vecinas:

- Una célula viva con 2 o 3 vecinas sobrevive.
- Una célula muerta con exactamente 3 vecinas nace.
- En cualquier otro caso, la célula muere o sigue muerta.

Los bordes son toroidales: lo que sale por un lado entra por el opuesto.

## Cómo ejecutarlo

```bash
python vida.py                       # patrón aleatorio
python vida.py --patron glider       # planeador
python vida.py --patron gosper       # cañón de planeadores de Gosper
python vida.py --patron pulsar --velocidad 0.2
python vida.py --ancho 80 --alto 30 --semilla 42
```

Patrones disponibles: `blinker`, `glider`, `gosper`, `pulsar`.

## Pruebas

```bash
python test_vida.py
```

## Qué se aprende

- Representar una cuadrícula con listas de listas.
- Aritmética modular para bordes que se envuelven.
- Calcular cada generación nueva sin modificar la actual.
- Animación simple en la terminal.
