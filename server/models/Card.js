import mongoose from "mongoose";

const cardSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    listId: { type: mongoose.Schema.Types.ObjectId, ref: "List" },
  },
  { timestamps: true }
);

export default mongoose.model("Card", cardSchema);
