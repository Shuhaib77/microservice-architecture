import Post from "../../models/post.js";
import User from "../../models/user.js";
import mongoose from "mongoose";

export const addPostService = async (payload) => {
  const { title, description, user_id,image } = payload;
  if (!title || !description || !user_id)
    throw new Error("All feild is requird");
  if (!mongoose.Types.ObjectId.isValid(user_id)) {
    throw new Error("Invalid user ID");
  }
  const user = await User.findById(user_id);
  if (!user) throw new Error("user not found");

  const newPost = await Post.create({
    ...payload,
    user: user_id,
    image:image
  });

  return await Post.findById(newPost._id).populate("user");
};
