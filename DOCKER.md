# Easy guide: run Musify on your computer

This guide is for people who do not write code. Docker runs the website, its
backend, and its database together, so you do not need to install Node.js,
Angular, or MongoDB separately.

Musify is still in development. You can start its services with these steps,
but account and interface features have [known limitations](README.md#current-status).

## 1. Install Docker

Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) for
your operating system and open it. Follow any setup or restart instructions
shown by the installer. Wait until Docker says its engine is running.

On Linux, Docker Engine with the Docker Compose plugin also works.

## 2. Get the project

1. Open the [Musify repository](https://github.com/avallelisboa/Musify).
2. Select **Code → Download ZIP**.
3. Extract the ZIP to a folder on your computer.
4. Open the extracted folder containing `compose.yaml`.

If someone has already given you the project folder, use that instead.

## 3. Open a terminal in the project folder

A terminal is a window where you paste commands.

- **Windows:** Open the folder in File Explorer, right-click an empty space,
  and select **Open in Terminal**.
- **macOS:** Open Terminal, type `cd ` (with a space), drag the project folder
  into the window, and press Enter.
- **Linux:** Open the folder in your file manager and choose **Open in Terminal**,
  or open a terminal and use `cd` to enter the folder.

Check that Docker is available:

```sh
docker compose version
```

You should see a version number.

## 4. Start Musify

Paste this command into the terminal and press Enter:

```sh
docker compose up --build -d --wait --wait-timeout 180
```

The first run needs an internet connection and may take several minutes to
download and build everything. Later starts are faster.

When the command finishes successfully, open:

**http://localhost:4200**

`localhost` means your own computer. You do not need to open the database or
backend addresses in your browser. You can close the terminal; the services
continue running in Docker.

## 5. Stop and start again

To stop Musify, run this from the same folder:

```sh
docker compose down
```

To start it again:

```sh
docker compose up -d --wait --wait-timeout 180
```

Your database and uploaded files remain stored when you stop the services.

After getting an updated copy of the code, rebuild:

```sh
docker compose up --build -d --wait --wait-timeout 180
```

## If something goes wrong

| What you see | What to do |
| --- | --- |
| `docker` is not recognized | Install Docker, then reopen your terminal. |
| Cannot connect to the Docker daemon | Open Docker Desktop and wait for its engine to start. |
| No configuration file found | Open the terminal in the folder containing `compose.yaml`. |
| Port is already allocated | Stop another copy of Musify or the application using port `4200`, `3977`, or `27017`. |
| Startup times out | Check the logs below. A slow first compilation may need more time; rerun the start command if compilation is still progressing. |
| Website cannot be reached | Check that Docker is running and all three services are healthy. Use `http://localhost:4200`, not HTTPS. |
| Blank interface or login/registration error | Check the project's [current limitations](README.md#current-status). Healthy containers do not verify account workflows. |

Show service status:

```sh
docker compose ps
```

Show recent diagnostic messages:

```sh
docker compose logs --tail 100
```

If you need help, share these messages and describe which step failed.

## Where the data lives

Docker stores MongoDB data and uploads in named volumes, normally
`musify_mongodb_data` and `musify_backend_uploads`. The prefix can differ if your
project folder has a different name.

`docker compose down` preserves these volumes. To deliberately erase **all
database data and uploaded files**, use:

```sh
docker compose down --volumes
```

## Service addresses

| Service | Default address on your computer |
| --- | --- |
| Angular website | `http://localhost:4200` |
| Express backend | `http://localhost:3977` |
| MongoDB | `mongodb://localhost:27017/backend` |

The root `.env` file can change the published backend and MongoDB ports through
`SERVERPORT` and `MONGOPORT`. Defaults work if that file is absent. The frontend
uses port `4200`; internal Docker service ports remain fixed.

For editing code and automatic reload, see [Local development](DEVELOPMENT.md).
