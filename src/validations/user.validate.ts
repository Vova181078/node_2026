import Joi from "joi";

// 1. Для реєстрації (POST /sign-up) та створення юзера
export const createUserValidator = Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    age: Joi.number().min(0).required(),
    password: Joi.string().min(8).required(),
});

// 2. Для часткового оновлення юзера (PATCH /:userId) — без email та password
export const updateUserValidator = Joi.object({
    name: Joi.string().min(3).optional(),
    age: Joi.number().min(0).optional(),
}).min(1);

// 3. Для входу в систему (POST /sign-in)
export const signInValidator = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
});
