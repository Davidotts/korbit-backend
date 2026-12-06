import { ProductService } from "../services/productService";
import { Request, Response } from "express";


export class ProductController {
  constructor(private ProductService: ProductService) {


    create = async (req: Request, res: Response): Promise<void> => {



    }
  }
}

