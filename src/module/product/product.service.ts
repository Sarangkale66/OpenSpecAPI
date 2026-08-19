import productRepository, { ProductRepository } from "../../repository/product.repository.js";
import type {
  IProductDocument,
  CreateProductInput,
  UpdateProductInput,
} from "../../model/product.model.js";

export class ProductService {
  private productRepo: ProductRepository;

  constructor(productRepo: ProductRepository = productRepository) {
    this.productRepo = productRepo;
  }

  async getAllProducts(filter: Record<string, unknown> = {}): Promise<IProductDocument[]> {
    return await this.productRepo.findAll(filter);
  }

  async getProductById(id: string): Promise<IProductDocument | null> {
    return await this.productRepo.findById(id);
  }

  async createProduct(productData: CreateProductInput): Promise<IProductDocument> {
    return await this.productRepo.create(productData);
  }

  async updateProduct(
    id: string,
    updateData: UpdateProductInput
  ): Promise<IProductDocument | null> {
    return await this.productRepo.update(id, updateData);
  }

  async deleteProduct(id: string): Promise<IProductDocument | null> {
    return await this.productRepo.delete(id);
  }
}

export const productService = new ProductService();
export default productService;
