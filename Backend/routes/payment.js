const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

const {
  processPayment,
  sendStripApi,
  // paymentDetails,
} = require("../controllers/paymentController");

router.route("/payment/process").post(authController.Protect, processPayment);
router.route("/stripeapi").get(authController.Protect, sendStripApi);
// router.route("/retrieveUser").get(paymentDetails);

module.exports = router;
