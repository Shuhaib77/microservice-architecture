import User from "../../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const registerService = async (payload) => {
  const { email, name, password } = payload;
  if (!email || !name || !password) {
    throw new Error("all fields are requird");
  }
  const hashPas = await bcrypt.hash(password, 10);
  const checkUser = await User.findOne({ email: email });
  if (checkUser) throw new Error("user allredy exists");
  const newUser = await User.create({
    ...payload,
    password: hashPas,
  });

  return newUser;
};

export const loginService = async (payload) => {
  const { email, password } = payload;
  const checkUser = await User.findOne({ email: email });
  if (!checkUser) throw new Error("user not exist plss register");
  const checkPass = await bcrypt.compare(password, checkUser.password);
  if (!checkPass) throw new Error("incorrect password");
  const payLoad = {
    id: checkUser._id,
    email: checkUser.email,
    name: checkUser.name,
  };
  const token = await jwt.sign(payLoad, process.env.SECRET_KEY, {
    expiresIn: "1h",
  });

  const userObj=checkUser.toObject()
  delete userObj.password
  return { token, checkUser: userObj  };
};
