Task Management REST API

Project Overview

This project is a basic RESTful API developed using Node.js and Express.js. It allows users to create, retrieve, update, and delete tasks.

Tasks are stored temporarily in an in-memory array. No database is required for this project.

Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

Project Structure

backend/
├── server.js
├── package.json
├── package-lock.json
└── node_modules/

Installation

1. Clone the repository.
2. Open the backend folder in VS Code.
3. Install dependencies:

npm install

Run the Server

node server.js

The server will run at:

"http://localhost:5000"

API Endpoints

Method| Endpoint| Description
GET| /tasks| Get all tasks
GET| /tasks/:id| Get task by ID
POST| /tasks| Create a task
PUT| /tasks/:id| Update a task
DELETE| /tasks/:id| Delete a task

Validation and Error Handling

- Title and description are required.
- Invalid or missing task details return 400 Bad Request.
- If a task is not found, the API returns 404 Not Found.
- Successful operations return appropriate HTTP status codes.

Testing

All API endpoints were tested using Postman.

Note

This project uses in-memory storage. Task data is lost when the server restarts.