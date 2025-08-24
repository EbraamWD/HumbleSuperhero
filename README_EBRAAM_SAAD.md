// Humble Superhero API - NestJS

// README.md
/**
# Humble Superhero API

This is a simple API built with NestJS that allows users to:
- Add a new superhero with a name, superpower, and humility score.
- Fetch a list of superheroes sorted by humility score in descending order.
- I've done a simple front end page with Vite + React just to use the apis in a funnier way (hope you appreciate the effort)

## API Endpoints
### `POST /superheroes` -- the values must be between 1 and 10 for validation
**Request Body:**
```json 
{
  "name": "Superhero Name",
  "superpower": "Superpower Description",
  "humilityScore": 5
}
```
**Response:**
```json
{
  "id": 1,
  "name": "Superhero Name",
  "superpower": "Superpower Description",
  "humilityScore": 5
}
```

### `GET /superheroes`
**Response:**
```json
[
  {
    "id": 1,
    "name": "Superhero Name",
    "superpower": "Superpower Description",
    "humilityScore": 5
  }
]
```

## Running Tests
To execute tests with Jest:
```bash
npm run test
```

## Collaboration
To expand this project, I would:
- Add a database (MongoDB, PostgreSQL) instead of an in-memory array.
- Implement authentication for securing the API.
- Improve front end to make UI and UX experience better and more engaging.

## If I Had More Time
- Implement pagination for large lists.
- Add an endpoint to update or delete superheroes.
- Improve test coverage with integration tests.
- I would have done a page to create teams with some superheroes and a good UI.