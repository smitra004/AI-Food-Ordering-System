const Menu = require("../models/menu");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");

exports.getAllMenus = catchAsyncErrors(async(req, res, next) => {
    const filter = req.params.storeId ? {restaurant:req.params.storeId}:{}
    const menu = await Menu.find(filter).populate("menu.items")

    res.status(200).json({
        status:"success",
        count:menu.length,
        data:menu
    });
});

exports.createMenu = catchAsyncErrors(async(req, res, next) => {
    const menu = await Menu.create(req.body);

    res.status(201).json({
        status:"success",
        data:menu
    });
});

exports.deleteMenu = catchAsyncErrors(async(req, res, next) => {
    const menu = await Menu.findByIdAndDelete(req.params.menuId);

    if(!menu){
        return next(new ErrorHandler("No menu with that Id", 404))
    }

    res.status(204).json({
        status:"success"
    });
});

exports.addItemsToMenu = catchAsyncErrors(async(req, res, next) => {
    const { category, foodItemId } = req.body;
    const menuId = req.params.menuId

    if(!menuId){
        return next(new ErrorHandler("Please provide menuId", 400));
    }

    const menu = await Menu.findById(menuId);

    if(!menu){
        return next(new ErrorHandler("No menu found with that Id", 404));
    }

    let cat = menu.menu.find((c) => c.category === category);

    // if category not found then create new one
    if (!cat) {
        cat = { category, items: [] };
        menu.menu.push(cat);
    }

    // add items to category
    cat.items.push(foodItemId);
    await menu.save();
    await menu.populate("menu.items");
    res.status(200).json({
        status: "success",
        data:menu
    });
});

