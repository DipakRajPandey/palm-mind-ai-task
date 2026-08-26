import { decrypt } from "dotenv";
import User from "../models/User.js";
import bcrypt from "bcrypt";
const register = async (data) => {
  console.log("register service");
  const dbData = await User.findOne({ email: data?.email });
  if (dbData) {
    throw {
      status: 409,
      message: "User already Exist",
    };
  }
  const salt = bcrypt.genSaltSync(10);
  const hashedPassword = bcrypt.hashSync(data.password, salt);
  const newUser = await User.create({ ...data, password: hashedPassword });

  return {
    _id: newUser._id,
    email: newUser.email,
    roles: newUser.roles,
    name: newUser.name,
  };
};
const login = async (data) => {
  const dbData = await User.findOne({ email: data?.email });
  if (!dbData) {
    throw {
      status: 400,
      message: "User not fount of this email or phone",
    };
  }

  const isPasswordMatch = await bcrypt.compareSync(
    data.password,
    dbData.password,
  );
  if (!isPasswordMatch) {
    throw {
      status: 400,
      message: "password do not match",
    };
  }

  return {
    _id: dbData._id,

    email: dbData.email,

    roles: dbData.roles,
    name: dbData.name,
  };
};
export default { register,login };
