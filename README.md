# FitVal web

Web del gimnasio FitVal, hecha con React, TypeScript y Vite. Se pueden ver los planes y el horario de clases, entrar y crear una cuenta, y el personal (staff) tiene un panel para crear y borrar clases.

Usa Redux Toolkit y RTK Query para los datos, React Router para las páginas, React Hook Form y Zod para los formularios, y Vitest y Testing Library para los tests.

## Cómo arrancarla

Necesitas Node.js 24.

1. Instala las dependencias:

   ```
   npm install
   ```

2. Crea el archivo `.env` copiando `.env.example`. Dice a qué dirección pide los datos la web:

   ```
   VITE_API_URL=http://localhost:3001
   ```

3. En una terminal, arranca la API de prueba (json-server, en el puerto 3001):

   ```
   npm run api
   ```

4. En otra terminal, arranca la web:

   ```
   npm run dev
   ```

   Ábrela en la dirección que te indica (normalmente http://localhost:5173).

Para dejar los datos como al principio, copia `db.initial.json` encima de `db.json`.

### Usuarios de prueba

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
