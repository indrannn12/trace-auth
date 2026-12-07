import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";

const authRouter = Router();

//uhmm used it for registering any new user
// POST /api/auth/register
authRouter.post("/register", authController.register);
//used and called when a user logs in
// // GET /api/auth/login
authRouter.post("/login", authController.login);
//used for getting data when user logs in and calls the data he gave in time of registering
// POST /api/auth/get-me
authRouter.get("/get-me", authController.getMe);
//used in case of refresh token
// GET   /api/auth/refreshToken
authRouter.get("/refresh-token", authController.refreshToken);
//used and called when a user logsout
// GET /api/auth/logout
authRouter.get("/logout", authController.logout);
//used for mainly token blacklisting ,, purpose is to uhmm... logout from all devices
// GET /api/auth/logout-all
authRouter.get("/logout-all", authController.logoutAll);
//verify the email
// GET /a[i/auth/verifyemail
authRouter.get("/verify-email", authController.verifyEmail);
export default authRouter;
