import { requireAuth } from "../util.js";

export const Query = {
  async noteFeed(parent, { cursor }, { models }) {
    const limit = 10;
    let hasNext = false;
    const cursorQuery = cursor ? { _id: { $lt: cursor } } : {};
    let notes = await models.Note.find(cursorQuery)
      .sort({ _id: -1 })
      .limit(limit + 1);
    if (notes.length > limit) {
      hasNext = true;
      notes = notes.slice(0, -1);
    }
    const newCursor = notes.length ? notes[notes.length - 1]._id : "";
    return { notes, cursor: String(newCursor), hasNext };
  },

  async notes(parent, args, { models }) {
    return await models.Note.find().sort({ _id: -1 }).limit(100);
  },

  async note(parent, { id }, { models }) {
    try {
      return await models.Note.findById(id);
    } catch (e) {
      return null;
    }
  },

  async user(parent, { username }, { models }) {
    return await models.User.findOne({ username });
  },

  async users(parent, args, { models }) {
    return await models.User.find({});
  },

  async me(parent, args, { models, user }) {
    requireAuth(user);
    return await models.User.findById(user.id);
  },
};
