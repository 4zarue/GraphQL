/*
GraphQL resolver map.
Connects each schema field in typedefs.js to its implementation in the
database modules or authentication service. Protected operations call
requireAuthentication() and rely on context.user, which app.js populates
after verifying the request's bearer token.
*/

import { getAllUsers, getUserById, addUser } from './databases/usersdb.js'
import { getAllTodos, getTodoById, addTodo, updateTodo, deleteTodo } from './databases/todosdb.js'
import { login } from './services/authServices.js'

const requireAuthentication = (context) => {
    if (!context.user) {
        throw new Error('Not authenticated')
    }
}

export const resolvers = {
    Query: {
        getAllUsers: (parent, args, context) => {
            requireAuthentication(context)
            return getAllUsers()
        },
        getUserById: (_, { id }) => getUserById(id),
        getAllTodos: (parent, args, context) => {
            requireAuthentication(context)
            return getAllTodos()
        },
        getTodoById: (parent, { id }, context) => {
            requireAuthentication(context)
            return getTodoById(id)
        }
    },
    Mutation: {
        login: (_, { username, password }) => login(username, password),
        addUser: (_, args) => addUser(args),
        addTodo: (parent, { input }, context) => {
            requireAuthentication(context)
            return addTodo(input)
        },
        updateTodo: (parent, { input }, context) => {
            requireAuthentication(context)
            return updateTodo(input)
        },
        deleteTodo: (parent, { id }, context) => {
            requireAuthentication(context)
            return deleteTodo(id)
        }
    }
}