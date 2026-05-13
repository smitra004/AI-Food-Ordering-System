const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.post("/signup", authController.signup);
router.post("/login", authController.login);
router.post("/forgetPassword", authController.forgotPassword);
router.patch("/resetPassword/:token", authController.resetPassword);

router.route("/logout").get(authController.logout);

router.route("/me").get(authController.Protect, authController.getUserProfile);
router
  .route("/password/update")
  .put(authController.Protect, authController.updatePassword);
router
  .route("/me/update")
  .put(authController.Protect, authController.updateProfile);

module.exports = router;
