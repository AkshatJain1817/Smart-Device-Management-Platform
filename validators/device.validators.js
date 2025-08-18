import joi from 'joi';

export const deviceSchema = joi.object({
    name: joi.string().min(3).max(50).required(),
    type: joi.string().valid("light", "meter", "fan", "ac", "other").required(),
    status: joi.string().valid("active", "inactive", "maintenance").default("inactive"),
})

export const heartbeatSchema = joi.object({
    status: joi.string().valid("active", "inactive", "maintenance" ).required(),
})