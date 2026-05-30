import mongoose from "mongoose";

const astrologerSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: String,

    bio: String,

    experience: Number,

    profileImage: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Astrologer",
  astrologerSchema
);