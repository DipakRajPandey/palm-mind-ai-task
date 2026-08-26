import userService from "../services/userService.js";

const getAllUsers=async(req,res)=>{
try {
      const users = await userService.getAllUsers();

    res.status(200).json(users.length);
} catch (error) {
     res.status(400).send(err.message);
}
}

const deleteUser=async(req,res)=>{
    try {
        
        const data = await userService.deleteUser(req.params.id);
    res.send({ message: data });
    } catch (error) {
             res.status(400).send(error.message);

    }
}

const updateUser = async (req, res) => {
  try {
    const data = await userService.updateUser(
      req.params.id,
      req.body,
      req.user,
    );
    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
export default {getAllUsers,deleteUser,updateUser}