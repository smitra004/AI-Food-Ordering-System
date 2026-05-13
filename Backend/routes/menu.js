const express = require("express");
const router = express.Router({ mergeParams:true });
const {getAllMenus, createMenu, deleteMenu, addItemsToMenu} = require("../controllers/menuController");

const { Protect } = require("../controllers/authController");
const { authorizeRoles } = require("../middleware/authorizeRoles");

router.route("/").get(getAllMenus).post(Protect, authorizeRoles("admin"),createMenu);
router.route("/:menuId").delete(Protect, authorizeRoles("admin"), deleteMenu);
router.route("/:menuId/items").post(Protect, authorizeRoles("admin"), addItemsToMenu);
module.exports = router;