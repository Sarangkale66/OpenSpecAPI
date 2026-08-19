import type { Request, Response } from "express";
import { z } from "zod";
import authService, { AuthService } from "./auth.service.js";

const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["admin", "user"]).optional(),
});

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export class AuthController {
  private authService: AuthService;

  constructor(service: AuthService = authService) {
    this.authService = service;
  }

  register = async (req: Request, res: Response): Promise<void> => {
    try {
      const parseResult = registerSchema.safeParse(req.body);
      if (!parseResult.success) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: parseResult.error.format(),
        });
        return;
      }

      const result = await this.authService.register({
        name: parseResult.data.name,
        email: parseResult.data.email,
        password: parseResult.data.password,
        role: parseResult.data.role,
      });

      res.status(201).json({
        success: true,
        message: result.message,
        data: result.user,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Registration failed";
      res.status(400).json({
        success: false,
        message,
      });
    }
  };

  login = async (req: Request, res: Response): Promise<void> => {
    try {
      const parseResult = loginSchema.safeParse(req.body);
      if (!parseResult.success) {
        res.status(400).json({
          success: false,
          message: "Validation error",
          errors: parseResult.error.format(),
        });
        return;
      }

      const result = await this.authService.login({
        email: parseResult.data.email,
        password: parseResult.data.password,
      });

      res.status(200).json({
        success: true,
        message: result.message,
        data: result.user,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Authentication failed";
      res.status(401).json({
        success: false,
        message,
      });
    }
  };
}

export const authController = new AuthController();
export default authController;
