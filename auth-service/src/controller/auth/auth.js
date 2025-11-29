import { loginService, registerService } from "../../service/auth/authService.js";

export const register = async (req, res) => {
  const { email, name, password } = req.body;
  const payload = {
    email,
    name,
    password,
  };
  console.log(payload);
  

  const data = await registerService(payload);

  res.status(200).json({
    message: "user rregisterd sucessfully",
    data: data,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const payload = {
    email,
    password,
  };
  console.log(payload);
  const data = await loginService(payload);
  const { token, checkUser } = data;
  res.status(200).json({
    message: "Logined sucessfully",
    token: token,
    data: checkUser,
  });
};
