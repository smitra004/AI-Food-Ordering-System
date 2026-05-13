const Order = require("../models/order");
const FoodItem = require("../models/foodItem");
const Cart = require("../models/cartModel");
const { ObjectId } = require("mongodb");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middleware/catchAsyncErrors");
const dotenv = require("dotenv");

//setting up config file
dotenv.config({ path: "./config/config.env" });
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// Create a new order   =>  /api/v1/order/new
exports.newOrder = catchAsyncErrors(async (req, res, next) => {
  try {
    const { session_id } = req.body;

    const session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["customer"],
    });

    const cart = await Cart.findOne({ user: req.user._id })
      .populate({ path: "items.foodItem", select: "name price images" })
      .populate({ path: "restaurant", select: "name" });

    console.log("STEP 1 - session OK");
    console.log("STEP 2 - cart OK");

    const deliveryInfo = {
    address:
      session?.shipping_details?.address?.line1 || "Default Address",
    city:
      session?.shipping_details?.address?.city || "Unknown City",
    phoneNo:
      session?.customer_details?.phone || "0000000000",
    postalCode:
      session?.shipping_details?.address?.postal_code || "000000",
    country:
      session?.shipping_details?.address?.country || "IN",
  };

    const orderItems = cart.items.map((item) => ({
      name: item.foodItem.name,
      quantity: item.quantity,
      image: item.foodItem.images[0].url,
      price: item.foodItem.price,
      fooditem: item.foodItem._id,
    }));

    console.log("STEP 3 - creating order...");

    const order = await Order.create({
      orderItems,
      deliveryInfo,
      paymentInfo: {
        id: session.payment_intent,
        status: session.payment_status,
      },
      deliveryCharge: +(session.shipping_cost?.amount_subtotal || 0) / 100,
      itemsPrice: +(session.amount_subtotal || 0) / 100,
      finalTotal: +(session.amount_total || 0) / 100,
      user: req.user.id,
      restaurant: cart.restaurant._id,
      paidAt: Date.now(),
    });

    console.log("✅ ORDER CREATED:", order._id);

    await Cart.findOneAndDelete({ user: req.user._id });

    res.status(200).json({ success: true, order });
  } catch (err) {
    console.log("❌ NEW ORDER ERROR:", err); // <— THIS IS WHAT WE NEED
    next(err);
  }
});

// Get single order   =>   /api/v1/orders/:id
exports.getSingleOrder = catchAsyncErrors(async (req, res, next) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("restaurant")
    .exec();

  if (!order) {
    return next(new ErrorHandler("No Order found with this ID", 404));
  }

  res.status(200).json({
    success: true,
    order
  });
});

// Get logged in user orders   =>   /api/v1/orders/me
exports.myOrders = catchAsyncErrors(async (req, res, next) => {
  // Get the user ID from req.user
  const userId = new ObjectId(req.user.id);
  // Find orders for the specific user using the retrieved user ID
  const orders = await Order.find({ user: userId })
    .populate("user", "name email")
    .populate("restaurant")
    .exec();

  res.status(200).json({
    success: true,
    orders
  });
});

// Get all orders - ADMIN  =>   /api/v1/admin/orders/
exports.allOrders = catchAsyncErrors(async (req, res, next) => {
  const orders = await Order.find();

  let totalAmount = 0;

  orders.forEach((order) => {
    totalAmount += order.finalTotal;
  });

  res.status(200).json({
    success: true,
    totalAmount,
    orders
  });
});
