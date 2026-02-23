const typeDefs = `#graphql
  type User {
    _id: ID!
    name: String!
    email: String!
    age: Int
    department: String!
    tech: [String!]!
    phone: String!
    status: String!
    role: String!
    createdAt: String
    updatedAt: String
  }

  input UserInput {
    name: String!
    email: String!
    age: Int
    department: String!
    tech: [String!]!
    phone: String!
    status: String!
    role: String!
  }

  type Query {
    getUsers: [User!]!
    getUserById(id: ID!): User
    getUsersByDepartment(department: String!): [User!]!
  }

  type Mutation {
    createUser(input: UserInput!): User
    updateUser(id: ID!, input: UserInput!): User
    deleteUser(id: ID!): Boolean
  }
`;

module.exports = typeDefs;