export default {
  id(user) {
    return user._id ? String(user._id) : user.id;
  },

  async notes(user, args, { models }) {
    return await models.Note.find({ author: user._id }).sort({ _id: -1 });
  },

  async favorites(user, args, { models }) {
    return await models.Note.find({ favoritedBy: user._id }).sort({ _id: -1 });
  },
};
