"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const auth_service_1 = require("./auth.service");
const config_1 = __importDefault(require("../../config"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const userLogin = async (req, res) => {
    try {
        const result = await auth_service_1.authService.loginUser(req.body.email, req.body.password);
        if (!result) {
            return res.status(404).json({
                scuccess: false,
                message: 'User Not Found',
            });
        }
        res.status(201).json({
            success: true,
            message: 'Login successfully',
            data: result,
        });
    }
    catch (err) {
        res.status(201).json({
            sucess: false,
            message: err.message,
        });
    }
};
// auth.controllers.ts
// auth.controllers.ts
const googleLoginSuccess = async (req, res) => {
    try {
        const user = req.user;
        if (!user) {
            return res.redirect(`${process.env.FRONTEND_URL}/login?error=auth_failed`);
        }
        const token = jsonwebtoken_1.default.sign({
            id: user.id,
            email: user.email,
            role: user.role,
        }, config_1.default.jwtsecret, { expiresIn: '7d' });
        const userData = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            gender: user.gender,
            age: user.age,
            phone: user.phone,
            photo_url: user.photo_url,
            is_active: user.is_active,
        };
        const userJson = encodeURIComponent(JSON.stringify(userData));
        // রিডাইরেক্ট
        res.redirect(`${process.env.FRONTEND_URL}/login-success?token=${token}&user=${userJson}`);
    }
    catch (err) {
        res.redirect(`${process.env.FRONTEND_URL}/login?error=server_error`);
    }
};
exports.authController = {
    userLogin,
    googleLoginSuccess,
};
//# sourceMappingURL=auth.controllers.js.map