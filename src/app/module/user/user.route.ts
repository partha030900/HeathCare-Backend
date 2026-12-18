import { Router } from "express";
import { userController } from "./user.controller";
import { upload } from "../../lib/multer";
import { auth } from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";


const router = Router();

router.patch("/profile-image",
    auth(Role.ADMIN,Role.DOCTOR,Role.SUPER_ADMIN,Role.PATIENT),
    upload.single('profileImage'), //middleware from multer
    userController.uploadProfileImage)


export const userRoutes = router