"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.gdriveRoutes = void 0;
const express_1 = __importDefault(require("express"));
const doc_controller_1 = require("./doc.controller");
const auth_1 = __importDefault(require("../../middlewares/auth"));
const router = express_1.default.Router();
// doc.routes.ts
router.post('/', (0, auth_1.default)('admin'), doc_controller_1.uploadDocument);
exports.gdriveRoutes = router;
//# sourceMappingURL=doc.routes.js.map