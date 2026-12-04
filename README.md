# AdminHub

Dashboard de administración full stack: gestión de usuarios con autenticación JWT y
arquitectura por capas. Proyecto de aprendizaje DAW.

![Node.js](https://img.shields.io/badge/Node.js_24-3C873A?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-1E1E1E?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL_18-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![Drizzle](https://img.shields.io/badge/Drizzle_ORM-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript_6-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Zod](https://img.shields.io/badge/Zod_4-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest_5-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

---

## Stack

| Capa          | Tecnología                |
| ------------- | ------------------------- |
| Runtime       | Node.js 24                |
| Framework     | Express 5                 |
| Lenguaje      | TypeScript 6 (estricto)   |
| Base de datos | PostgreSQL 18             |
| ORM           | Drizzle ORM + drizzle-kit |
| Validación    | Zod 4                     |
| Auth          | JWT + bcrypt              |
| Frontend      | React 19 + Vite 8         |
| Tests         | Vitest 5 + Supertest      |
| Monorepo      | npm workspaces            |

---

## Requisitos

| Herramienta | Versión mínima |
| ----------- | -------------- |
| Node.js     | 24             |
| npm         | 11             |
| PostgreSQL  | 18             |

---

## Instalación

```bash
# 1. Dependencias de todos los workspaces
npm install

# 2. Variables de entorno
cp apps/api/.env.example apps/api/.env
```

Edita `apps/api/.env` con tu conexión a PostgreSQL:

```env
DATABASE_URL=postgresql://usuario:password@localhost:5432/adminhub
```

Genera los secretos de firma:

```bash
openssl rand -base64 48   # JWT_SECRET
openssl rand -base64 48   # JWT_REFRESH_SECRET (distinto)
```

La aplicación **no arranca** si la configuración es inválida.

---

## Scripts

Desde la raíz del monorepo:

| Comando             | Qué hace                                                |
| ------------------- | ------------------------------------------------------- |
| `npm run dev:api`   | API en modo desarrollo (`http://localhost:3000/api/v1`) |
| `npm run dev:web`   | Frontend con HMR (`http://localhost:5173`)              |
| `npm run build`     | Compila todos los workspaces                            |
| `npm run typecheck` | Comprueba tipos sin emitir archivos                     |
| `npm test`          | Ejecuta la suite de tests                               |

Por workspace:

```bash
npm -w apps/api run dev      # solo la API
npm -w apps/web run build    # solo el frontend
```

---

## Levantar el proyecto

```bash
# Terminal 1 - API
npm run dev:api

# Terminal 2 - Frontend
npm run dev:web
```

Verificar que responde:

```bash
curl http://localhost:3000/api/v1/health
# { "success": true, "data": { "status": "ok" } }
```

---

## Estructura

```text
admin-dashboard/
├── apps/
│   ├── api/                      backend
│   │   ├── src/
│   │   │   ├── config/           validación de variables de entorno
│   │   │   ├── controllers/      traducen HTTP
│   │   │   ├── services/         lógica de negocio
│   │   │   ├── repositories/     acceso a datos (único con Drizzle)
│   │   │   ├── middlewares/      auth, errores
│   │   │   ├── routes/           endpoints
│   │   │   ├── db/               esquema y migraciones
│   │   │   ├── types/            tipos del dominio
│   │   │   ├── utils/            helpers
│   │   │   ├── app.ts            monta la app (no escucha)
│   │   │   └── server.ts         abre el puerto
│   │   └── drizzle.config.ts
│   └── web/                      frontend React + Vite
├── package.json                  workspaces npm
└── README.md
```

**Arquitectura por capas:** `routes -> controllers -> services -> repositories -> PostgreSQL`.
Cada capa solo conoce a la inmediatamente inferior.

---

## API

Base: `/api/v1`

| Método | Ruta          | Descripción                    | Auth   |
| ------ | ------------- | ------------------------------ | ------ |
| GET    | `/health`     | Estado del servicio            | No     |
| POST   | `/auth/login` | Login -> devuelve JWT          | No     |
| GET    | `/users/me`   | Perfil del usuario autenticado | Bearer |

### Ejemplo

```bash
# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@adminhub.dev","password":"<password>"}'

# Endpoint protegido
curl http://localhost:3000/api/v1/users/me -H "Authorization: Bearer <token>"
```

### Formatos de respuesta

```json
{ "success": true, "data": { ... } }
{ "success": false, "error": { "code": "UNAUTHORIZED", "message": "..." } }
```

---

## Licencia

Proyecto de aprendizaje — DAW.
