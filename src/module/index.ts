import { Router } from "express";
import authRoute from "./auth/auth.route.js"
import userRoute from "./user/user.route.js"
import productRoute from "./product/product.route.js"

const router: Router = Router();

router.use("/login", authRoute);
router.use("/user", userRoute);
router.use("/product", productRoute);

export default router;