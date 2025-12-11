import { Product } from "../models/product.js";

export default {
  createProduct: async (req, res) => {
    try {

      console.log("Request Body:", req.body);
      console.log("Request File:", req.file);
      
      const {
        name,
        category,
        description,
        price,
      } = req.body;

      const product = await Product.create({
        name: name,
        category: category,
        description: description,
        image: `${req.protocol}://${req.get("host")}${process.env.IMGURL}/${req.file.filename}`,
        price: price,
      });

      await product.save();

      return res.status(201).json({
        statusCode: 201,
        message: "Product created",
        product: product,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  },

  updateProduct: async (req, res) => {
    try {
        const productId = req.params.id;
        const {
          name,
          category,
          description,
          image,
          price,
        } = req.body;

        if (!productId) {
            return res.status(400).json({
                statusCode: 400,
                message: "product Id is required for updating a product",
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                statusCode: 404,
                message: "Product not found",
            });
        }

        product.name = name || product.name;
        product.category = category || product.category;
        product.description = description || product.description;
        product.image = image || product.image;
        product.price = price || product.price;

        await product.save();

        return res.status(200).json({
            statusCode: 200,
            message: "Product updated",
            product: product,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            statusCode: 500,
            message: "Internal server error",
        });
    }
},

  fetchProduct: async (req, res) => {
    try {
      const productId = req.params.id;
      const product = await Product.findById(productId);

      console.log("Response Body with res.body:", res.body);
      console.log("Response Body with just suggested in the last message:", product);

      if (!product) {
        return res.status(404).json({
          statusCode: 404,
          message: "Product not found",
        });
      }

      return res.status(200).json(product);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  },

  fetchAllProducts: async (req, res) => {
    try {
      const products = await Product.find();

      return res.status(200).json({
        statusCode: 200,
        message: "All products fetched successfully",
        products: products,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        statusCode: 500,
        message: "Internal server error",
      });
    }
  },

  deleteProduct: async (req, res) => {
    try {
      const productId = req.params.id;
      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({
          statusCode: 404,
          message: "Product not found",
        });
      }

      await product.remove();

      return res.status(200).json({
        statusCode: 200,
        message: "Product deleted successfully",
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
