import { User } from "../models/user_model_schema.js";

class UserRepository {
    async getAll() {
        return await User.find({});
    }
    async create(dto) {
        return await User.create(dto);
    }
    async getById(userId) {
        return await User.findById(userId);
    }
    async getByEmail(email) {
        return await User.findOne({ email }).select("+password");
    }
    async updateById(userId, dto) {
        return await User.findByIdAndUpdate(userId, dto, { new: true });
    }
    async deleteById(userId) {
        return await User.findByIdAndDelete(userId);
    }
}
export const userRepository = new UserRepository();
