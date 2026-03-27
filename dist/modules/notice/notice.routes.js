"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.noticeRoutes = void 0;
const express_1 = __importDefault(require("express"));
const notice_controller_1 = require("./notice.controller");
const auth_1 = __importDefault(require("../../middlewares/auth"));
const router = express_1.default.Router();
router.post('/topic', (0, auth_1.default)('admin'), notice_controller_1.noticeController.addTopic);
router.delete('/topic/:id', (0, auth_1.default)('admin'), notice_controller_1.noticeController.deleteTopic);
router.post('/', (0, auth_1.default)('admin'), notice_controller_1.noticeController.postNotice);
router.get('/', notice_controller_1.noticeController.getNotice);
router.get('/topic', notice_controller_1.noticeController.getTopic);
router.delete('/:id', (0, auth_1.default)('admin'), notice_controller_1.noticeController.deleteNotice);
router.patch('/:id', (0, auth_1.default)('admin'), notice_controller_1.noticeController.updateNotice);
router.get('/:id', notice_controller_1.noticeController.getNoticeById);
exports.noticeRoutes = router;
//# sourceMappingURL=notice.routes.js.map