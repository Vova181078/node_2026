import { NextFunction, Request, Response } from "express";
import { IUser } from "../interfaces/user.interface.js";
import { userService } from "../services/user.service.js";

class UserController {
    public async getAll(_req: Request, res: Response, next: NextFunction) {
        try {
            const result = await userService.getAll();
            res.json(result);
        } catch (e) {
            next(e);
        }
    }
    public async getMe(req: Request, res: Response, next: NextFunction) {
        try {
            const { userId } = res.locals.tokenPayload;
            const result = await userService.getById(userId);
            res.json(result);
        } catch (e) {
            next(e);
        }
    }

    public async create(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await userService.create(req.body);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }

    public async getById(
        req: Request<{ userId: string }>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { userId } = req.params;
            const result = await userService.getById(userId);
            res.json(result);
        } catch (e) {
            next(e);
        }
    }
    public async updateById(
        req: Request<{ userId: string }, unknown, Partial<IUser>>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { userId } = req.params;
            const result = await userService.updateById(userId, req.body);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }

    public async deleteById(
        req: Request<{ userId: string }>,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { userId } = req.params;
            await userService.deleteById(userId);
            res.sendStatus(204);
        } catch (e) {
            next(e);
        }
    }
}

export const userController = new UserController();
