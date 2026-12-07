import Joi from "joi";
import detectInjection from "../../common/middleware/detectInjection.js";

export const createBannerValidate = Joi.object({
  name: Joi.string().trim().min(1).required().custom(detectInjection),
  altText: Joi.string().optional().allow("").custom(detectInjection),
  sortOrder: Joi.number().integer().min(0).optional(),
  isActive: Joi.boolean().optional(),
});

export const updateBannerValidate = Joi.object({
  name: Joi.string().trim().min(1).optional().custom(detectInjection),
  altText: Joi.string().optional().allow("").custom(detectInjection),
  imageURL: Joi.string().optional().allow("").custom(detectInjection),
  sortOrder: Joi.number().integer().min(0).optional(),
  isActive: Joi.boolean().optional(),
});
