import mongoose from "mongoose";

const userScehema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
      enum: ["user", "admin"],
      default: "user",
   
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userScehema);

export default User;


