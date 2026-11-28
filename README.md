# AdminHub

Dashboard de administración full stack — gestión de usuarios, roles y permisos con autenticación
JWT, arquitectura por capas y panel de administración.

![Node.js](https://img.shields.io/badge/Node.js_24-3C873A?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-1E1E1E?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL_18-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript_7-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Zod](https://img.shields.io/badge/Zod_4-3E67B1?style=for-the-badge&logo=zod&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest_5-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)

---

## Tabla de contenidos

- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Scripts disponibles](#scripts-disponibles)
- [Desarrollo](#desarrollo)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Arquitectura](#arquitectura)
- [API](#api)
- [Convenciones](#convenciones)
- [Decisiones técnicas](#decisiones-técnicas)
- [Solución de problemas](#solución-de-problemas)
- [Estado actual](#estado-actual)
- [Roadmap](#roadmap)

---

## Requisitos

| Herramienta | Versión mínima | Verificar con    |
| ----------- | -------------- | ---------------- |
| Node.js     | 24             | `node -v`        |
| npm         | 11             | `npm -v`         |
| PostgreSQL  | 18             | `psql --version` |

## Instalación

```bash
# 1. Dependencias de todos los workspaces
npm install

# 2. Variables de entorno
cp apps/api/.env.example apps/api/.env
```
