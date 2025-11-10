import express from "express";
import { register,login,logout, getAllUsers, toggleUserStatus, deleteUser} from "../controller/user.controller.js";
import { authorizeRoles, verifyToken } from "../middleware/verifyToken.js";


const router = express.Router();

router.post("/register",register);
router.post("/login",login);
router.get("/logout",logout);


router.get("/", verifyToken, authorizeRoles("admin"), getAllUsers);
router.put("/toggle/:id", verifyToken, authorizeRoles("admin"), toggleUserStatus);
router.delete("/:id", verifyToken, authorizeRoles("admin"), deleteUser);
export default router;

