# números a letras

Tuve que llenar un recibo a mano y me quedé pensando si era "veintiún mil" o "veintiuno mil". Es "veintiún". De ahí salió esto.

```
node letras.js 21000
node letras.js --pesos 1250.50
node test.js
```

Usa escala larga (un billón = un millón de millones). Si estás en PowerShell pon los números con coma entre comillas (`'2,05'`), si no los separa como lista.

Los centavos se cortan a dos dígitos en vez de redondear; no lo arreglé porque para recibos nunca me pasa.
