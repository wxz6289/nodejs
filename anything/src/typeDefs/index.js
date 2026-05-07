import gql from "graphql-tag";

export const typeDefs = gql`
  scalar DateTime

  type Query {
    notes: [Note!]!
    note(id: ID!): Note
    user(username: String!): User
    users: [User!]!
    me: User
    noteFeed(cursor: String): NoteFeed!
  }

  type Mutation {
    signUp(username: String!, email: String!, password: String!): AuthPayload!
    signIn(username: String, email: String, password: String!): AuthPayload!
    signOut: Boolean!

    changePassword(oldPassword: String!, newPassword: String!): Boolean!
    updateProfile(input: UpdateProfileInput!): User!

    createNote(content: String!): Note!
    updateNote(id: ID!, content: String!): Note!
    deleteNote(id: ID!): Boolean!
    toggleFavorite(id: ID!): Note!
  }

  input UpdateProfileInput {
    username: String
    email: String
    avatar: String
    bio: String
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Note {
    id: ID!
    content: String!
    author: User!
    favoritedCount: Int!
    favoritedBy: [User!]!
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  type User {
    id: ID!
    username: String!
    email: String!
    avatar: String
    bio: String
    notes: [Note!]!
    favorites: [Note!]!
    createdAt: DateTime
    updatedAt: DateTime
  }

  type NoteFeed {
    notes: [Note!]!
    cursor: String!
    hasNext: Boolean!
  }
`;
