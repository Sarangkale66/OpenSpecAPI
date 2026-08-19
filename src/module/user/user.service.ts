import crypto from "node:crypto";
import userRepository, { UserRepository } from "../../repository/user.repository.js";
import type { IUserDocument, UpdateUserInput } from "../../model/user.model.js";

export class UserService {
  private userRepo: UserRepository;

  constructor(userRepo: UserRepository = userRepository) {
    this.userRepo = userRepo;
  }

  private hashPassword(password: string): string {
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = crypto.scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${hash}`;
  }

  async getAllUsers(): Promise<IUserDocument[]> {
    return await this.userRepo.findAll();
  }

  async getUserById(id: string): Promise<IUserDocument | null> {
    return await this.userRepo.findById(id);
  }

  async createUser(userData: {
    name: string;
    email: string;
    password: string;
    role?: ("admin" | "user") | undefined;
  }): Promise<IUserDocument> {
    const existing = await this.userRepo.findByEmail(userData.email);
    if (existing) {
      throw new Error("User with this email already exists");
    }

    const hashedPassword = this.hashPassword(userData.password);
    const user = await this.userRepo.create({
      ...userData,
      password: hashedPassword,
    });

    const userObj = user.toObject() as Partial<IUserDocument>;
    delete userObj.password;
    return userObj as IUserDocument;
  }

  async updateUser(
    id: string,
    updateData: UpdateUserInput
  ): Promise<IUserDocument | null> {
    const dataToUpdate = { ...updateData };
    if (dataToUpdate.password) {
      dataToUpdate.password = this.hashPassword(dataToUpdate.password);
    }
    return await this.userRepo.update(id, dataToUpdate);
  }

  async deleteUser(id: string): Promise<IUserDocument | null> {
    return await this.userRepo.delete(id);
  }
}

export const userService = new UserService();
export default userService;
