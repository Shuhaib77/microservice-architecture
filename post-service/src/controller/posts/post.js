import { addPostService } from "../../services/post/postService.js";



export const addPoast = async (req, res) => {
  const { title, description } = req.body;

  const image = req.cloudinaryImageUrls;

  const { user_id } = req.params;
  const payload = {
    title,
    description,
    user_id,
    image,
  };
  console.log(
    title,
    description,

    image
  );

  const data = await addPostService(payload);
  res.status(201).json({
    message: "post created",
    data: data,
  });
};
