import express from "express";
import { db } from '../firebase';
import { z } from "zod";
import { validate } from "../middlewares/validate";
import * as usersController from "../controllers/usersController";

const router = express.Router();

const userSchema = z.object({
  body: z.object({
    name: z.string(),
    email: z.string().email(),
  }),
  params: z.object({
    id: z.string().optional(),
  }),
});

router.get("/", usersController.getAllUsers);
router.get("/:id", validate(userSchema), usersController.getUser);
router.post("/", validate(userSchema), usersController.createUser);
router.put("/:id", validate(userSchema), usersController.updateUser);
router.delete("/:id", validate(userSchema), usersController.deleteUser);

export default router;



