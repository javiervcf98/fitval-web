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

Pregunta 5

Sí, sigo dentro después de recargar. Al arrancar, el store lee el token de `localStorage` (`preloadedState`) y `useCurrentUser` vuelve a pedir el usuario a "/me", así que la cabecera sigue mostrando `lucia@gym.com · socio` y Salir.
En `localStorage` solo hay una clave, `token`, con el valor `token-fake-2` (el 2 es el id de Lucía en `db.json`). No se guarda nada más del usuario: ni el correo ni el rol.
Ese token no le serviría a una API de verdad porque es inventado: no está firmado ni caduca, y cualquiera podría escribir a mano `token-fake-1` en `localStorage` y hacerse pasar por el staff. Una API de verdad usa un JWT firmado con una clave secreta que solo conoce el servidor, y comprueba esa firma (y la caducidad) en cada petición, así que un token falso o modificado lo rechazaría.

Pregunta 6

Sí, se ha borrado el Crossfit. El `curl -X DELETE http://localhost:3001/classes/7` sin sesión ni token responde 200 y, al abrir /classes, la clase ya no sale.
Por eso ProtectedRoute no basta para que un socio no pueda borrar clases. ProtectedRoute solo decide qué página pinta React en el navegador: esconde el panel, pero no protege los datos. Cualquiera puede saltarse la web y hablar directamente con la API (con curl, Postman o la consola del navegador).
Quien tiene que protegerlas de verdad es la API: en cada petición de crear o borrar tiene que comprobar el token (que la persona ha entrado) y su rol (que es staff), y si no, responder 401 o 403. json-server no lo hace, pero mi API de NestJS sí, con sus guards.

Pregunta 7

Lo hace RTK Query, con las etiquetas (tags). `getClasses` tiene `providesTags: ["Class"]`: los datos que guarda en caché quedan marcados con la etiqueta "Class". `createClass` (y `deleteClass`) tienen `invalidatesTags: ["Class"]`: cuando la mutation termina bien, RTK Query marca como viejos todos los datos con la etiqueta "Class" y vuelve a pedir las queries que los usan y siguen en pantalla.
Así, al crear una clase, se vuelve a hacer `GET /classes` y la tabla del panel se actualiza sola. Lo mismo pasa con el horario de /classes: la próxima vez que lo abro, RTK Query lo vuelve a pedir y ya sale la clase nueva, sin que yo haya escrito nada para actualizarlo.
