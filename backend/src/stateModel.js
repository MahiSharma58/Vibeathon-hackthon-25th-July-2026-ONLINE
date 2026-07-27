const mongoose = require("mongoose");

const StateSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    state: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

module.exports = mongoose.model("RestaurantState", StateSchema);