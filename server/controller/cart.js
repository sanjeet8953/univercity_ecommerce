import CartModel from "../model/shopingCart.js";
import OrderHeader from "../model/OrderHeader.js";

const getCartCountByUser = async (userId) => {
  return await CartModel.countDocuments({ userId });
};

export const AddToCart = async (req, res) => {
  try {
    const { productId, quantity, price, name, image } = req.body;
    const userId = req.user.id;

    const existing = await CartModel.findOne({ userId, productId });

    if (existing) {
      existing.quantity += Number(quantity);
      await existing.save();

      const cartCount = await getCartCountByUser(userId);

      return res.status(200).send({
        message: "Cart updated!",
        cartCount,
      });
    }

    await CartModel.create({
      userId,
      productId,
      quantity,
      price,
      name,
      image,
    });

    const cartCount = await getCartCountByUser(userId);

    res.status(201).send({
      message: "Added to cart!",
      cartCount,
    });
  } catch (error) {
    res.status(500).send({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const GetCart = async (req, res) => {
  try {
    const cartData = await CartModel.find({
      userId: req.user.id,
    });

    res.status(200).send({ cartData });
  } catch (error) {
    res.status(500).send({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const RemoveFromCart = async (req, res) => {
  try {
    const userId = req.user.id;

    await CartModel.deleteOne({
      _id: req.body.id,
      userId,
    });

    const cartCount = await getCartCountByUser(userId);

    res.status(200).send({
      message: "Removed from cart!",
      cartCount,
    });
  } catch (error) {
    res.status(500).send({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const GetCartCount = async (req, res) => {
  try {
    const userId = req.user.id;

    const count = await getCartCountByUser(userId);

    res.status(200).send({
      count,
    });
  } catch (error) {
    res.status(500).send({
      message: "Server Error",
      error: error.message,
    });
  }
};

export const UpdateCartQuantity = async (req, res) => {
  try {
    const { id, action } = req.body;
    const userId = req.user.id;

    const cartItem = await CartModel.findOne({
      _id: id,
      userId,
    });

    if (!cartItem) {
      return res.status(404).send({
        message: "Cart item not found",
      });
    }

    if (action === "plus") {
      cartItem.quantity += 1;
      await cartItem.save();
    } else if (action === "minus") {
      if (cartItem.quantity > 1) {
        cartItem.quantity -= 1;
        await cartItem.save();
      } else {
        await CartModel.findByIdAndDelete(id);
      }
    }

    const cartCount = await getCartCountByUser(userId);

    res.status(200).send({
      message: "Quantity updated",
      cartCount,
    });
  } catch (error) {
    res.status(500).send({
      message: error.message,
    });
  }
};

export const CreateOrderFromCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const { name, phoneNumber, streetAddress, city, state, postalCode } =
      req.body;

    const cartItems = await CartModel.find({ userId });

    if (cartItems.length === 0) {
      return res.status(400).send({
        message: "Cart is empty",
      });
    }

    const orderTotal = cartItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);

    const order = await OrderHeader.create({
      userId,
      orderTotal,
      name,
      phoneNumber,
      streetAddress,
      city,
      state,
      postalCode,
      orderStatus: "Pending",
      paymentStatus: "Pending",
    });

    await CartModel.deleteMany({ userId });

    res.status(201).send({
      message: "Order created successfully",
      order,
      cartCount: 0,
    });
  } catch (error) {
    res.status(500).send({
      message: "Server Error",
      error: error.message,
    });
  }
};
