import {
  passwordEncrypt,
  generateJWT,
  checkPassword,
  gravatar,
} from "../util.js";
import { Types } from "mongoose";
const { ObjectId } = Types;

export const Mutation = {
  async createNote(parent, args, { models, user }) {
    if (!user) throw new Error("You must be signed it to create a note");
    console.log("createNote:", args, user);
    return await models.Note.create({
      ...args,
      author: new ObjectId(user.id),
    });
  },
  async updateNote(parent, { id, content, author }, { models, user }) {
    if (!user) throw new Error("You must be signed it to update a note");
    const note = await models.Note.findOne({ _id: id });
    if (note && String(nodte.author) !== user.id) {
      throw new Error("You don't have permission to update the note");
    }
    return await models.Note.findOneAndUpdate(
      { _id: id },
      {
        $set: {
          content,
          author,
        },
      },
      {
        new: true,
      },
    );
  },
  async deleteNote(parent, { id }, { models, user }) {
    if (!user) throw new Error("You must be signed it to delete a note");
    const note = await models.Note.findOne({ _id: id });
    if (note && String(note.author) !== user.id) {
      throw new Error("You don't have permission to delete the note");
    }
    try {
      await models.Note.findOneAndDelete({ _id: id });
      return true;
    } catch (e) {
      console.error("opps!", e);
      return false;
    }
  },
  async signUp(parent, { username, email, password }, { models }) {
    email = email.trim();
    console.log(username, email, password);
    const hashed = await passwordEncrypt(password);
    console.log(hashed);
    const avatar = gravatar(email);
    try {
      const user = await models.User.create({
        username,
        email,
        avatar,
        password: hashed,
      });
      return await generateJWT(user);
    } catch (e) {
      console.error("e:", e);
      throw new Error("Error creating account");
    }
  },
  async signIn(parent, { username, email, password }, { models }) {
    if (email) email = email.trim();
    const user = await models.User.findOne({
      $or: [{ email }, { username }],
    });
    if (!user) throw new Error("Error signing in");
    const valid = await checkPassword(password, user.password);
    if (!valid) new Error("Error signing invalid");
    console.log("sign in user:", user);
    return await generateJWT(user);
  },
  async toggleFavorite(parent, { id }, { models, user }) {
    if (!user) throw new Error("User is'nt login");
    let noteCheck = await models.Note.findById(id);
    console.log("note check:", noteCheck);
    const hasUser = noteCheck.favoritedBy.includes(user.id);
    console.log("has User:", hasUser);
    if (hasUser) {
      return await models.Note.findOneAndUpdate(
        { _id: new ObjectId(id) },
        {
          $pull: {
            favoritedBy: new ObjectId(user.id),
          },
          $inc: {
            favoritedCount: -1,
          },
        },
        {
          new: true,
        },
      );
    } else {
      return await models.Note.findOneAndUpdate(
        { _id: new ObjectId(id) },
        {
          $push: {
            favoritedBy: new ObjectId(user.id),
          },
          $inc: {
            favoritedCount: 1,
          },
        },
        {
          new: true,
        },
      );
    }
  },
};
