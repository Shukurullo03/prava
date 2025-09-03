// validations/auth.validation.js
import Joi from 'joi';

export const registerSchema = Joi.object({
  firstName: Joi.string().min(2).required(),
  lastName: Joi.string().min(2).required(),
  phone: Joi.string().pattern(/^\+998\d{9}$/).required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('user', 'admin').optional()
});

export const loginSchema = Joi.object({
  phone: Joi.string().pattern(/^\+998\d{9}$/).required(),
  password: Joi.string().required()
});
