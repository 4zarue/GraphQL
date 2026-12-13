/*
GraphQL schema definition.
typeDefs describes the API's object types, input objects, root Query fields,
and root Mutation fields. Apollo Server uses this schema together with
resolvers.js to expose the GraphQL API.
The current Todo.state field is declared as String (not a GraphQL enum).
*/

import { Metadata } from "@grpc/grpc-js"

export const typeDefs = `
    """
    Authentication payload returned after a successful login.
    Contains JWT token and related Metadata.
    """
    type LoginResponse {
        "The username used for login"
        username: String!
        "The access token generated for the authenticated user"
        access_token: String!
        "The type of authentication token (typically 'Bearer')"
        token_type: String!
        "Time remaining until the access token expires"
        expires_in: String!
    }

    """
    Represents a user record stored in the system
    """
    type User {
        "Unique identifier for the user"
        id: ID!
        "The user's name"
        name: String!
    }

    """
    Represents todo record stored in the system
    """
    type Todo {
        id: ID!
        title: String!
        description: String
        state: String!
        dueDate: String
        createdAt: String!
        updatedAt: String!
    }

    input AddTodoInput {
        title: String!
        description: String
        state: String
        dueDate: String
    }

    input UpdateTodoInput {
        id: ID!
        title: String
        description: String
        state: String
        dueDate: String
    }

    """
    Root query type defining the available read operations
    """
    type Query {
        """
        Retrieve all users records from the database
        Returns a list of users
        """
        getAllUsers: [User!]!  
        """
        Retrieve a specific use by their ID

        Arguments:
        - 'id': the unique identifiers of the user.
        """
        getUserById(id: ID!): User!
        getAllTodos: [Todo!]!
        getTodoById(id: ID!): Todo
    }

    """
    Root mutation type defining operations that modify data.
    """
    type Mutation {
        """
        Authenticate a user and return an access token

        Arguments:
        - username: The username of the user
        - password: The user's password

        Retuns a LoginResponse containing the authentication token and related metadata
        """
        login(username: String!, password: String!): LoginResponse!
        """
        Add a new user to the database

        Arguments: 
        -name: The name of the person

        Returns the newly created User object.
        """
        addUser(name: String!): User!
        addTodo(input: AddTodoInput!): Todo!
        updateTodo(input: UpdateTodoInput!): Todo
        deleteTodo(id: ID!): Boolean!
    }

`