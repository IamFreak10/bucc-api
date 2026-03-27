"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.committeeRoutes = void 0;
const express_1 = __importDefault(require("express"));
const committee_controller_1 = require("./committee.controller");
const auth_1 = __importDefault(require("../../middlewares/auth"));
const router = express_1.default.Router();
// Public route: Member list dekhar jonno
router.get('/', committee_controller_1.committeeController.getCommittees);
// Admin only: Member add ar delete
router.post('/add-member', (0, auth_1.default)('admin'), committee_controller_1.committeeController.addMember);
router.delete('/:committeeName/:memberId', (0, auth_1.default)('admin'), committee_controller_1.committeeController.deleteMember);
router.patch('/update-member/:id', (0, auth_1.default)('admin'), committee_controller_1.committeeController.updateMember);
exports.committeeRoutes = router;
//# sourceMappingURL=committee.routes.js.map