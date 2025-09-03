// validations/result.validation.js
import Joi from 'joi';

export const resultSchema = Joi.object({
  total: Joi.number().integer().min(1).required(),
  correct: Joi.number().integer().min(0).required()
});
