import ProductModel, {
  type IProduct,
  type IProductDocument,
  type CreateProductInput,
  type UpdateProductInput,
} from "../model/product.model.js";

export class ProductRepository {
  async create(productData: CreateProductInput | Partial<IProduct>): Promise<IProductDocument> {
    const product = new ProductModel(productData);
    return await product.save();
  }

  async findById(id: string): Promise<IProductDocument | null> {
    return await ProductModel.findById(id).exec();
  }

  async findAll(filter: Record<string, unknown> = {}): Promise<IProductDocument[]> {
    return await ProductModel.find(filter).exec();
  }

  async update(id: string, updateData: UpdateProductInput): Promise<IProductDocument | null> {
    return await ProductModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).exec();
  }

  async delete(id: string): Promise<IProductDocument | null> {
    return await ProductModel.findByIdAndDelete(id).exec();
  }
}

export const productRepository = new ProductRepository();
export default productRepository;
