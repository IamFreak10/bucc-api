"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const user_service_1 = require("./user.service");
const userPost = async (req, res) => {
    try {
        const user = await user_service_1.userService.createUser(req.body);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found',
            });
        }
        return res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: user,
        });
    }
    catch (e) {
        return res.status(500).json({
            success: false,
            message: e.message,
        });
    }
};
const getMe = async (req, res) => {
    try {
        const user = req.user;
        const result = await user_service_1.userService.getMyProfileByEmail(user.email);
        res.status(200).json({
            success: true,
            data: result,
        });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
const updateMe = async (req, res) => {
    try {
        const user = req.user;
        const result = await user_service_1.userService.updateProfile(user.email, req.body);
        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            data: result,
        });
    }
    catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
exports.userController = {
    userPost,
    getMe,
    updateMe,
};
//# sourceMappingURL=user.controller.js.map