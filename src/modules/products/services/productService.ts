import { ProductRepository } from '../repositories/ProductRepository';
import { notFoundError, conflictError } from '../../../shared/errors/AppError';
import { Producto } from '../../../generated/prisma/client';
import { CreateProductDTO, CreateProductRepoData } from '../interfaces/productInterface';

export class ProductService {

  constructor(private productRepository: ProductRepository) { }

  private async generateSku(id_categoria: number, id_marca: number): Promise<string> {
    //consultamos el último sku registrado
    const lastSku = await this.productRepository.findLastSkuByCategoryAndBrand(
      id_categoria,
      id_marca
    );

    //Extra la secuencia del SKU anterior, si no hay ningún SKU registrado, la secuencia será 0
    const lastSecuence = lastSku ? Number(lastSku.split("-")[3]) : 0;

    const newSecuence = String(lastSecuence + 1).padStart(3, "0"); // creamos la nueva secuencia sumando 1 y rellenamos de ceros a la izquierda para que tenga 3 dígitos

    //Al igual que la nueva secuencia, se rellena con ceros la marca y la categoria para cumplir con el formato
    const categorie = String(id_categoria).padStart(2, "0");
    const brand = String(id_marca).padStart(2, "0");

    //Finalmente se returna el formato requerido actualizado PROD-CXX-MXX-XXX
    return `PROD-c${categorie}-m${brand}-${newSecuence}`;
  }

  async createProduct(data: CreateProductDTO, id_usuario_registro: number): Promise<Producto | null> {

    const cleanName = data.nombre.trim();
    const existingProduct = await this.productRepository.checkProductExistence(cleanName, data.id_marca);

    if (existingProduct) {
      throw new conflictError('Ya existe un producto con ese nombre asociado a la misma marca')
    }
    const sku = await this.generateSku(data.id_categoria, data.id_marca);

    const newProduct = await this.productRepository.createProduct({
      ...data,
      nombre: cleanName,
      sku,
      stock_disponible: data.stock_inicial, // Inicializamos el stock disponible con el stock inicial
      id_usuario_registro,
    });
    return newProduct;
  }









}
