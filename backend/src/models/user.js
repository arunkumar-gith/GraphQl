const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please use valid email"]
    },

    age: {
      type: Number
    },

    department: {
      type: String,
      required: true
    },

    tech: [
      {
        type: String,
        trim: true
      }
    ],

    phone: {
      type: String,
      required: true,
      match: [/^[0-9]{10}$/, "Phone must be 10 digits"]
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    },

    role: {
      type: String,
      required: true,
      trim: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);