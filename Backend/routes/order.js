const express = require("express");
const router = express.Router();

const {
  newOrder,
  getSingleOrder,
  myOrders,
} = require("../controllers/orderController");

const authController = require("../controllers/authController");

router.route("/new").post(authController.Protect, newOrder);

router.route("/:id").get(authController.Protect, getSingleOrder);
router.route("/me/myOrders").get(authController.Protect, myOrders);

module.exports = router;
