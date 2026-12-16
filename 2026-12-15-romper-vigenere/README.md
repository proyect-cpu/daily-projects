# romper vigenère

Durante siglos le dijeron "la cifra indescifrable". Quería ver cuánto cuesta romperla con un poco de estadística, sin saber la clave. Bastante poco, resulta.

```
python vigenere.py cifrar farola < muestra.txt > cifrado.txt
python vigenere.py romper -v < cifrado.txt
```

Primero adivina el largo de la clave con el índice de coincidencia (con `-v` muestra el puntaje de cada largo, el correcto salta a la vista), y después cada columna es un César que se resuelve comparando contra las frecuencias del español.

`muestra.txt` lo escribí yo, tiene unas 600 letras. Con eso rompe claves de hasta 10 letras sin problema; con textos mucho más cortos empieza a adivinar mal. Se pierden espacios, tildes y la ñ, todo queda en minúscula pegado.
