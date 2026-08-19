import UserModel, { type IUser, type IUserDocument, type UpdateUserInput } from "../model/user.model.js";

export class UserRepository {
  async create(userData: Partial<IUser> | UpdateUserInput): Promise<IUserDocument> {
    const user = new UserModel(userData);
    return await user.save();
  }

  async findById(id: string): Promise<IUserDocument | null> {
    return await UserModel.findById(id).select("-password").exec();
  }

  async findByEmail(email: string, includePassword = false): Promise<IUserDocument | null> {
    const query = UserModel.findOne({ email: email.toLowerCase() });
    if (!includePassword) {
      query.select("-password");
    }
    return await query.exec();
  }

  async findAll(filter: Record<string, unknown> = {}): Promise<IUserDocument[]> {
    return await UserModel.find(filter).select("-password").exec();
  }

  async update(id: string, updateData: UpdateUserInput): Promise<IUserDocument | null> {
    return await UserModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    })
      .select("-password")
      .exec();
  }

  async delete(id: string): Promise<IUserDocument | null> {
    return await UserModel.findByIdAndDelete(id).select("-password").exec();
  }
}

export const userRepository = new UserRepository();
export default userRepository;
