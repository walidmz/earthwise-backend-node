import { Order } from "../models/order.js";

export default {
  createOrder: async (req, res) => {
    try {
        const { location, date, totalAmount, isPaid, products } = req.body;

        console.log("Received order creation request:", req.body);

        const order = await Order.create({
            location: location,
            date: date,
            totalAmount: totalAmount,
            isPaid: isPaid,
            products: products,
        });

        await order.save();

        // Retrieve the order with the populated 'createdAt' field
        const populatedOrder = await Order.findById(order._id);

        // Update the 'date' attribute to a formatted string with GMT+1 timezone
        const formattedDate = populatedOrder.createdAt.toLocaleString('en-US', {
            timeZone: 'Europe/Paris', // Set the timezone to GMT+1
        });

        // Save the updated order
        populatedOrder.date = formattedDate;
        await populatedOrder.save();

        console.log("Order Id:", populatedOrder.id);

        return res.status(201).json(order);
    } catch (error) {
        console.error("Error while processing order creation:", error);
        return res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
        });
    }
},

updateOrder: async (req, res) => {
  try {
      const orderId = req.params.id;
      const {
        location,
        date,
        totalAmount,
        isPaid,
        products,
      } = req.body;

      if (!orderId) {
          return res.status(400).json({
              statusCode: 400,
              message: "order Id is required for updating a order",
          });
      }

      const order = await Order.findById(orderId);

      if (!order) {
          return res.status(404).json({
              statusCode: 404,
              message: "order not found",
          });
      }

      order.location = location || order.location;
      order.totalAmount = totalAmount || order.totalAmount;
      order.date = date || order.date;
      order.isPaid = isPaid || order.isPaid;
      order.products = products || order.products;

      await order.save();

      return res.status(200).json({
          statusCode: 200,
          message: "order updated",
          order: order,
      });
  } catch (error) {
      console.error(error);
      return res.status(500).json({
          statusCode: 500,
          message: "Internal server error",
      });
  }
},


  fetchOrder: async (req, res) => {
    try {
      const orderId = req.params.id;
      const order = await Order.findById(orderId);

      if (!order) {
        return res.status(404).json({
          statusCode: 404,
          message: "order not found",
        });
      }

      return res.status(200).json(order);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  },

  fetchAllOrders: async (req, res) => {
    try {
      const orders = await Order.find();

      return res.status(200).json({
        statusCode: 200,
        message: "All orders fetched successfully",
        orders: orders,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  },


  deleteOrder: async (req, res) => {
    try {
      const orderId = req.params.id;
      const order = await Order.findById(orderId);

      if (!order) {
        return res.status(404).json({
          statusCode: 404,
          message: "order not found",
        });
      }

      await order.remove();

      return res.status(200).json({
        statusCode: 200,
        message: "order deleted successfully",
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  },

};
