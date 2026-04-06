# Express Authentication Project

A simple REST API built with ExpressJS that demonstrates user registration, login, and protected routes using a JSON file for storage.

## Setup
1. Clone the repository.
2. Run `npm install`.
3. Start the server: `node server.js`.

## API Usage
- **Register**: `POST /auth/register` (body: `{ "username": "...", "password": "..." }`)
- **Login**: `POST /auth/login` (returns a `dummy-token`)
- **Profile**: `GET /profile` (requires `Authorization: dummy-token` header)

## Testing the API (in new terminal)
- **Register:** `curl -X POST http://localhost:3000/auth/register -H "Content-Type: application/json" -d '{"username":"john","password":"1234"}'`
- **Login:** `curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d '{"username":"john","password":"1234"}'`
- **Access the Profile Protected Route:** `curl -X GET http://localhost:3000/profile -H "Authorization: dummy-token"`