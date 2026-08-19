import type { Request, Response } from "express";
import { z } from "zod";
import productService, { ProductService } from "./product.service.js";

const createProductSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().min(0, "Price must be greater than or equal to 0"),
  category: z.string().min(1, "Category is required"),
  stock: z.number().int().min(0, "Stock cannot be negative").optional(),
});

const updateProductSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  price: z.number().min(0).optional(),
  category: z.string().min(1).optional(),
  stock: z.number().int().min(0).optional(),
});

export class ProductController {
  private productService: ProductService;

  constructor(service: ProductService = productService) {
    this.productService = service;
  }

  getAllProducts = async (req: Request, res: Response): Promise<void> => {
    try {
      const category = req.query["category"];
      const filter: Record<string, unknown> = {};
      if (typeof category === "string") {
        filter["category"] = category;
      }

      const products = await this.productService.getAllProducts(filter);
      res.status(200).json({
        success: true,
        data: products,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to fetch products";
      res.status(500).json({
        success: false,
        message,
      });
    }
  };

  getProductById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = req.params["id"];
      if (!id || typeof id !== "string") {
        res.status(400).json({ success: false, message: "Valid Product ID is required" });
        return;
      }

      const product = await this.productService.getProductById(id);
      if (!product) {
        res.status(404).json({
          success: false,
          message: "Product not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: product,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to fetch product";
      res.status(500).json({
        success: false,
        message,
      });
    }
  };

  createProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const parseResult = createProductSchema.safeParse(req.body);
      if (!parseResult.success) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: parseResult.error.format(),
        });
        return;
      }

      const newProduct = await this.productService.createProduct(parseResult.data);
      res.status(201).json({
        success: true,
        message: "Product created successfully",
        data: newProduct,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to create product";
      res.status(400).json({
        success: false,
        message,
      });
    }
  };

  updateProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = req.params["id"];
      if (!id || typeof id !== "string") {
        res.status(400).json({ success: false, message: "Valid Product ID is required" });
        return;
      }

      const parseResult = updateProductSchema.safeParse(req.body);
      if (!parseResult.success) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: parseResult.error.format(),
        });
        return;
      }

      const updatedProduct = await this.productService.updateProduct(id, parseResult.data);
      if (!updatedProduct) {
        res.status(404).json({
          success: false,
          message: "Product not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: "Product updated successfully",
        data: updatedProduct,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to update product";
      res.status(400).json({
        success: false,
        message,
      });
    }
  };

  deleteProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = req.params["id"];
      if (!id || typeof id !== "string") {
        res.status(400).json({ success: false, message: "Valid Product ID is required" });
        return;
      }

      const deletedProduct = await this.productService.deleteProduct(id);
      if (!deletedProduct) {
        res.status(404).json({
          success: false,
          message: "Product not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: "Product deleted successfully",
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to delete product";
      res.status(500).json({
        success: false,
        message,
      });
    }
  };
}

export const productController = new ProductController();
export default productController;
