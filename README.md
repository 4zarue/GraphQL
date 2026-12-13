## Setup
1. Run `npm init -y`
2. Run `npm install`

## Overview
GraphQL API for managing users and todo tasks. It
uses Apollo Server's standalone HTTP server, MariaDB for persistence,
and JWT bearer tokens for authentication.

Endpoint: `http://localhost:4000/`
HTTP method: `POST`
Transport: HTTP

## Running the API
Loads environment variables through `dotenv`.
Start the application with: `node app.js`

## Authentication
The API uses JWT bearer tokens.

## Apollo
# Get all users
query GetUsers {
  getAllUsers {
    id
    name
  }
}
# Get user by ID
query GetUserById($id: ID!) {
  getUserById(id: $id) {
    id
    name
  }
}
# Login
mutation Login($username: String!, $password: String!) {
  login(username: $username, password: $password) {
    username
    access_token
    token_type
    expires_in
  }
}
# Add user
mutation AddUser($name: String!) {
  addUser(name: $name) {
    id
    name
  }
}

## Some issue on todo's that I couldn't figure out, maybe somehow related to the database and how to interact with it or I'm just using some wrong words

# Get all todos
query GetTodos {
  getAllTodos {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
# Get todo by ID
query GetTodoById($id: ID!) {
  getTodoById(id: $id) {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
# Add todo
mutation AddTodo($input: AddTodoInput!) {
  addTodo(input: $input) {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
# Update todo
mutation UpdateTodo($input: UpdateTodoInput!) {
  updateTodo(input: $input) {
    id
    title
    description
    state
    dueDate
    createdAt
    updatedAt
  }
}
# Delete todo
mutation DeleteTodo($id: ID!) {
  deleteTodo(id: $id)
}
