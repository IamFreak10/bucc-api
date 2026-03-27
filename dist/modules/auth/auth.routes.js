"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoutes = void 0;
const express_1 = __importDefault(require("express"));
const auth_controllers_1 = require("./auth.controllers");
const passport_1 = __importDefault(require("passport"));
const router = express_1.default.Router();
router.post('/login', auth_controllers_1.authController.userLogin);
// --- Notun Google Auth Routes ---
// ১. Google Login Trigger
// auth.routes.ts
router.get('/google', passport_1.default.authenticate('google', {
    scope: [
        'profile',
        'email',
        'openid',
        'https://www.googleapis.com/auth/userinfo.profile',
    ],
}));
// ২. Google Callback Route
router.get('/google/callback', passport_1.default.authenticate('google', {
    session: false,
    failureRedirect: '/login',
}), auth_controllers_1.authController.googleLoginSuccess // Controller-e ei function ta banate hobe
);
exports.authRoutes = router;
//# sourceMappingURL=auth.routes.js.map