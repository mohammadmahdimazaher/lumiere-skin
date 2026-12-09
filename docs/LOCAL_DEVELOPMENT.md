# Local development

## Backend

1. Create and activate a Python virtual environment.
2. Install dependencies with `pip install -r requirements.txt` from the backend directory.
3. Run `python manage.py migrate`.
4. Create an admin user with `python manage.py createsuperuser`.
5. Start with `python manage.py runserver`.

The API is available at http://127.0.0.1:8000/api/v1/ and the admin at http://127.0.0.1:8000/admin/.

## Frontend

1. Run `npm install` in frontend.
2. Run `npm run dev`.
3. Open http://localhost:3000.

Copy the root `.env.example` values as needed. Never commit real environment files or credentials.
