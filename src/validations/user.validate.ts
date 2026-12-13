import Joi from "joi";

export const createUserValidator = Joi.object({
    name: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    age: Joi.number().min(0).required(),
    password: Joi.string().min(8).required(),
});

export const updateUserValidator = Joi.object({
    name: Joi.string().min(3).optional(),
    age: Joi.number().min(0).optional(),
}).min(1);

export const signInValidator = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
});
