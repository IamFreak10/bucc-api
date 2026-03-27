"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadImages = exports.parser = void 0;
const multer_1 = __importDefault(require("multer"));
const multer_storage_cloudinary_1 = require("multer-storage-cloudinary");
const cloudinary_1 = __importDefault(require("../../config/cloudinary"));
// Multer + Cloudinary storage
const storage = new multer_storage_cloudinary_1.CloudinaryStorage({
    cloudinary: cloudinary_1.default,
    params: async (req, file) => {
        const fileFormat = file.mimetype.split('/')[1];
        const allowedFormats = ['jpg', 'jpeg', 'png', 'webp'];
        const finalFormat = allowedFormats.includes(fileFormat)
            ? fileFormat
            : 'png';
        const subFolder = req.body.folderName || 'notice';
        return {
            folder: `bucc/${subFolder}`, //
            format: finalFormat,
            transformation: [{ width: 800, height: 800, crop: 'limit' }],
            public_id: `${Date.now()}-${file.originalname.split('.')[0]}`,
        };
    },
});
const parser = (0, multer_1.default)({ storage });
exports.parser = parser;
// API controller
const uploadImages = (req, res) => {
    try {
        const files = req.files;
        if (!files || files.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No files uploaded. Field name must be "images"',
            });
        }
        // ফ্রন্টএন্ডের রিকোয়ারমেন্ট অনুযায়ী attachments অ্যারে ফরম্যাট
        const attachments = files.map((file) => ({
            id: file.filename, // Cloudinary public_id
            url: file.path, // Cloudinary secure_url
        }));
        return res.status(200).json({
            success: true,
            attachments,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message || 'Cloudinary Upload Failed',
        });
    }
};
exports.uploadImages = uploadImages;
//# sourceMappingURL=upload.controller.js.map