Backend Development Assignment Report

Project Title

Task Management REST API

1. Introduction

The objective of this project is to develop a basic RESTful API using Node.js and Express.js to manage a collection of tasks.

The API supports creating, retrieving, updating, and deleting tasks.

2. Technologies Used

- Node.js – JavaScript runtime environment.
- Express.js – Framework for building REST APIs.
- JavaScript – Programming language.
- Postman – API testing tool.

3. Approach and Implementation

The project was implemented using Express.js.

An in-memory array was used to store task objects. Each task contains:

- ID
- Title
- Description

A unique incremental ID is assigned whenever a new task is created.

The application provides five API endpoints to perform CRUD operations.

4. Algorithm and Logic

Create Task

1. Receive title and description from the request body.
2. Validate the required fields.
3. Generate a new task ID.
4. Add the task to the array.
5. Return the created task.

Retrieve Tasks

1. Read the tasks array.
2. Return all available tasks.
3. For a specific ID, search the array using the task ID.
4. Return the task or a not-found response.

Update Task

1. Receive the task ID from the URL.
2. Search for the task in the array.
3. Validate the updated title and description.
4. Update the existing task.
5. Return the updated task.

Delete Task

1. Receive the task ID.
2. Find the task index in the array.
3. Remove the task using the array operation.
4. Return the deleted task.

5. Error Handling

The application handles the following errors:

- Missing or invalid title and description.
- Task ID not found.
- Invalid API route.

Appropriate HTTP status codes are returned for these cases.

6. Testing

The APIs were tested using Postman.

The following operations were tested:

- Create Task
- Retrieve All Tasks
- Retrieve Task by ID
- Update Task
- Delete Task
- Invalid Task ID
- Empty required fields

7. Conclusion

This project demonstrates the implementation of basic RESTful API operations using Node.js and Express.js.

It provides practical understanding of HTTP methods, request handling, validation, in-memory data storage, and error handling.

8. Future Improvements

- Add database integration.
- Implement pagination.
- Add sorting and filtering.
- Implement authentication and authorization.