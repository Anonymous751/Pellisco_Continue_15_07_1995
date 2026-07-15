import express from "express";
import passport from "passport";

import {
  registerUser,
  verifyEmailOTP,
  loginUser,
  logout,
  resendEmailOTP,
  requestPasswordReset,
  resetPassword,
  getUserDetails,
  updatePassword,
  updateProfile,
  verifyEmailOTPLogin,
  requestEmailOTP,
  getAdminAllUsers,
  getAdminSingleUser,
  deleteUserProfileByAdmin,
  searchUsersByAdmin,
  updateUserByAdmin,
  adminChangeUserPassword,
  updateUserAccountStatus,
  getUserActivityLogs,
  getMyActivityLogs,
  sendContactInquiry,
  getCustomerStats,
  updateProfileImage,
  setup2FA,
  verifyAndEnable2FA,
  disable2FA,
  loginVerify2FA,
  verifyUserEmailAdmin,
  updateUserRole,
} from "../controllers/userController.js";

import { verifyUserAuth, roleBasedAccess } from "../middlewares/userAuth.js";
import { loginLimiter, authLimiter } from "../middlewares/rateLimiter.js";
import { activityLogger } from "../middlewares/activityLogger.js";

const router = express.Router();

/* =========================
   MIDDLEWARE SHORTCUTS
========================= */
const protect = verifyUserAuth;
const adminOnly = [verifyUserAuth, roleBasedAccess("admin")];

/* =========================
   GOOGLE OAUTH
========================= */
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/login",
  }),
  (req, res) => {
    const token = req.user.getJWTToken();

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: (Number(process.env.COOKIE_EXPIRE) || 7) * 24 * 60 * 60 * 1000,
    });

    res.redirect(`${process.env.CLIENT_URL}/dashboard`);
  }
);

/* =========================
   PUBLIC ROUTES
========================= */
router.post("/contact/send", sendContactInquiry);

router.post("/auth/register", registerUser);
router.post("/auth/verify-email", verifyEmailOTP);
router.post("/auth/resend-otp", authLimiter, resendEmailOTP);
router.post("/auth/login", loginLimiter, activityLogger("LOGIN"), loginUser);
router.post("/auth/login/2fa", loginVerify2FA);
router.post("/auth/otp/request", authLimiter, requestEmailOTP);
router.post("/auth/otp/verify", authLimiter, verifyEmailOTPLogin);
router.post("/auth/password/forgot", authLimiter, requestPasswordReset);
router.put("/auth/password/reset/:token", resetPassword);

/* =========================
   AUTH REQUIRED USER ROUTES
========================= */
router.post("/auth/logout", protect, activityLogger("LOGOUT"), logout);

router.get("/me", protect, getUserDetails);
router.put("/me/update", protect, updateProfile);
router.put("/me/update/avatar", protect, updateProfileImage);
router.put("/me/password/update", protect, updatePassword);
router.get("/me/activity-logs", protect, getMyActivityLogs);

/* =========================
   2FA
========================= */
router.post("/me/2fa/setup", protect, setup2FA);
router.post("/me/2fa/verify", protect, verifyAndEnable2FA);
router.post("/me/2fa/disable", protect, disable2FA);

/* =========================
   ADMIN ROUTES (FIXED)
========================= */
router.get("/admin/stats/customers", adminOnly, getCustomerStats);

router.get("/admin/users", adminOnly, getAdminAllUsers);

router.get("/admin/users/search", adminOnly, searchUsersByAdmin);

router.patch("/admin/users/:id/status", adminOnly, updateUserAccountStatus);

router.patch("/admin/users/:id/role", adminOnly, updateUserRole);

router.patch("/admin/users/:id/verify-email", adminOnly, verifyUserEmailAdmin);

router.patch("/admin/users/:id/password", adminOnly, adminChangeUserPassword);

router.get("/admin/users/:id/activity-logs", adminOnly, getUserActivityLogs);

router
  .route("/admin/users/:id")
  .get(adminOnly, getAdminSingleUser)
  .put(adminOnly, updateUserByAdmin)
  .delete(adminOnly, deleteUserProfileByAdmin);

export default router;
