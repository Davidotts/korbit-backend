import { Request, Response } from "express";
import { ProductService } from "../services/productService";
import { CreateProductDTO } from "../interfaces/productInterface";

export class ProductController {
  constructor(private productService: ProductService) {}

  create = async (req: Request, res: Response): Promise<void> => {
    const productData: CreateProductDTO = req.body;

    // Temporal: se reemplazará por el id_usuario extraído del token JWT al integrar Auth
    const userId =
      (req as Request & { user?: { id_usuario?: number } }).user?.id_usuario ?? 1;

    const newProduct = await this.productService.createProduct(productData, userId);

    res.status(201).json({
      success: true,
      message: "Producto creado exitosamente",
      data: newProduct,
    });
  };
}

