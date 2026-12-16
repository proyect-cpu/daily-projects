# fila única

Ayer en el súper me tocó la fila de la señora con dos carritos mientras la de al lado avanzaba sola. En algunos bancos hay una sola fila para todas las cajas y siempre me pregunté si de verdad es mejor o solo se siente más justo.

```
node filas.js                 # 4 cajas, 1.7 clientes por minuto, 10 horas
node filas.js 3 1.3 600 42    # cajas, clientes/min, minutos, semilla
```

Los dos modos ven exactamente los mismos clientes. En promedio la diferencia es chica (medio minuto, más o menos), pero el peor caso con varias filas suele ser el doble. O sea: la fila única no te hace llegar antes, te salva de la mala suerte.

En el modo de varias filas la gente elige la que tiene menos personas y nunca se cambia. En la vida real uno se cambia, eso no lo simulé.
