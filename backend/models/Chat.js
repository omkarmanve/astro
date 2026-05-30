import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  sender: String,

  text: String,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const chatSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    astrologerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Astrologer",
    },

    messages: [messageSchema],
  },
  { timestamps: true }
);

export default mongoose.model(
  "Chat",
  chatSchema
);