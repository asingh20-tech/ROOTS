# Roots

Roots is a collaborative family tree web app built for a SUNY Oswego software engineering project. Families can map relationships across generations, keep photos and records with the people they belong to, and invite relatives to help fill in the tree.

[Visit the live app on Render](https://roots-web-app.onrender.com/)

## Features

- **Explore a family tree.** Pan and zoom across generations, search for someone by name, and follow parent, adoptive parent, spouse, and sibling connections.
- **Keep a profile for each person.** Select a relative to see their birth and death dates, relationships, photo, and documents. Tree owners can upload portraits and attach PDF, JPEG, or PNG records.
- **Invite relatives.** Owners can share a seven-day invitation link or download its QR code. A relative can sign in and join the tree as a collaborator. Owners can revoke links early.
- **Review changes together.** Collaborators can suggest people, relationships, and documents, propose edits to people they contributed, and track or withdraw pending requests. The owner approves or rejects each suggestion.
- **Switch between light and dark mode.** Roots remembers the choice in your browser.

## Tech Stack

The frontend uses React, TypeScript, React Router, and Tailwind CSS. Vite serves it during development and forwards `/api` requests to Django. Django REST Framework provides the API, django-allauth handles Google sign-in, and PostgreSQL stores trees, profiles, relationships, and contributions.

Django checks tree access before serving photos or documents. Local development stores uploads in `backend/private_media/` by default. A deployment can use a private Supabase Storage bucket through its S3-compatible API.

Roots is hosted on Render. The Docker image packages the React build with Django. Gunicorn runs the application, and WhiteNoise serves static assets. [Dockerfile](Dockerfile)

## Getting Started

For local development, use Python 3.12, Node.js 22 with npm, and a running PostgreSQL 16 server with its command-line tools. These are the versions used in [CI](.github/workflows/ci.yml). The commands below use a macOS or Linux shell.

### 1. Clone the project and install dependencies

```sh
git clone https://github.com/asingh20-tech/roots-web-app.git
cd roots-web-app
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements.txt
(cd frontend && npm ci)
cp .env.example .env
```

### 2. Create the database and configure Django

On a fresh PostgreSQL instance, run these commands as a PostgreSQL administrator. Choose a local password at the prompt. The `--createdb` privilege lets Django create a separate database when running tests.

```sh
createuser --pwprompt --createdb roots
createdb --owner=roots roots
```

Edit the `.env` file in the repository root. Set `POSTGRES_PASSWORD` to the password you chose and keep `POSTGRES_DB=roots`, `POSTGRES_USER=roots`, `POSTGRES_HOST=localhost`, and `POSTGRES_PORT=5432` for this setup. If your shell sets `DATABASE_URL`, Django uses it in preference to those values.

Keep `DJANGO_DEBUG=True` for local HTTP. Generate a secret key with the active virtual environment and paste the output into `DJANGO_SECRET_KEY` in `.env`. Keep this file private.

```sh
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

### 3. Apply migrations and start the app

In the first terminal, from the repository root with the virtual environment active, run the backend.

```sh
cd backend
python manage.py migrate
python manage.py runserver
```

In a second terminal, start the frontend from the repository root.

```sh
cd frontend
npm run dev
```

Open [Roots on localhost](http://localhost:5173/). Vite expects Django on port 8000. You can visit the landing page and run the tests without Google credentials. To sign in through the app and create or join a tree, configure Google below.

### Optional integrations

Set these in the root `.env` and restart Django after making changes. The [environment example](.env.example) lists the settings.

- **Google sign-in.** Create a Google OAuth web application client with `http://localhost:8000/accounts/google/login/callback/` as an authorized redirect URI. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` to that client's values.
- **Copy invitation links later.** To let owners reopen the dialog and copy an active link again, generate an `INVITATION_TOKEN_KEY` with the command in the environment example. Owners can share newly created invitations with or without this key.
- **Supabase uploads.** Set `STORAGE_BACKEND=s3` and supply `STORAGE_BUCKET`, `STORAGE_ENDPOINT`, `STORAGE_ACCESS_KEY`, `STORAGE_SECRET_KEY`, and `STORAGE_REGION` from the bucket's S3 configuration. Leave these unset to use local file storage.

## Running Tests

From the repository root with the virtual environment active and PostgreSQL running, check for missing migrations and run the Django tests.

```sh
cd backend
python manage.py makemigrations --check --dry-run
python manage.py test --noinput
```

In a separate terminal, from the repository root, run the frontend tests with Vitest. CI also checks TypeScript and the production build.

```sh
cd frontend
npm test
npx tsc -p tsconfig.app.json --noEmit
npm run build
```

## Contributors

| Team member | Role |
| --- | --- |
| Aditya Raj Singh | Project lead and full-stack engineer |
| Brayden Smith | Full-stack engineer |
| Karen Veeraswamy | Frontend developer |
| Ben Chauder | Testing and deployment |

The invitation QR preview adapts xscanzm's MIT-licensed Magic Tree renderer. The upstream project credits icqr as its inspiration. [Renderer provenance](frontend/src/vendor/magic-tree/PROVENANCE.md) · [MIT notice](frontend/static/licenses/magic-tree-qr.txt)

The QR encoder uses the MIT-licensed `qrcode` package, credited to Ryan Day. [Package notice](frontend/static/licenses/qrcode.txt)
