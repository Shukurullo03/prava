// validations/application.validation.js
import Joi from 'joi';

export const createApplicationSchema = Joi.object({
  fullName: Joi.string().min(3).required(),
  birthDate: Joi.date().iso().required(),
  address: Joi.string().min(5).required(),
  passportNumber: Joi.string().length(9).required(),
  category: Joi.string().valid('A', 'B', 'C', 'D').required()
});
