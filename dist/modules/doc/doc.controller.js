"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadDocument = void 0;
const busboy_1 = __importDefault(require("busboy"));
const doc_service_1 = require("./doc.service");
const uploadDocument = (req, res) => {
    const busboy = (0, busboy_1.default)({ headers: req.headers });
    let folderName = '';
    busboy.on('field', (fieldname, val) => {
        if (fieldname === 'folderName')
            folderName = val;
    });
    busboy.on('file', async (fieldname, fileStream, info) => {
        const { filename, mimeType } = info;
        const folderId = folderName === 'events'
            ? process.env.EVENTS_FOLDER
            : process.env.NOTIFICATION_FOLDER;
        try {
            const result = await doc_service_1.docService.uploadStreamToDrive(fileStream, filename, mimeType, folderId);
            res.status(200).json({ success: true, attachments: [result] });
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    });
    req.pipe(busboy);
};
exports.uploadDocument = uploadDocument;
//# sourceMappingURL=doc.controller.js.map