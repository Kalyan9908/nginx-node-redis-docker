# Dockerized Microservices Architecture: NGINX + Node.js + Redis

A fully containerized, three-tier web application demonstrating reverse proxy routing, internal container networking, and stateful caching using Docker Compose.

## 🏗️ Architecture Overview

This project consists of three interconnected services:
1. **NGINX (Reverse Proxy):** Listens on port 80, serves static content, and securely routes `/api` traffic to the backend.
2. **Node.js (Backend API):** An Express server that processes incoming requests and communicates with the database over a secure Docker network.
3. **Redis (Database/Cache):** Stores application state (a hit counter) persistently.

## ✨ Key Features & DevOps Concepts
* **Infrastructure as Code:** Fully managed via `docker-compose.yml`.
* **Reverse Proxying:** Custom `default.conf` injected into NGINX via Docker Volume Mounts.
* **Secure Networking:** Containers communicate using Docker's internal DNS (no exposed database ports).
* **Configuration Management:** Secrets and environment variables injected dynamically via `.env`.

## 🛠️ Common Errors & Solutions (Troubleshooting)

During the development of this architecture, several real-world Docker and NGINX routing issues were encountered and resolved.

### 1. The "Docker Folder" Bug (Volume Mount Crash)
**Error:** `OCI runtime create failed... Are you trying to mount a directory onto a file (or vice-versa)?`
**Cause:** Docker attempted to bind-mount the NGINX `default.conf` file into the container. Because it could not find the file on the Windows host machine (often due to Windows hiding the `.txt` extension), Docker assumed it was supposed to be a directory and generated an empty folder named `default.conf`, which crashed the container.
**Solution:** 1. Delete the auto-generated `default.conf` folder on the host machine.
2. Create a genuine text file named exactly `default.conf` (ensuring it is not saved as `default.conf.txt`).
3. Run `docker-compose down` followed by `docker-compose up -d`.

### 2. Undefined Volume Error (Bind Mount Syntax)
**Error:** `service "web" refers to undefined volume nginx/default.conf: invalid compose project`
**Cause:** In `docker-compose.yml`, omitting the `./` prefix from a volume path tells Docker to look for a managed Named Volume instead of a local file.
**Solution:** Ensure the volume path explicitly uses the `./` prefix to denote a Bind Mount relative to the current directory:
```yaml
volumes:
  - ./default.conf:/etc/nginx/conf.d/default.conf
