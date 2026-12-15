# N5 – Course Management REST API

**Name:** Mikko Catinguel  
**Section:** IV-BSIT C  
**Course:** ELEC 3 – Node.js Programming

## Description

A REST-style API built using Node.js and Express that manages course records through GET, POST, PUT, and DELETE requests. Course records are stored in an in-memory array.

## Installation and Execution

1. Run `npm install`.
2. Run `npm start`.
3. Open Postman and test the API.

Base URL: http://localhost:8000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/courses | Retrieve all courses |
| GET | /api/courses/:id | Retrieve a specific course |
| POST | /api/courses | Create a new course |
| PUT | /api/courses/:id | Update an existing course |
| DELETE | /api/courses/:id | Delete a course |

## HTTP Status Codes

- 200 – Successful request
- 201 – Successfully created
- 400 – Invalid request
- 404 – Resource not found
- 500 – Internal server error

## Data Storage

The application uses an array to store course records. Changes are reset when the server restarts.

## Technologies

Node.js, Express, JavaScript, JSON, and Postman.