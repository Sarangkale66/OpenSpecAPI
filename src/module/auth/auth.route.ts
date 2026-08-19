import { Router } from "express";
import authController from "./auth.controller.js";

const router: Router = Router();

// Support POST / (for when mounted at /login) and POST /login & POST /register
router.post("/", authController.login);
router.post("/login", authController.login);
router.post("/register", authController.register);

export default router;
