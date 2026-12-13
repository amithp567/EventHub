# EventHub

EventHub is an event management and booking application. It provides a platform for users to discover events and manage their bookings. The backend is built with Django REST Framework and PostgreSQL, while the frontend provides the user interface.

> **Project status:** Update this README to match the final implementation before submitting. In particular, confirm the frontend commands and environment variables, add your final screenshots, and run the complete test suite.

## Features

- User registration and login using email and password.
- Role-based access for `SUPER_ADMIN`, `ADMIN`, and `USER` roles.
- Event listing and event management.
- Event search, filtering, and sorting.
- Event booking and seat availability management.
- Booking listing and cancellation/status management.
- JWT-based authentication.
- Automatic booking completion after the associated event has ended, using Celery, Celery Beat, and Redis.
- Backend validation and API error handling.

Only keep the features above that are implemented in the final version of the application.

## Technology Stack

### Backend
- Python
- Django
- Django REST Framework
- PostgreSQL
- Simple JWT
- Celery
- Redis

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS

Confirm the frontend dependencies against `package.json` and update this list if needed.

## Project Structure

The backend structure currently follows this layout:

```text
EventHub/
├── backend/
│   ├── requirements.txt
│   └── server/
│       ├── manage.py
│       ├── config/
│       └── apps/
│           ├── authentication/
│           ├── booking/
│           ├── common/
│           └── event/
└── frontend/
    ├── package.json
    └── src/
```

The frontend folder names above are illustrative. Adjust them to match the actual repository.

## Prerequisites

Install the following before setting up the project:

- Python 3.12
- Node.js and npm
- PostgreSQL 15 or later
- Redis
- Git

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/amithp567/EventHub
cd EventHub
```

### 2. Backend setup

Open a terminal in the repository root:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Move into the Django project directory:

```bash
cd server
```

Create a `.env` file in the location expected by your Django settings. A typical configuration is:

```env
SECRET_KEY=replace-with-a-secure-secret-key
DEBUG=True
ALLOWED_HOSTS=127.0.0.1,localhost

DB_NAME=eventhub_db
DB_USER=eventhub_user
DB_PASSWORD=replace-with-your-database-password
DB_HOST=localhost
DB_PORT=5432
CORS_ALLOWED_ORIGINS = http://localhost:5173,http://localhost:3000
ALLOWED_HOSTS = localhost,127.0.0.1
```

Make sure the variable names match the names read by `config/settings.py`. Do not commit real credentials or production secret keys.

Create the PostgreSQL database and user if they do not already exist. For example, open PostgreSQL:

```bash
sudo -u postgres psql
```

Then run SQL similar to the following, changing the password to your own:

```sql
CREATE USER eventhub_user WITH PASSWORD 'replace-with-your-database-password';
CREATE DATABASE eventhub_db OWNER eventhub_user;
```

Exit PostgreSQL:

```sql
\q
```

Run migrations and start the backend:

```bash
python manage.py migrate
python manage.py runserver
```

The backend development server will normally be available at:

```text
http://127.0.0.1:8000/
```

If your PostgreSQL server uses a different port, update `DB_PORT` accordingly.

### 3. Frontend setup

Open another terminal at the repository root. Change into the actual frontend directory:

```bash
cd frontend
npm install
```

Create the frontend environment file if the application uses one. For a Vite application, the API base URL may look like this:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

Use the exact variable name and API prefix expected by the frontend source code.

Start the frontend development server:

```bash
npm run dev
```

Vite normally prints the local frontend URL in the terminal (commonly `http://localhost:5173/`).

## Running Celery Background Jobs

EventHub uses Celery with Redis to run scheduled background work. The booking completion task checks whether the related event's end time (`event.date + event.duration`) has passed and changes eligible confirmed bookings to `COMPLETED`. Cancelled bookings are excluded.

Start Redis:

```bash
sudo systemctl start redis-server
redis-cli ping
```

The Redis command should return:

```text
PONG
```

Run the following processes in separate terminals. Run the Celery commands from the Django directory that contains `manage.py` and the `config` package.

**Terminal 1 — Django**

```bash
cd backend/server
source ../venv/bin/activate
python manage.py runserver
```

**Terminal 2 — Celery worker**

```bash
cd backend/server
source ../venv/bin/activate
celery -A config worker -l info
```

**Terminal 3 — Celery Beat scheduler**

```bash
cd backend/server
source ../venv/bin/activate
celery -A config beat -l info
```

The current Beat schedule is configured to run the booking completion task every 60 seconds. Redis, the Celery worker, and Celery Beat must be running for scheduled jobs to execute. Django can be started independently when you need the API.

## Screenshots

Add screenshots of the final running application to the repository, for example in `docs/screenshots/`. Replace the image paths below with the actual screenshot filenames.

### Home page

![EventHub home page](screenshots/home.png)

### Event listing and filtering

![Event listing](screenshots/event_list.png)

### Event details and booking

![Event details and booking](screenshots/event_detail.png)

### User authentication

![Login or registration page](screenshots/auth.png)

### Booking list

![Booking list](screenshots/booking_list.png)

> Add only screenshots from the final application. If a screen or feature is not implemented, remove its screenshot entry.

## Running Tests

Run backend tests from the directory containing `manage.py`:

```bash
python manage.py test
```

To run individual app test suites:

```bash
python manage.py test apps.authentication
python manage.py test apps.event
python manage.py test apps.booking
```

Run the frontend test command only if a test script is configured in `frontend/package.json`:

```bash
cd frontend
npm test
```

## Test Report

### Backend — Booking app

A recorded booking-app test run produced the following result:

Command:

```bash
python manage.py test apps.booking
```

Result:

```text
Found 15 test(s).
System check identified no issues (0 silenced).
...............
----------------------------------------------------------------------
Ran 15 tests in 0.369s

OK
```

| Metric | Result |
|---|---:|
| Test cases executed | 15 |
| Passed | 15 |
| Failed | 0 |
| Result | Passed |

This result applies to the booking app test run only. It is **not** a result for the complete backend test suite.

### Complete test suite

Run `python manage.py test` and replace this section with the actual output before submitting:

| Metric | Result |
|---|---|
| Total tests | Not yet recorded |
| Passed | Not yet recorded |
| Failed | Not yet recorded |
| Result | Not yet verified |

Do not claim that the full suite passed until you have run it successfully. If tests fail, report the actual failures and explain whether they are known or unresolved.

## My AI Usage

AI tools were used as development assistance during implementation and debugging.

### OpenAI GPT
- Assisted with Celery and Redis configuration.
- Assisted with writing and understanding the scheduled task that updates confirmed bookings to `COMPLETED` after the associated event ends.
- Helped investigate backend errors and logical issues.
- Assisted with password validation and API test debugging.
- Helped review and improve implementation explanations and documentation.

### Google Gemini
- Assisted with identifying logical errors.
- Assisted with reviewing code and suggesting corrections.

AI-generated suggestions were reviewed and adapted during development. The project code, integration, testing, and final decisions remain the developer's responsibility.

## Notes

- Keep `.env`, database passwords, secret keys, and other credentials out of version control.
- Ensure PostgreSQL, Redis, the Celery worker, and Celery Beat are available when testing the related backend functionality.
- Update this README whenever setup commands, environment variables, screenshots, or test results change.

## License

Add the license used by this repository. If the project does not have a license yet, specify that clearly before publishing it.
