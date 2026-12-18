import { Router } from "express";
import { Role } from "../../../generated/prisma/enums";
import { upload } from "../../lib/multer";
import { auth } from "../../middleware/checkAuth";
import { validateRequest } from "../../middleware/validateRequest";
import { UpdateDoctorProfileValidationZodSchema } from "./doctor.validation";
import { doctorController } from "./doctor.controller";

const router = Router();

router.post(
	"/apply-as-doctor",
	// validateRequest(UserValidation.ResetPasswordZodSchema),
	upload.fields([
		{
			name: "resume",
			maxCount: 1,
		},

		{
			name: "additionalFiles",
			maxCount: 10,
		},
	]),
	doctorController.applyAsDoctor,
);
router.post(
	"/apply-as-doctor/verify-email",
	doctorController.verifyDoctorEmail,
);
router.post(
	"/approve-doctor",
	auth(Role.ADMIN, Role.SUPER_ADMIN),
	doctorController.approveDoctor,
);
router.get(
	"/all-doctors",
	auth(Role.ADMIN, Role.SUPER_ADMIN),
	doctorController.getAllDoctors,
);

router.patch(
	"/update-my-profile",
	auth(Role.DOCTOR),
	validateRequest(UpdateDoctorProfileValidationZodSchema),
	doctorController.updateDoctorProfile,
);

// Public doctor-discovery routes (no auth) — meant for patients browsing before login.
router.get(
	"/public/available-today",
	doctorController.getAvailableDoctorByTodaysSchedule, 
);

router.get(
	"/public/all-doctors",
	doctorController.getAllDoctorsListPublic,
);

router.get(
	"/public/:doctorId",
	doctorController.getSingleDoctorPublicProfile,
);

export const doctorRoutes = router;