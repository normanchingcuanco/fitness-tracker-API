# s83 – Fitness Tracker API Specification

---

## 1. Project Overview

Create a simple Fitness Tracker API where users can:

- Register
- Login
- Retrieve their user details
- Add workouts
- Retrieve their own workouts
- Update workouts
- Delete workouts
- Mark workout status as completed

This is a personal app.

- No admin role
- No admin validation
- Only regular users
- Only email and password required
- Users can only access their own workout documents
- Do not pass id in the request body

---

## 2. Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- MongoDB Compass (desktop app)
- Mongoose
- JWT Authentication
- bcrypt
- Postman

---

## 3. Data Models

### 3.1 User Model

**Requirements**

- Only regular users
- Only email and password required
- No admin role

**Schema Fields**

| Field     | Type   | Required | Notes |
|-----------|--------|----------|-------|
| email     | String | Yes      | Must be unique |
| password  | String | Yes      | Must be hashed |
| createdOn | Date   | Yes      | Default: Date.now |

---

### 3.2 Workout Model

Each workout document must include:

- name
- duration
- dateAdded
- status

**Schema Fields**

| Field     | Type     | Required | Notes |
|----------|----------|----------|-------|
| userId   | ObjectId | Yes      | Reference to User |
| name     | String   | Yes      | Workout name |
| duration | String   | Yes      | Duration |
| dateAdded| Date     | Yes      | Default: Date.now |
| status   | String   | Yes      | Default: "pending" |

---

## 4. Authentication Rules

- JWT-based authentication
- Token required for protected routes
- Users can only access their own workout documents
- Password must be hashed
- User identity extracted from JWT
- Do not pass id in request body

---

## 5. Endpoints (STRICTLY FOLLOW TEMPLATE)

### fitnessApp.json

{
    "endpoints": {
        "login": "/login",
        "register": "/register",
        "addWorkout": "/addWorkout",
        "getMyWorkouts": "/getMyWorkouts",
        "updateWorkout": "/updateWorkout",
        "deleteWorkout": "/deleteWorkout",
        "completeWorkoutStatus": "/completeWorkoutStatus"
    }
}

## 6. API Routes

### USER ROUTES

---

### POST /register

Registers a new user.

**Request Body**

- email
- password

**Success Response (201 Created)**

{
    "message": "User registered successfully"
}


**Error Responses**

- 400 Bad Request
- 409 Conflict

---

### POST /login

Authenticates user.

**Request Body**

- email
- password

**Success Response (200 OK)**


{
    "access": "<JWT token>"
}


**Error Responses**

- 400 Bad Request
- 401 Unauthorized

---

### GET /users/details

Retrieves authenticated user details.

**Headers**

Authorization: Bearer `<token>`

**Success Response (200 OK)**


{
    "_id": "...",
    "email": "...",
    "createdOn": "..."
}


**Error Responses**

- 401 Unauthorized

---

## WORKOUT ROUTES (PROTECTED)

All workout routes require JWT authentication.

---

### POST /addWorkout

Adds a workout for the logged-in user.

**Request Body**

- name
- duration

**Success Response (201 Created)**


{
    "message": "Workout successfully added"
}


**Error Responses**

- 400 Bad Request
- 401 Unauthorized

---

### GET /getMyWorkouts

Returns all workouts belonging to the logged-in user.

**Success Response (200 OK)**


[
    {
        "_id": "...",
        "name": "...",
        "duration": "...",
        "dateAdded": "...",
        "status": "pending"
    }
]


**Error Responses**

- 401 Unauthorized

---

### PUT /updateWorkout

Updates workout details.

**Request Body**

- workoutId
- name (optional)
- duration (optional)

**Success Response (200 OK)**


{
    "message": "Workout successfully updated"
}


**Error Responses**

- 400 Bad Request
- 404 Not Found
- 401 Unauthorized

---

### DELETE /deleteWorkout

Deletes a workout.

**Request Body**

- workoutId

**Success Response (200 OK)**


{
    "message": "Workout successfully deleted"
}


**Error Responses**

- 404 Not Found
- 401 Unauthorized

---

### PATCH /completeWorkoutStatus

Updates workout status to completed.

**Request Body**

- workoutId

**Success Response (200 OK)**


{
    "message": "Workout status successfully updated to completed"
}


**Error Responses**

- 404 Not Found
- 401 Unauthorized

---

## 7. HTTP Status Codes

All routes must return appropriate HTTP status codes:

- 200 OK
- 201 Created
- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 409 Conflict
- 500 Internal Server Error

---

## 8. Deployment Requirements (Render)

- Hosted in Render
- Free tier selected
- Environment: Node
- Region: Singapore
- Build Command: `npm install`
- Start Command: `node index.js`