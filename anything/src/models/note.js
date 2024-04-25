import { Schema, model } from "mongoose";
const {
  Types: { ObjectId },
} = Schema;

const noteSchema = new Schema(
  {
    content: {
      type: String,
      required: true,
    },
    author: {
      type: ObjectId,
      ref: "User",
      required: true,
    },
    favoritedCount: {
      type: Number,
      default: 0,
    },
    favoritedBy: [
      {
        type: ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  },
);

export const Note = model("Note", noteSchema);
