"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoutes = void 0;
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("./user.controller");
const auth_1 = __importDefault(require("../../middlewares/auth"));
const router = express_1.default.Router();
router.post('/', user_controller_1.userController.userPost);
router.get('/me', (0, auth_1.default)('user', 'admin'), user_controller_1.userController.getMe);
router.patch('/update-me', (0, auth_1.default)('user', 'admin'), user_controller_1.userController.updateMe);
exports.userRoutes = router;
//# sourceMappingURL=user.routes.js.map