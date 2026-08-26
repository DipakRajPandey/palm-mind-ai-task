import User from "../models/User.js"

const getAllUsers=async()=>{
    return await User.find();

}
const deleteUser=async(id)=>{
     await User.findByIdAndDelete(id);
  return "User deleted Successfully";
}
const updateUser=async(id,details,user)=>{
//     if (user._id !== id ) {
//     throw {
//       status: 403,
//       message: "Access denied.",
//     };
//   }
  return await User.findByIdAndUpdate(
    id,
    {
      name: details?.name,
      password:details?.password
    },
    { returnDocument: "after" },
  );
    
}
export default {getAllUsers,deleteUser,updateUser}