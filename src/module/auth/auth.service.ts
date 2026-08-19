import crypto from "node:crypto";
import userRepository, { UserRepository } from "../../repository/user.repository.js";
import type { IUser, IUserDocument } from "../../model/user.model.js";

export class AuthService {
  private userRepo: UserRepository;

  constructor(userRepo: UserRepository = userRepository) {
    this.userRepo = userRepo;
  }

  private hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${hash}`;
  }

  private verifyPassword(password: string, storedHash: string): boolean {
    const parts = storedHash.split(":");
    if (parts.length !== 2) return false;
    const salt = parts[0]!;
    const originalHash = parts[1]!;
    const hashBuffer = crypto.scryptSync(password, salt, 64);
    const keyBuffer = Buffer.from(originalHash, "hex");
    return crypto.timingSafeEqual(hashBuffer, keyBuffer);
  }

  async register(userData: {
    name: string;
    email: string;
    password: string;
    role?: ("admin" | "user") | undefined;
  }): Promise<{ user: Partial<IUserDocument>; message: string }> {
    const existingUser = await this.userRepo.findByEmail(userData.email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    const hashedPassword = this.hashPassword(userData.password);
    const newUser = await this.userRepo.create({
      name: userData.name,
      email: userData.email,
      password: hashedPassword,
      role: userData.role ?? "user",
    });

    const userObj = newUser.toObject() as Partial<IUserDocument>;
    delete userObj.password;

    return {
      user: userObj,
      message: "User registered successfully",
    };
  }

  async login(credentials: {
    email: string;
    password: string;
  }): Promise<{ user: Partial<IUserDocument>; message: string }> {
    const user = await this.userRepo.findByEmail(credentials.email, true);
    if (!user || !user.password) {
      throw new Error("Invalid email or password");
    }

    const isMatch = this.verifyPassword(credentials.password, user.password);
    if (!isMatch) {
      throw new Error("Invalid email or password");
    }

    const userObj = user.toObject() as Partial<IUserDocument>;
    delete userObj.password;

    return {
      user: userObj,
      message: "Login successful",
    };
  }
}

export const authService = new AuthService();
export default authService;
