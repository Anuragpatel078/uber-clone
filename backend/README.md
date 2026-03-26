# API Documentation

## User Registration

### Endpoint: `POST /users/register`

### Description
This endpoint allows users to register a new account by providing their full name, email, and password. The system validates the input data, hashes the password for security, and returns a JWT token along with the user details upon successful registration.

### Request
- **Method**: POST
- **Content-Type**: application/json

#### Request Body
The request body must be a JSON object containing the following fields:

- `fullname` (object, required):
  - `firstname` (string, required): The user's first name. Must be at least 3 characters long.
  - `lastname` (string, optional): The user's last name. Must be at least 3 characters long if provided.
- `email` (string, required): A valid email address.
- `password` (string, required): The user's password. Must be at least 6 characters long.

Example request body:
```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "securepassword123"
}
```

### Response

#### Success (Status Code: 201)
If the registration is successful, the endpoint returns a JSON object with the JWT token and user details.

Example response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "60d5ecb74b24c72b8c8b4567",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com"
  }
}
```

#### Error (Status Code: 400)
If there are validation errors, the endpoint returns a JSON object with an array of error messages.

Example response:
```json
{
  "errors": [
    {
      "msg": "Invalid Email",
      "param": "email",
      "location": "body"
    },
    {
      "msg": "first name must be at least 3 characters long",
      "param": "fullname.firstname",
      "location": "body"
    },
    {
      "msg": "password must be at least 6 characters long",
      "param": "password",
      "location": "body"
    }
  ]
}
```

## User Login

### Endpoint: `POST /users/login`

### Description
This endpoint allows existing users to log in with email and password. On success, it returns a JWT token and the user data.

### Request
- **Method**: POST
- **Content-Type**: application/json

#### Request Body
- `email` (string, required): A valid registered email address.
- `password` (string, required): The account password.

Example request body:
```json
{
  "email": "john.doe@example.com",
  "password": "securepassword123"
}
```

### Response

#### Success (Status Code: 200)
```json
{
  "token": "eyJhb...",
  "user": {
    "_id": "60d5ecb74b24c72b8c8b4567",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com"
  }
}
```

#### Error (Status Code: 401)
- invalid email or password

#### Error (Status Code: 400)
- validation errors in request body

## User Profile

### Endpoint: `GET /users/profile`

### Description
Protected endpoint returning the current logged-in user profile. Requires JWT bearer token in `Authorization: Bearer <token>` or cookie `token`.

### Request
- **Method**: GET
- **Headers**:
  - `Authorization: Bearer <token>`

### Response
#### Success (Status Code: 200)
```json
{
  "_id": "60d5ecb74b24c72b8c8b4567",
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "socketId": null
}
```

#### Error (Status Code: 401)
- Unauthorized (missing/invalid/expired token)

#### Error (Status Code: 404)
- User not found

## User Logout

### Endpoint: `GET /users/logout`
### Description
Invalidates the current JWT by adding it to blacklist and clearing the token cookie.

### Request
- **Method**: GET
- **Headers**:
  - `Authorization: Bearer <token>` or cookie `token`

### Response
#### Success (Status Code: 200)
```json
{
  "message": "logged out"
}
```

#### Error (Status Code: 401)
- Unauthorized (missing/invalid/expired token)

## Captain Registration

### Endpoint: `POST /captains/register`

### Description
This endpoint allows captains to register a new account by providing their full name, email, password, and vehicle details. The system validates the input data, hashes the password for security, and returns a JWT token along with the captain details upon successful registration.

### Request
- **Method**: POST
- **Content-Type**: application/json

#### Request Body
The request body must be a JSON object containing the following fields:

- `fullname` (object, required):
  - `firstname` (string, required): The captain's first name. Must be at least 3 characters long.
  - `lastname` (string, optional): The captain's last name. Must be at least 3 characters long if provided.
- `email` (string, required): A valid email address.
- `password` (string, required): The captain's password. Must be at least 6 characters long.
- `vehicle` (object, required):
  - `color` (string, required): The vehicle color. Must be at least 3 characters long.
  - `plate` (string, required): The vehicle plate number. Must be at least 3 characters long.
  - `capacity` (integer, required): The vehicle capacity. Must be at least 1.
  - `vehicleType` (string, required): The type of vehicle. Must be one of: 'car', 'motorcycle', 'auto'.

Example request body:
```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "securepassword123",
  "vehicle": {
    "color": "red",
    "plate": "ABC123",
    "capacity": 4,
    "vehicleType": "car"
  }
}
```

### Response

#### Success (Status Code: 201)
If the registration is successful, the endpoint returns a JSON object with the JWT token and captain details.

Example response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "captain": {
    "_id": "60d5ecb74b24c72b8c8b4567",
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com",
    "status": "inactive",
    "vehicle": {
      "color": "red",
      "plate": "ABC123",
      "capacity": 4,
      "vehicleType": "car"
    }
  }
}
```

#### Error (Status Code: 400)
If there are validation errors or the captain already exists, the endpoint returns a JSON object with an array of error messages or an error message.

Example response for validation errors:
```json
{
  "errors": [
    {
      "msg": "Invalid Email",
      "param": "email",
      "location": "body"
    },
    {
      "msg": "first name must be at least 3 characters long",
      "param": "fullname.firstname",
      "location": "body"
    },
    {
      "msg": "password must be at least 6 characters long",
      "param": "password",
      "location": "body"
    },
    {
      "msg": "color must be at least 3 characters long",
      "param": "vehicle.color",
      "location": "body"
    },
    {
      "msg": "plate must be at least 3 characters long",
      "param": "vehicle.plate",
      "location": "body"
    },
    {
      "msg": "capacity must be at least 1",
      "param": "vehicle.capacity",
      "location": "body"
    },
    {
      "msg": "vehicle type must be car, motorcycle or auto",
      "param": "vehicle.vehicleType",
      "location": "body"
    }
  ]
}
```

Example response for existing captain:
```json
{
  "message": "captain with this email already exists"
}
```

