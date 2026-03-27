"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailRoutes = void 0;
const express_1 = __importDefault(require("express"));
const email_controller_1 = require("./email.controller");
const router = express_1.default.Router();
router.post('/', email_controller_1.emailController.triggerSuccessEmail);
exports.mailRoutes = router;
//# sourceMappingURL=email.routes.js.map