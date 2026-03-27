"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const user_routes_1 = require("./modules/user/user.routes");
const upload_routes_1 = require("./modules/upload/upload.routes");
const auth_routes_1 = require("./modules/auth/auth.routes");
const loger_1 = __importDefault(require("./middlewares/loger"));
const passport_1 = __importDefault(require("passport"));
require("./config/passport.config");
const notice_routes_1 = require("./modules/notice/notice.routes");
const doc_routes_1 = require("./modules/doc/doc.routes");
const event_routes_1 = require("./modules/events/event.routes");
const blog_routes_1 = require("./modules/blog/blog.routes");
const committee_routes_1 = require("./modules/comittee/committee.routes");
const db_1 = __importDefault(require("./config/db"));
exports.app = (0, express_1.default)();
exports.app.use((0, cors_1.default)());
exports.app.use(express_1.default.urlencoded({ extended: true }));
// parser
exports.app.use(express_1.default.json());
exports.app.use(async (req, res, next) => {
    try {
        await (0, db_1.default)();
        next();
    }
    catch (error) {
        console.error('DB Connection Middleware Error:', error);
        res
            .status(500)
            .json({ message: 'Internal Server Error: Database Connection Failed' });
    }
});
exports.app.use(passport_1.default.initialize());
// User routes
exports.app.use('/users', user_routes_1.userRoutes);
// Upload API
exports.app.use('/upload', loger_1.default, upload_routes_1.uploadRoute);
// authroutes
exports.app.use('/auth', auth_routes_1.authRoutes);
// Gdrive routes
exports.app.use('/gdrive', doc_routes_1.gdriveRoutes);
// Event routes
exports.app.use('/events', event_routes_1.eventRoutes);
// Notice routes
exports.app.use('/notice', notice_routes_1.noticeRoutes);
// Blog routes
exports.app.use('/blogs', blog_routes_1.blogRoutes);
// Committee routes
exports.app.use('/committee', committee_routes_1.committeeRoutes);
exports.app.get('/', (req, res) => {
    res.send('BUCC api is running');
});
exports.default = exports.app;
//# sourceMappingURL=app.js.map