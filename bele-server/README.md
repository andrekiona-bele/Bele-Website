# Bele Platform Local Setup

To run or deploy just the Django marketing website, follow the [marketing website deployment guide](deploy/README.md).

This repo is split into two apps:

- `bele-server` - Django backend, GraphQL API, OIDC auth provider, and the marketing website app.
- `bele-frontend` - Vite + React web app.

## Project layout

- `bele-server/src` - Django source root.
- `bele-server/src/website` - marketing website Django app.
- `bele-server/src/beletechno_server` - core backend apps.
- `bele-frontend/src` - React frontend source.

## Prerequisites

Install these first:

- Python 3.12+ or 3.13
- Node.js 20+
- npm 10+
- PostgreSQL 15+ running locally

## Backend setup

### 1. Go to the backend folder

```powershell
cd C:\Projects\Programming\Bele Technology\bele-web\bele-server
```

### 2. Create a virtual environment

```powershell
python -m venv .venv
```

### 3. Activate the virtual environment

PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Command Prompt:

```bat
.\.venv\Scripts\activate.bat
```

Important:

- Do not rely only on the `(.venv)` prompt.
- On Windows, always prefer the explicit project Python path shown below.
- Verify with `where.exe python` if you suspect another project venv is taking precedence.

### 4. Install backend dependencies

Use the project venv explicitly:

```powershell
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

### 5. Create the backend env file

```powershell
Copy-Item src\env-example src\.env
```

Default local values in `src/env-example` expect:

- PostgreSQL host: `localhost`
- PostgreSQL database: `bele_dev`
- PostgreSQL user: `bele`
- PostgreSQL password: `bele_dev_password`
- Frontend URL: `http://localhost:5173`
- Backend URL: `http://localhost:8000`

Update `src/.env` if your local database or ports are different.

### 6. Run migrations

```powershell
.\.venv\Scripts\python.exe .\src\manage.py migrate
```

### 7. Create local OIDC clients and test users

```powershell
.\.venv\Scripts\python.exe .\src\manage.py setup_oidc_client
```

This seeds:

- OIDC client: `client-portal`
- OIDC client: `sales-portal`
- Test salesperson: `sales.test / SalesTest123!`
- Django superuser: `admin / AdminTest123!`

### 8. Start the backend

```powershell
.\.venv\Scripts\python.exe .\src\manage.py runserver 127.0.0.1:8000
```

Backend URLs:

- Marketing website: `http://127.0.0.1:8000/`
- Status check: `http://127.0.0.1:8000/status/`
- GraphQL: `http://127.0.0.1:8000/graphql/`
- OIDC provider base: `http://127.0.0.1:8000/openid/`
- Django admin: `http://127.0.0.1:8000/admin/`

## Frontend setup

### 1. Open a new terminal and go to the frontend folder

```powershell
cd C:\Projects\Programming\Bele Technology\bele-web\bele-frontend
```

### 2. Install frontend dependencies

```powershell
npm install
```

### 3. Create a frontend env file

Create `bele-frontend/.env.local` with:

```env
VITE_APP_URL=http://localhost:5173
VITE_GRAPHQL_URL=http://localhost:8000/graphql/
VITE_OIDC_AUTHORITY=http://localhost:8000/openid
VITE_OIDC_CLIENT_ID_CLIENT_PORTAL=client-portal
VITE_OIDC_CLIENT_ID_SALES_PORTAL=sales-portal
```

### 4. Start the frontend

```powershell
npm run dev
```

Frontend URL:

- Web app: `http://localhost:5173/`

## Run both apps together

Terminal 1, backend:

```powershell
cd C:\Projects\Programming\Bele Technology\bele-web\bele-server
.\.venv\Scripts\python.exe .\src\manage.py runserver 127.0.0.1:8000
```

Terminal 2, frontend:

```powershell
cd C:\Projects\Programming\Bele Technology\bele-web\bele-frontend
npm run dev
```

Then open:

- Marketing website: `http://127.0.0.1:8000/`
- Web app: `http://localhost:5173/`

## Optional backend asset build

If you change backend Vite-managed assets inside `bele-server`, run:

```powershell
cd C:\Projects\Programming\Bele Technology\bele-web\bele-server
npm install
npm run build
```

## Useful commands

Backend check:

```powershell
cd C:\Projects\Programming\Bele Technology\bele-web\bele-server
.\.venv\Scripts\python.exe .\src\manage.py check
```

Backend migrations:

```powershell
cd C:\Projects\Programming\Bele Technology\bele-web\bele-server
.\.venv\Scripts\python.exe .\src\manage.py migrate
```

Frontend production build:

```powershell
cd C:\Projects\Programming\Bele Technology\bele-web\bele-frontend
npm run build
```

## Notes

- The backend and frontend are configured to work together locally on ports `8000` and `5173`.
- The backend uses a single shared `requirements.txt` at `bele-server/requirements.txt`.
- If PostgreSQL is not running or `DATABASE_URL` is wrong, the backend will fail on migrations or startup.
- If `where.exe python` points to another project, keep using `.\.venv\Scripts\python.exe` explicitly.
