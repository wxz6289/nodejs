export default {
  id(note) {
    return note._id ? String(note._id) : note.id;
  },
  async author(note, args, { models }) {
    return await models.User.findById(note.author);
  },
  async favoritedBy(note, args, { models }) {
    if (!note.favoritedBy || note.favoritedBy.length === 0) return [];
    return await models.User.find({ _id: { $in: note.favoritedBy } });
  },
};
