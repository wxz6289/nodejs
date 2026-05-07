import { Types } from "mongoose";
import {
  passwordEncrypt,
  generateJWT,
  checkPassword,
  gravatar,
  requireAuth,
  forbidden,
  badRequest,
} from "../util.js";

const { ObjectId } = Types;

const buildAuthPayload = async (userDoc) => ({
  token: await generateJWT(userDoc),
  user: userDoc,
});

export const Mutation = {
  async signUp(parent, { username, email, password }, { models }) {
    username = username?.trim();
    email = email?.trim().toLowerCase();
    if (!username || !email || !password) {
      badRequest("username, email and password are required");
    }
    if (password.length < 6) {
      badRequest("password must be at least 6 characters");
    }
    const exists = await models.User.findOne({
      $or: [{ email }, { username }],
    });
    if (exists) badRequest("username or email already exists");

    const hashed = await passwordEncrypt(password);
    try {
      const user = await models.User.create({
        username,
        email,
        password: hashed,
        avatar: gravatar(email),
      });
      return await buildAuthPayload(user);
    } catch (e) {
      console.error("signUp error:", e);
      throw new Error("Error creating account");
    }
  },

  async signIn(parent, { username, email, password }, { models }) {
    if (!username && !email) badRequest("username or email is required");
    const query = {};
    if (email) query.email = email.trim().toLowerCase();
    if (username) query.username = username.trim();
    const user = await models.User.findOne({
      $or: [
        ...(query.email ? [{ email: query.email }] : []),
        ...(query.username ? [{ username: query.username }] : []),
      ],
    });
    if (!user) badRequest("invalid credentials");
    const valid = await checkPassword(password, user.password);
    if (!valid) badRequest("invalid credentials");
    return await buildAuthPayload(user);
  },

  async signOut(parent, args, { user }) {
    // 无状态 JWT：服务端无需做任何操作，由客户端清除 token 即可
    // 如需服务端强制失效，可引入黑名单/Redis 存储 jti
    return true;
  },

  async changePassword(parent, { oldPassword, newPassword }, { models, user }) {
    requireAuth(user);
    if (newPassword.length < 6) {
      badRequest("new password must be at least 6 characters");
    }
    const dbUser = await models.User.findById(user.id);
    if (!dbUser) forbidden("user not found");
    const valid = await checkPassword(oldPassword, dbUser.password);
    if (!valid) badRequest("old password is incorrect");
    dbUser.password = await passwordEncrypt(newPassword);
    await dbUser.save();
    return true;
  },

  async updateProfile(parent, { input }, { models, user }) {
    requireAuth(user);
    const update = {};
    if (typeof input.username === "string") {
      const username = input.username.trim();
      if (!username) badRequest("username cannot be empty");
      const exists = await models.User.findOne({
        username,
        _id: { $ne: user.id },
      });
      if (exists) badRequest("username already taken");
      update.username = username;
    }
    if (typeof input.email === "string") {
      const email = input.email.trim().toLowerCase();
      if (!email) badRequest("email cannot be empty");
      const exists = await models.User.findOne({
        email,
        _id: { $ne: user.id },
      });
      if (exists) badRequest("email already taken");
      update.email = email;
      update.avatar = gravatar(email);
    }
    if (typeof input.avatar === "string") update.avatar = input.avatar;
    if (typeof input.bio === "string") update.bio = input.bio;

    const updated = await models.User.findByIdAndUpdate(
      user.id,
      { $set: update },
      { new: true, runValidators: true },
    );
    if (!updated) forbidden("user not found");
    return updated;
  },

  async createNote(parent, { content }, { models, user }) {
    requireAuth(user);
    if (!content || !content.trim()) badRequest("content is required");
    return await models.Note.create({
      content,
      author: new ObjectId(user.id),
    });
  },

  async updateNote(parent, { id, content }, { models, user }) {
    requireAuth(user);
    if (!content || !content.trim()) badRequest("content is required");
    const note = await models.Note.findById(id);
    if (!note) badRequest("note not found");
    if (String(note.author) !== user.id) {
      forbidden("you don't have permission to update this note");
    }
    return await models.Note.findByIdAndUpdate(
      id,
      { $set: { content } },
      { new: true },
    );
  },

  async deleteNote(parent, { id }, { models, user }) {
    requireAuth(user);
    const note = await models.Note.findById(id);
    if (!note) return false;
    if (String(note.author) !== user.id) {
      forbidden("you don't have permission to delete this note");
    }
    try {
      await models.Note.findByIdAndDelete(id);
      return true;
    } catch (e) {
      console.error("deleteNote error:", e);
      return false;
    }
  },

  async toggleFavorite(parent, { id }, { models, user }) {
    requireAuth(user);
    const note = await models.Note.findById(id);
    if (!note) badRequest("note not found");
    const userObjectId = new ObjectId(user.id);
    const hasUser = note.favoritedBy.some((u) => String(u) === user.id);
    const update = hasUser
      ? { $pull: { favoritedBy: userObjectId }, $inc: { favoritedCount: -1 } }
      : {
          $addToSet: { favoritedBy: userObjectId },
          $inc: { favoritedCount: 1 },
        };
    return await models.Note.findByIdAndUpdate(id, update, { new: true });
  },
};
