import { Router } from "express";
import { addUser, deleteAll, deleteUser, getAll, getUser, updateUser } from "../controllers/User";

const userRouter = Router();

userRouter.post("/add", addUser);

userRouter.get("/get", getAll);

userRouter.get("/get/:userName", getUser);

userRouter.patch("/update/:userName", updateUser);

userRouter.delete("/delete", deleteAll);

userRouter.delete("/delete/:userName", deleteUser);

export default userRouter;
