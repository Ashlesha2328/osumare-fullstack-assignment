API Documentation – Task Management API

Base URL: "http://localhost:5000"

1. Get All Tasks

- Method: GET
- Endpoint: "/tasks"
- Description: Retrieves all tasks.

Success Response: 200 OK

[
  {
    "id": 1,
    "title": "Learn Node.js",
    "description": "Practice REST API development"
  }
]

2. Get Task by ID

- Method: GET
- Endpoint: "/tasks/:id"
- Description: Retrieves a specific task by its ID.

Example: "/tasks/1"

Success Response: 200 OK

{
  "id": 1,
  "title": "Learn Node.js",
  "description": "Practice REST API development"
}

Error Response: 404 Not Found

{
  "message": "Task not found"
}

3. Create a New Task

- Method: POST
- Endpoint: "/tasks"
- Description: Creates a new task.

Request Body:

{
  "title": "Learn Node.js",
  "description": "Practice REST API development"
}

Success Response: 201 Created

{
  "message": "Task created successfully",
  "task": {
    "id": 1,
    "title": "Learn Node.js",
    "description": "Practice REST API development"
  }
}

Error Response: 400 Bad Request

{
  "message": "Valid title and description are required"
}

4. Update a Task

- Method: PUT
- Endpoint: "/tasks/:id"
- Description: Updates an existing task.

Example: "/tasks/1"

Request Body:

{
  "title": "Learn Express.js",
  "description": "Build CRUD REST APIs"
}

Success Response: 200 OK

{
  "message": "Task updated successfully",
  "task": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Build CRUD REST APIs"
  }
}

5. Delete a Task

- Method: DELETE
- Endpoint: "/tasks/:id"
- Description: Deletes a task using its ID.

Example: "/tasks/1"

Success Response: 200 OK

{
  "message": "Task deleted successfully",
  "task": {
    "id": 1,
    "title": "Learn Express.js",
    "description": "Build CRUD REST APIs"
  }
}

Error Response: 404 Not Found

{
  "message": "Task not found"
}

HTTP Status Codes

Status Code| Description
200| Successful request
201| Task created successfully
400| Invalid request data
404| Task or route not found
