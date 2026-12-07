Pregunta 1

Al abrir /lo-que-sea y recargar, se ve "Hola, Fitval", es decir, lo mismo que aparecia sin romper el json-server.
Sin el `_redirects`, Netlify buscaría un archivo llamado `lo-que-sea`,
no lo encontraría y respondería con un 404.
El `_redirects` le dice que, para cualquier ruta, devuelva el `index.html`,
y así es React quien decide qué página enseñar.

Pregunta 2

Sin la limpieza, si el usuario cambia de página antes de los 5 segundos,
el `setTimeout` seguiría activo,
y a los 5 segundos intentaría hacer `setSlow(true)`
en un componente que no sigue en pantalla.
Con `clearTimeout` en la limpieza, el temporizador se cancela al desaparecer
el componente y no pasa nada.

Pregunta 3

Al recargar, la búsqueda se mantiene: el texto sigue en el buscador y la lista sigue filtrada, porque está guardado en la URL (`/classes?activity=yoga`) y la página lo vuelve a leer con `useSearchParams`.
Al ir atrás, la URL vuelve a la búsqueda anterior y la lista se actualiza sola, porque cada cambio en el buscador crea una entrada nueva en el historial del navegador.
Con un useState, la búsqueda se perdería al recargar o al compartir el enlace, y el botón atrás no la desharía, porque el estado de useState solo vive en la memoria del componente: se borra al recargar o al desmontarlo, y no aparece en la URL ni en el historial.

Pregunta 4

He hecho el ejercicio escribiendo `spin` en el buscador y mirando las peticiones en la pestaña Network.

La primera vez salen 4 peticiones, una por cada letra que escribo (`s`, `sp`, `spi`, `spin`), porque cada letra cambia el texto de búsqueda y `useGetClassesQuery` hace una petición nueva con ese texto.
La segunda vez salen 0, porque RTK Query guarda en caché el resultado de cada búsqueda y, si el texto ya se pidió antes, devuelve los datos guardados sin volver a llamar al servidor.
Al borrar y repetir la búsqueda más tarde descubrí que la caché solo guarda cada búsqueda 60 segundos después de dejar de usarla: pasado ese tiempo, vuelven a salir las peticiones.