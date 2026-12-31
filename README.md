# Musify

Musify is a work-in-progress music library web application built with Angular,
Express, and MongoDB. Its backend contains operations for users, artists, albums,
songs, images, and uploaded audio files. The Angular interface currently focuses
on registration, login, and user profile editing.

## Choose your guide

- **I just want to run it:** [Easy Docker guide](DOCKER.md). No programming tools
  or separately installed database are needed.
- **I want to develop it:** [Local development guide](DEVELOPMENT.md), including
  dependency installation, configuration, and live reload.

## Quick start

Install and start Docker, open a terminal in this folder, then run:

```sh
docker compose up --build -d --wait --wait-timeout 180
```

Open **http://localhost:4200**. Stop the services with `docker compose down`.
Database data and uploads are preserved.

## How the project works

```text
Browser → Angular → /api/ proxy → Express → MongoDB
```

The frontend sends requests to `/api/`. The Angular development server forwards
them to Express and removes the `/api` prefix. In Docker, services communicate by
their Compose names: `frontend`, `backend`, and `mongodb`.

The backend follows this structure:

```text
Controller → Business layer (BL) → Data access layer (DAO)
```

- **Controllers:** Inline arrow-function route handlers extract request data,
  call BL methods, and send HTTP responses.
- **BL:** Named functions handle business rules and coordinate operations.
- **DAO:** Named functions handle database queries and filesystem reads.
- **Entities:** Mongoose schemas describe stored users, artists, albums, and songs.

BL and DAO functions are exported through objects matching their filenames, such
as `ArtistBL` and `ArtistDAO`.

## Repository layout

| Location | Purpose |
| --- | --- |
| `backend/controllers/` | Express routes |
| `backend/businessLayer/bl/` | Business logic |
| `backend/businessLayer/entities/` | Mongoose schemas |
| `backend/dataAccessLayer/` | Database and file access |
| `backend/middlewares/` | Request middleware, including authentication |
| `backend/services/` | Supporting services, including JWT handling |
| `frontend/src/app/` | Angular components, services, and models |
| `compose.yaml` | Three-service local Docker setup |
| `DOCKER.md` | Beginner-friendly startup and troubleshooting |
| `DEVELOPMENT.md` | Local development instructions |

## Current status

Starting the containers and compiling Angular does not mean every application
feature is complete. The current source has known integration issues:

- Login is protected by authentication middleware, and that middleware and JWT
  handling contain errors.
- Registration and profile-update requests have field, header, or route
  mismatches with the backend.
- Some media and song routes have missing or mismatched parameters.

These issues can prevent the interface or account workflows from functioning
even when Docker reports healthy services. There are no seeded accounts or
sample music data. The Docker setup runs the development server for local use.
