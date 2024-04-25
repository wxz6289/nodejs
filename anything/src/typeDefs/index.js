import gql from "graphql-tag";

export const typeDefs = gql`
  scalar DateTime
  type Query {
    notes: [Note]!
    note(id: ID!): Note!
    user(username: String!): User
    users: [User!]!
    me: User!
    noteFeed(cursor: String): NoteFeed
  }
  type Mutation {
    createNote(content: String!, author: String!): Note!
    updateNote(id: ID!, content: String!, author: String!): Note!
    deleteNote(id: ID!): Boolean!
    signUp(username: String!, email: String!, password: String!): String!
    signIn(username: String, email: String, password: String!): String!
    toggleFavorite(id: ID!): Note!
  }
  type Note {
    id: ID!
    content: String!
    author: User!
    favoritedCount: Int!
    favoritedBy: [User!]
    createdAt: DateTime!
    updatedAt: DateTime!
  }
  type User {
    id: ID!
    username: String!
    email: String!
    avatar: String
    notes: [Note!]
    favorites: [Note!]
  }
  type NoteFeed {
    notes: [Note]!
    cursor: String!
    hasNext: Boolean!
  }
`;
