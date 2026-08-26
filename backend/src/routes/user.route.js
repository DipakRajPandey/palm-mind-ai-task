import Express from "express"
import roleBaseAuth from "../middlewares/roleBasedAuth.js";
import { ADMIN_ROLE } from "../constants/roles.js";
import userController from "../controllers/userController.js";

const router=Express.Router();

router.get("/alluser",userController.getAllUsers)
router.delete("/delete/:id",userController.deleteUser)
router.put("/:id/update", userController.updateUser);

export default router