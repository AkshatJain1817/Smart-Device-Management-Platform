import joi from 'joi';

export const signupSchema = joi.object({
    name: joi.string().min(3).max(30).required(),
    email: joi.string().email().required(),
    password: joi.string().min(6).max(100).required(),
    role: joi.string().valid('user', 'admin').default('user')
})

export const loginSchema = joi.object({
    email: joi.string().email().required(),
    password: joi.string().min(6).required()
})