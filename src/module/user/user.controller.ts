import type { Request, Response } from "express";
import { z } from "zod";
import userService, { UserService } from "./user.service.js";

const createUserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "user"]).optional(),
});

const updateUserSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  role: z.enum(["admin", "user"]).optional(),
});

export class UserController {
  private userService: UserService;

  constructor(service: UserService = userService) {
    this.userService = service;
  }

  getAllUsers = async (_req: Request, res: Response): Promise<void> => {
    try {
      const users = await this.userService.getAllUsers();
      res.status(200).json({
        success: true,
        data: users,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to fetch users";
      res.status(500).json({
        success: false,
        message,
      });
    }
  };

  getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = req.params["id"];
      if (!id || typeof id !== "string") {
        res.status(400).json({ success: false, message: "Valid User ID is required" });
        return;
      }

      const user = await this.userService.getUserById(id);
      if (!user) {
        res.status(404).json({
          success: false,
          message: "User not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: user,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to fetch user";
      res.status(500).json({
        success: false,
        message,
      });
    }
  };

  createUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const parseResult = createUserSchema.safeParse(req.body);
      if (!parseResult.success) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: parseResult.error.format(),
        });
        return;
      }

      const newUser = await this.userService.createUser({
        name: parseResult.data.name,
        email: parseResult.data.email,
        password: parseResult.data.password,
        role: parseResult.data.role,
      });
      res.status(201).json({
        success: true,
        message: "User created successfully",
        data: newUser,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to create user";
      res.status(400).json({
        success: false,
        message,
      });
    }
  };

  updateUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = req.params["id"];
      if (!id || typeof id !== "string") {
        res.status(400).json({ success: false, message: "Valid User ID is required" });
        return;
      }

      const parseResult = updateUserSchema.safeParse(req.body);
      if (!parseResult.success) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: parseResult.error.format(),
        });
        return;
      }

      const updatedUser = await this.userService.updateUser(id, parseResult.data);
      if (!updatedUser) {
        res.status(404).json({
          success: false,
          message: "User not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: updatedUser,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to update user";
      res.status(400).json({
        success: false,
        message,
      });
    }
  };

  deleteUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = req.params["id"];
      if (!id || typeof id !== "string") {
        res.status(400).json({ success: false, message: "Valid User ID is required" });
        return;
      }

      const deletedUser = await this.userService.deleteUser(id);
      if (!deletedUser) {
        res.status(404).json({
          success: false,
          message: "User not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: "User deleted successfully",
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to delete user";
      res.status(500).json({
        success: false,
        message,
      });
    }
  };
}

export const userController = new UserController();
export default userController;
