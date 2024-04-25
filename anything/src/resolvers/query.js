export const Query = {
  async noteFeed(parent, { cursor }, { models }) {
    console.log("noteFeed:", cursor);
    const limit = 10;
    let hasNext = false;
    let cursorQuery = {};
    if (cursor) {
      cursorQuery = { _id: { $lt: cursor } };
    }
    let notes = await models.Note.find(cursorQuery)
      .sort({ _id: -1 })
      .limit(limit + 1);
    if (notes.length > limit) {
      hasNext = true;
      notes = notes.slice(0, -1);
    }
    const newCusor = notes[notes.length - 1]._id;
    return {
      notes,
      cursor: newCusor,
      hasNext,
    };
  },
  async notes(parent, arg, { models }) {
    return await models.Note.find().sort({ _id: -1 }).limit(100);
  },
  async note(parent, arg, { models }) {
    try {
      const n = await models.Note.findById(arg.id);
      return n;
    } catch (e) {
      return [];
    }
  },
  async user(parent, { username }, { models }) {
    return await models.User.findOne({ username });
  },
  async users(parent, args, { models }) {
    return await models.User.find({});
  },
  async me(parent, args, { models, user }) {
    console.log("me: user", user);
    return await models.User.findOne({ _id: user.id });
  },
};
