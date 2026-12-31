# Musify frontend

Angular 13 application containing account registration, login, and profile UI.

- [Project overview and current status](../README.md)
- [Local development setup](../DEVELOPMENT.md)
- [Run the full application with Docker](../DOCKER.md)

Use Node.js 16 for compatibility with this Angular version. After installing
dependencies with `npm ci` and creating the local proxy configuration described
in the development guide:

```sh
npm start -- --proxy-config proxy.local.conf.json
```

Open `http://localhost:4200`. The local proxy forwards `/api/` to Express on
`localhost:3977`. Docker uses `proxy.conf.json`, which targets `backend:3977`.

## Other commands

```sh
npm run build
npm test
npm run ng -- generate component component-name
```

Build output goes to `dist/client/`. Tests use Karma/Jasmine and require Chrome.
There is no configured end-to-end test runner.
