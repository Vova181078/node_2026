// 1. Замінили userRepository на userService (перевір правильний шлях до файлу сервісу!)
import { userService } from "../services/user.service.js";

export const userController = {
    async getAll(req, res, next) {
        try {
            const allUsers = await userService.getAll();
            res.status(200).json(allUsers);
        } catch (err) {
            next(err);
        }
    },

    async getById(req, res, next) {
        try {
            const userId = req.params.userId;
            // Сервіс сам знайде юзера або кине ApiError("User Not Found", 404)
            const user = await userService.getById(userId);
            res.status(200).json(user);
        } catch (err) {
            next(err);
        }
    },

    async create(req, res, next) {
        try {
            const dto = req.body;
            const newUser = await userService.create(dto);
            res.status(201).json(newUser);
        } catch (err) {
            next(err);
        }
    },

    async update(req, res, next) {
        try {
            const userId = req.params.userId;
            const dto = req.body;
            // Прибрали перевірки name та age.
            // Сервіс сам перевірить, чи є такий userId (404), і оновить дані.
            const updatedUser = await userService.updateById(userId, dto);
            res.status(200).json(updatedUser);
        } catch (err) {
            next(err);
        }
    },

    async delete(req, res, next) {
        try {
            const userId = req.params.userId;
            await userService.deleteById(userId);
            res.status(204).send();
        } catch (err) {
            next(err);
        }
    },
};
