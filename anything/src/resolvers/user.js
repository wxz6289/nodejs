export default {
  async notes(user, arg, { models }) {
    return await models.Note.find({ author: user?._id }).sort({ _id: -1 });
  },
  async favorites(user, args, { models }) {
    return await models.Note.find({ favoritedBy: user?._id }).sort({ _id: -1 });
  },
};
