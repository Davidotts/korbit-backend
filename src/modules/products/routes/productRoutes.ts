import { ProductController } from "../controllers/productController";
import { validate } from "../../../shared/middlewares/validateMiddleware";
import { productSchema } from "../validators/productSchema";
import { Router } from "express";
import { prisma } from "../../../config/prisma";
import { ProductService } from "../services/productService";
import { ProductRepository } from "../repositories/ProductRepository";


const router = Router();

const productRepository = new ProductRepository(prisma);
const productService = new ProductService(productRepository);
const productController = new ProductController(productService);

router.post("/", validate(productSchema), productController.create);


export default router;
