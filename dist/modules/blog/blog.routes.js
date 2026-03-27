"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.blogRoutes = void 0;
const express_1 = __importDefault(require("express"));
const blog_controller_1 = require("./blog.controller");
const auth_1 = __importDefault(require("../../middlewares/auth"));
const router = express_1.default.Router();
// Admin Only actions
router.post('/', (0, auth_1.default)('admin'), blog_controller_1.blogController.postBlog);
router.patch('/:id', (0, auth_1.default)('admin'), blog_controller_1.blogController.updateBlog);
router.delete('/:id', (0, auth_1.default)('admin'), blog_controller_1.blogController.deleteBlog);
// Public actions
router.get('/', blog_controller_1.blogController.getBlogs);
router.get('/:id', blog_controller_1.blogController.getBlogById);
exports.blogRoutes = router;
//# sourceMappingURL=blog.routes.js.map