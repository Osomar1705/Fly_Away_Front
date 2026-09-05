<div align="center">

# ✈️ Fly Away — Web Client

**React front-end for the Fly Away flight booking platform.**
*Front-end React para la plataforma de reservas de vuelos Fly Away.*

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

</div>

---

## 🌟 Overview

A small, typed SPA that talks to the [**Fly Away API**](https://github.com/Osomar1705/fly-away-travel). Four screens cover the whole flow:

| Component | Does |
| --- | --- |
| `Register.tsx` | Account creation |
| `Login.tsx` | Credential exchange, stores the JWT |
| `FlightSearch.tsx` | Search available flights and book a seat |
| `MyBookings.tsx` | List and manage the user's reservations |

All HTTP lives in `src/api.ts`, which attaches the bearer token to every request — components stay free of transport concerns.

---

## 🚀 Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

The backend is expected at `http://localhost:8080`. Start [fly-away-travel](https://github.com/Osomar1705/fly-away-travel) first.

```bash
npm run build      # production bundle
```

---

## 🇪🇸 En español

SPA tipada que consume la [API de Fly Away](https://github.com/Osomar1705/fly-away-travel). Cuatro pantallas cubren el flujo completo: registro, login, búsqueda de vuelos con reserva, y mis reservas.

Todo el HTTP vive en `src/api.ts`, que adjunta el token JWT en cada petición, así los componentes no saben nada de transporte.

Para correrlo: `npm install && npm run dev` (con el backend levantado en el puerto 8080).

---

<div align="center">

Built by [**Osmar Vilchez Aguirre**](https://github.com/Osomar1705) · UTEC 🇵🇪

</div>
