const express = require("express");
const router = express.Router({ mergeParams: true });

const {
  getFoodItem,
  createFoodItem,
  getAllFoodItems,
  deleteFoodItem,
  updateFoodItem,
} = require("../controllers/foodItemController");

const { Protect } = require("../controllers/authController");
const { authorizeRoles } = require("../middleware/authorizeRoles");
router.route("/item").post(Protect, authorizeRoles("admin"), createFoodItem);

router.route("/items/:storeId").get(getAllFoodItems);
router
  .route("/item/:foodId")
  .get(getFoodItem)
  .patch(Protect, authorizeRoles("admin"), updateFoodItem)
  .delete(Protect, authorizeRoles("admin"), deleteFoodItem);

module.exports = router;
