import { Router } from "express";

import { authMiddleware } from "../middlewares/auth.middleware.js";

import { userController } from "../controllers/user.controller.js";
import { commonMiddleware } from "../middlewares/common.middleware.js";
import {
    createUserValidator,
    updateUserValidator,
} from "../validations/user.validate.js";

const router = Router();

router.get("/users", userController.getAll);

router.get("users/me", authMiddleware.checkAccessToken, userController.getMe);

router.get(
    "/users/:userId",
    authMiddleware.checkAccessToken,
    commonMiddleware.isIdValid("userId"),
    userController.getById,
);

router.post(
    "/users",
    authMiddleware.checkAccessToken,
    commonMiddleware.isBodyValid(createUserValidator),
    userController.create,
);

router.patch(
    "/users/:userId",
    authMiddleware.checkAccessToken,
    commonMiddleware.isIdValid("userId"),
    commonMiddleware.isBodyValid(updateUserValidator),
    userController.updateById,
);

router.delete(
    "/users/:userId",
    authMiddleware.checkAccessToken,
    commonMiddleware.isIdValid("userId"),
    userController.deleteById,
);

export const apiRouter = router;
