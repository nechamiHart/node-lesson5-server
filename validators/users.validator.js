import Joi from "joi";


export const logUpSchema = Joi.object ({
        name: Joi.string().required(),
        email: Joi.string().email().optional(),
        password: Joi.string().alphanum().required()
})

export const loginSchema = Joi.object({
    code:Joi.number().required(),
    email:Joi.string().email().optional(),
    password:Joi.string().alphanum().required()
})