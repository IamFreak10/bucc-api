"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventRoutes = void 0;
const express_1 = __importDefault(require("express"));
const auth_1 = __importDefault(require("../../middlewares/auth"));
const event_controller_1 = require("./event.controller");
const router = express_1.default.Router();
// Public routes
router.get('/', event_controller_1.eventController.getEvents);
router.get('/:id', event_controller_1.eventController.getEventById);
// Admin only routes
router.post('/', (0, auth_1.default)('admin'), event_controller_1.eventController.postEvent);
router.patch('/:id', (0, auth_1.default)('admin'), event_controller_1.eventController.updateEvent);
router.delete('/:id', (0, auth_1.default)('admin'), event_controller_1.eventController.deleteEvent);
exports.eventRoutes = router;
//# sourceMappingURL=event.routes.js.map