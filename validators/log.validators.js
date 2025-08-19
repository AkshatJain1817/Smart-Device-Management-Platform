import joi from 'joi';

export const logSchema = joi.object({
    event: joi.string().required(),
    value: joi.number().required()
});