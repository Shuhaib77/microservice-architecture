import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    user: {
      type: mongoose.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    isDelete: {
      type: Boolean,
      default: false,
    },
    image:[{
        type:String,
        required:true
    }]
  },
  {
    timestamps: true,
  }
);
const Post = mongoose.model("Post", postSchema);

export default Post;
