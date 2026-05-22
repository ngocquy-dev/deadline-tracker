// helpers/joi_helpers.js
const Joi = require('joi');

// Schema đăng ký người dùng (register)
const registerSchema = Joi.object({
  username: Joi.string()
    .required()
    .trim()
    .min(3)
    .max(30)
    .regex(/^[a-zA-Z0-9_]+$/)
    .messages({
      'string.empty': 'Tên người dùng không được để trống',
      'string.min': 'Tên người dùng phải có ít nhất {#limit} ký tự',
      'string.max': 'Tên người dùng không được quá {#limit} ký tự',
      'string.pattern.base': 'Tên người dùng chỉ được chứa chữ cái, số và dấu gạch dưới',
      'any.required': 'Tên người dùng là bắt buộc',
    }),
  email: Joi.string()
    .required()
    .email()
    .trim()
    .lowercase()
    .messages({
      'string.empty': 'Email không được để trống',
      'string.email': 'Email không hợp lệ',
      'any.required': 'Email là bắt buộc',
    }),
  password: Joi.string()
    .required()
    .min(6)
    .max(100)
    .messages({
      'string.empty': 'Mật khẩu không được để trống',
      'string.min': 'Mật khẩu phải có ít nhất {#limit} ký tự',
      'string.max': 'Mật khẩu không được quá {#limit} ký tự',
      'any.required': 'Mật khẩu là bắt buộc',
    }),
});

// Schema đăng nhập (login)
const loginSchema = Joi.object({
  email: Joi.string()
    .required()
    .email()
    .trim()
    .lowercase()
    .messages({
      'string.empty': 'Email không được để trống',
      'string.email': 'Email không hợp lệ',
      'any.required': 'Email là bắt buộc',
    }),
  password: Joi.string()
    .required()
    .messages({
      'string.empty': 'Mật khẩu không được để trống',
      'any.required': 'Mật khẩu là bắt buộc',
    }),
});

// Schema cập nhật thông tin user (mở rộng nếu cần)
const updateProfileSchema = Joi.object({
  username: Joi.string()
    .optional()
    .trim()
    .min(3)
    .max(30)
    .regex(/^[a-zA-Z0-9_]+$/),
  email: Joi.string()
    .optional()
    .email()
    .trim()
    .lowercase(),
  password: Joi.string()
    .optional()
    .min(6)
    .max(100),
}).min(1); // ít nhất một trường được cập nhật

module.exports = {
  registerSchema,
  loginSchema,
  updateProfileSchema
};