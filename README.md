# FitVal web

🌐 **Web publicada:** https://fitval-javier.netlify.app (conectada a mi API de NestJS en Render)

Web del gimnasio FitVal, hecha con React, TypeScript y Vite. Se pueden ver los planes y el horario de clases, entrar y crear una cuenta, y el personal (staff) tiene un panel para crear y borrar clases.

Usa Redux Toolkit y RTK Query para los datos, React Router para las páginas, React Hook Form y Zod para los formularios, y Vitest y Testing Library para los tests.

## Cómo arrancarla

La web pide los datos a mi API de FitVal (NestJS + PostgreSQL), que está en otro repositorio (`api-fitval`). Necesitas Node.js 24 y Docker.

1. Arranca la API, en la carpeta de `api-fitval`:

   ```
   docker start postgres-fitval
   npm run start:dev
   ```

   Queda en http://localhost:3000/api/v1. Para comprobarlo, http://localhost:3000/api/v1/plans tiene que responder con los planes.

2. En la carpeta de esta web, instala las dependencias:

   ```
   npm install
   ```

3. Crea el archivo `.env` copiando `.env.example`. Dice a qué dirección pide los datos la web:

   ```
   VITE_API_URL=http://localhost:3000/api/v1
   ```

4. Arranca la web:

   ```
   npm run dev
   ```

   Ábrela en http://localhost:5173. Tiene que ser ese puerto: la API solo acepta peticiones (CORS) de esa dirección, salvo que le cambies `CORS_ORIGIN`. Si Vite dice que el 5173 está ocupado y usa otro, cierra lo que lo esté usando.

Para entrar, crea una cuenta en `/register` (será `member`). Para tener un usuario `staff`, cámbiale el rol en la base de datos con `UPDATE users SET role = 'staff' WHERE email = '...'`.

### La primera versión, con json-server

La web empezó funcionando con una API de prueba (json-server). La versión de ahora ya no funciona con ella, porque el login y las rutas son los de la API de NestJS. Aquella versión está guardada en la etiqueta [`v1-json-server`](https://github.com/javiervcf98/fitval-web/tree/v1-json-server). Para verla:

1. Ve a esa versión e instala sus dependencias:

   ```
   git switch --detach v1-json-server
   npm install
   ```

2. En el `.env`, pon `VITE_API_URL=http://localhost:3001`.
3. Arranca json-server con `npm run api` y, en otra terminal, la web con `npm run dev`.

Para volver a la versión de ahora: `git switch main` y deja el `.env` como en `.env.example`.

Para dejar los datos de json-server como al principio, copia `db.initial.json` encima de `db.json`. Sus usuarios de prueba:

| Correo | Contraseña | Rol |
|---|---|---|
| staff@fitval.es | staff1234 | staff |
| lucia@gym.com | lucia1234 | member (socia) |

## Otros comandos

| Comando | Qué hace |
|---|---|
| `npx vitest run` | Pasa los tests una vez |
| `npm test` | Pasa los tests y se queda vigilando los cambios |
| `npm run lint` | Revisa el código con oxlint |
| `npm run build` | Comprueba los tipos y genera la versión para publicar en `dist/` |

## Capturas

### Planes

![Página de planes](docs/capturas/planes.png)

### Horario con yoga

![Horario filtrado por yoga](docs/capturas/horario-yoga.png)

### Detalle de una clase

![Detalle de una clase](docs/capturas/detalle.png)

### Entrar

![Página de login](docs/capturas/login.png)

### Crear cuenta

![Página de registro](docs/capturas/registro.png)

### Panel del personal

![Panel del personal](docs/capturas/panel.png)
