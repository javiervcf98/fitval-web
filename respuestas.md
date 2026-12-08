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


Pregunta 8

Con la línea de `enableCors` comentada, la web muestra los mensajes de error en rojo y en la consola sale:
`Access to fetch at 'http://localhost:3000/api/v1/plans' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
Sí, la API ha recibido la petición y ha respondido (200 con los planes): en la terminal de la API no sale ningún error y en Red la petición aparece, pero marcada como "CORS error". Lo que falta en la respuesta es la cabecera `Access-Control-Allow-Origin`.
Quien la bloquea es el navegador. Por seguridad (la política del mismo origen), una web en `http://localhost:5173` solo puede leer respuestas de otro origen (`http://localhost:3000`) si ese servidor lo permite con esa cabecera. Sin ella, el navegador recibe la respuesta pero no deja que el JavaScript de la web la lea.
Con Postman sí funciona porque Postman no es un navegador: no aplica la política del mismo origen, así que no mira la cabecera CORS y enseña la respuesta tal cual. CORS no protege la API de cualquier cliente: solo decide qué webs pueden usarla desde un navegador.

Pregunta 9

En jwt.io, el token tiene tres partes: la cabecera (`{ "alg": "HS256", "typ": "JWT" }`), los datos (payload) y la firma. Los datos son:
`{ "sub": 1, "iat": 1765220000, "exp": 1765223600 }`
`sub` es el id de mi usuario, `iat` es cuándo se creó el token y `exp` cuándo caduca (una hora después, por el `expiresIn: '1h'` de mi API).
No lleva mi rol, ni tampoco mi correo: mi API solo guarda el id (`JwtPayload` tiene solo `sub`). Además, el contenido de un JWT no está cifrado, solo firmado: cualquiera que lo copie puede leerlo en jwt.io, así que no conviene meter datos de más.
Por eso hace falta `GET /auth/me`: la web necesita saber el correo y el rol para pintar la cabecera ("correo · staff", el enlace Panel) y para decidir a dónde ir al entrar y quién puede ver /staff. `/auth/me` comprueba el token y devuelve `{ id, email, role }` leídos de la base de datos en ese momento. Así, si a alguien le cambian el rol (por ejemplo, con el `UPDATE users SET role = 'staff'`), se nota en la siguiente petición, sin esperar a que caduque el token.

## Diario de errores

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Con `VITE_API_URL=http://localhost:3000/api`, todas las peticiones daban 404 | Mi API tiene versiones en la URL (`enableVersioning`, versión 1 por defecto): las rutas son `/api/v1/...` | Puse `VITE_API_URL=http://localhost:3000/api/v1` en `.env` y `.env.example`, y reinicié `npm run dev` | Le pedí a Claude Code que siguiera con la Parte 5 (adaptar la web a mi API). Leyó el `app.config.ts` de mi API, vio el `enableVersioning` y me explicó la causa antes de cambiar el `.env`. Buena a la primera |
| Con la dirección ya bien, `GET /api/v1/plans` seguía dando 404 | En el puerto 3000 estaba arrancada la API de otro proyecto (furniro), no la de FitVal | Cerré los procesos de furniro y arranqué la mía con `docker start postgres-fitval` y `npm run start:dev` | Ninguna pregunta concreta: Claude Code lo encontró al comprobar si mi API estaba arrancada. Miró qué proceso ocupaba el puerto 3000 y vio que era furniro. Buena a la primera |
| La web salía en el puerto 5174 y la API solo permitía `http://localhost:5173` (error de CORS) | El 5173 lo ocupaba la web de furniro y Vite cogió el siguiente. Mi API, sin `CORS_ORIGIN` en el `.env`, solo deja pasar a `http://localhost:5173` | Cerré la web de furniro y volví a arrancar la mía, que cogió el 5173 | Ninguna pregunta concreta: Claude Code lo vio al leer el `enableCors` de mi API (que, sin `CORS_ORIGIN`, solo permite el 5173) y comprobar en qué puerto iba la web. Después comprobó la cabecera `Access-Control-Allow-Origin` con curl. Buena a la primera |
| Buscar "yoga" en el horario daba las 7 clases (200, sin filtrar) | Mi API filtra con `?activity=` (`@Query('activity')`), no con `?activity:contains=` de json-server | Cambié `getClasses` en `src/app/api.ts` | Dentro de la misma petición (adaptar la web a mi API): Claude Code leyó mi `classes.controller.ts`, vio el `@Query('activity')` y me explicó la diferencia con json-server. Buena a la primera |
| Entrar con mi usuario daba "Error 404" | Mi API no tiene `GET /users`: el login es `POST /auth/login`, que devuelve solo `{ accessToken }`, y quién soy lo dice `GET /auth/me` con la cabecera `Authorization: Bearer ...` | Reescribí `src/features/auth/authService.ts` (el 401 muestra "Correo o contraseña incorrectos.") y cambié `getMe` en `src/app/api.ts` a `/auth/me` | Dentro de la misma petición: Claude Code leyó mi `auth.controller.ts` y `auth.service.ts`, vio que el login devuelve solo `{ accessToken }` y que el usuario sale de `/auth/me`, y me lo explicó. Buena a la primera |
| Crear cuenta daba 404 en `POST /users` (y con la ruta buena, 400: `property role should not exist`) | La ruta es `/auth/register` y mi `RegisterDto` solo acepta `email` y `password`. Con `forbidNonWhitelisted`, cualquier campo de más da 400. El rol lo decide la API (`member`) | Cambié `register` en `src/app/api.ts`: ruta `/auth/register` y sin `role` en el body | Dentro de la misma petición: Claude Code leyó mi `register.dto.ts` y el `forbidNonWhitelisted` de `app.config.ts`, y me explicó por qué sobraba el `role`. Buena a la primera |
| Crear una clase daba 400: `property trainerName should not exist` | Mi `CreateClassDto` solo tiene `trainerId`: el nombre del monitor lo saca la API de la tabla `trainers` con un JOIN | Quité `trainerName` de `CreateClassForm.tsx` y del tipo `NewGymClass` en `src/app/types.ts` | Dentro de la misma petición: Claude Code leyó mi `create-class.dto.ts` y `classes.service.ts`, y me explicó que el nombre del monitor lo pone la API con el JOIN. Buena a la primera |
| Nada fallaba, pero `types.ts` decía que los `id` eran texto. En Red, la API devuelve `"id": 2` (número) | json-server guarda los id como texto; PostgreSQL los genera como números | En `src/app/types.ts` puse `id: number` en `Plan`, `GymClass` y `User`, y `deleteClass` recibe un `number` | Dentro de la misma petición: Claude Code leyó `gym-class.ts`, `plan.ts` y `user.ts` de mi API, donde los `id` son `number`, y corrigió los tipos. Buena a la primera |
