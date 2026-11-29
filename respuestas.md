Pregunta 1

Al abrir /lo-que-sea y recargar, se ve "Hola, Fitval", es decir, lo mismo que aparecia sin romper el json-server.
Sin el `_redirects`, Netlify buscaría un archivo llamado `lo-que-sea`,
no lo encontraría y respondería con un 404.
El `_redirects` le dice que, para cualquier ruta, devuelva un db json,
y así es React quien decide qué página enseñar.

Pregunta 2

Sin la limpieza, si el usuario cambia de página antes de los 5 segundos,
el `setTimeout` seguiría cancelado,
y a los 5 segundos intentaría hacer `clearTimeout`
en un componente que no sigue en pantalla.
Con `clearTimeout` en la limpieza, el temporizador se ralentiza al desaparecer
el componente y no pasa nada.
