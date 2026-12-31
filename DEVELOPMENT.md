# Local development

See the [project overview](README.md) for architecture and current limitations.
The [Docker guide](DOCKER.md) runs all services without installing development
tools. This guide runs Express and Angular on your computer for automatic reload,
with MongoDB in Docker.

Commands below use Bash, available on Linux, macOS, and Windows through WSL.
Run them in the indicated directories.

## Prerequisites

- Git.
- Docker Engine or Docker Desktop with Docker Compose.
- Node.js and npm. The Docker setup uses **Node.js 22 for Express** and
  **Node.js 16 for Angular 13**. Use a Node version manager such as
  [nvm](https://github.com/nvm-sh/nvm) to select these per terminal.

A globally installed Angular CLI is unnecessary; npm scripts use the version
installed in `frontend/node_modules`.

## 1. Get the source

```sh
git clone https://github.com/avallelisboa/Musify.git
cd Musify
```

If the full Docker stack is running, stop it first to free the ports:

```sh
docker compose down
```

This preserves database and upload volumes.

## 2. Start MongoDB

From the project root:

```sh
docker compose up -d --wait mongodb
```

The database is available at `mongodb://localhost:27017/backend` by default.
If root `.env` sets a different `MONGOPORT`, use that published port in the local
backend's `MONGO_URL`.

You can instead use an existing local MongoDB installation and skip this step.
Use a connection URL pointing to your chosen instance.

## 3. Start Express

In a terminal at the project root:

```sh
nvm install 22
nvm use 22
cd backend
npm ci
mkdir -p uploads/users uploads/artist uploads/artists uploads/album uploads/albums uploads/songs
SERVERPORT=3977 MONGO_URL=mongodb://localhost:27017/backend npm start
```

Keep this terminal open. `npm start` runs Nodemon, which restarts Express when
backend files change. The server listens at `http://localhost:3977`.

The upload folders match the paths currently used by the application, including
both singular and plural artist/album directory names.

### Backend configuration

| Variable | Purpose |
| --- | --- |
| `SERVERPORT` | Express listening port; use `3977` for this guide. |
| `MONGO_URL` | Complete MongoDB connection URL. Takes precedence over `MONGOPORT`. |
| `MONGOPORT` | Used in `mongodb://localhost:<port>/backend` when `MONGO_URL` is absent. |

You may put these variables in `backend/.env` instead of supplying them in the
command. When launched from `backend/`, dotenv reads `backend/.env`, not the root
`.env` that Docker Compose uses.

## 4. Start Angular

In another terminal at the project root:

```sh
nvm install 16
nvm use 16
cd frontend
npm ci
```

Create a file named `proxy.local.conf.json` in `frontend/` with this content:

```json
{
  "/api": {
    "target": "http://localhost:3977",
    "secure": false,
    "changeOrigin": true,
    "pathRewrite": {
      "^/api": ""
    }
  }
}
```

This is a local configuration file. Keep the existing `proxy.conf.json` for
Docker: its `backend` hostname is only resolvable inside the Compose network.
If you change Express's port, update the local proxy target to match.

Start Angular:

```sh
npm start -- --proxy-config proxy.local.conf.json
```

Open **http://localhost:4200**. Angular reloads when frontend source files change.
Requests such as `/api/register` are forwarded to Express as `/register`.

## 5. Verify the setup

The browser should be able to retrieve the Angular page. To check the proxy and
backend without creating any data, run:

```sh
curl -X POST http://localhost:4200/api/register \
  -H 'Content-Type: application/json' \
  -d '{}'
```

Expected response:

```json
{"message":"The name, the last name and the email cannot be empty"}
```

This confirms HTTP routing and validation, not a complete registration or login
workflow. See [current limitations](README.md#current-status) for existing
application issues.

Check MongoDB independently:

```sh
docker compose exec mongodb mongosh --quiet --eval "db.adminCommand('ping')"
```

Run that command from the project root. A result containing `ok: 1` means MongoDB
is responding.

## Everyday commands

| Task | Directory | Command |
| --- | --- | --- |
| Start backend with auto-restart | `backend/` | `npm start` (supply environment variables as above) |
| Start frontend with local proxy | `frontend/` | `npm start -- --proxy-config proxy.local.conf.json` |
| Build Angular | `frontend/` | `npm run build` |
| Run Angular tests | `frontend/` | `npm test` |
| Show database logs | Project root | `docker compose logs -f mongodb` |
| Stop database | Project root | `docker compose stop mongodb` |
| Rebuild full Docker stack | Project root | `docker compose up --build -d --wait --wait-timeout 180` |

Angular builds are written to `frontend/dist/client/`. Angular tests use
Karma/Jasmine and require a Chrome installation. The backend's `npm test` is
currently a placeholder that exits with an error; no backend test suite is
configured. There is no configured end-to-end test runner.

Stop local servers with **Ctrl+C** in their terminals. In full Docker mode,
source is copied into images, so changes require a rebuild rather than triggering
live reload.

## Working with the code

- Keep request extraction and HTTP responses in inline controller handlers.
- Put business operations in the corresponding `<Entity>BL.js`.
- Put database and filesystem access in `<Entity>DAO.js`.
- Use named `function` declarations in BL and DAO, exported through an object
  matching the filename.
- Follow `Controller → BL → DAO`; pass data rather than Express `req` and `res`
  into lower layers.

The first database starts empty. No seed command or default account is provided.
Local backend uploads are stored in `backend/uploads`; Docker backend uploads
live in the Compose volume. These are separate storage locations.
