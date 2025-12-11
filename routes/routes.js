import express from "express";
import productController from "../controllers/productController.js";
import { singleImage } from "../middlewares/multer-config.js";
import orderController from "../controllers/orderController.js";


const router = express.Router();

router.post('/product/add', singleImage , productController.createProduct);
router.put("/product/:id", productController.updateProduct);
router.get("/product/:id", productController.fetchProduct);
router.get("/products", productController.fetchAllProducts);
router.delete("/product/:id", productController.deleteProduct);


router.post('/order/add', orderController.createOrder);
router.get("/order/:id", orderController.fetchOrder);
router.put("/order/:id", orderController.updateOrder);
router.delete("/order/:id", orderController.deleteOrder);
router.get("/orders", orderController.fetchAllOrders);




export default router;

