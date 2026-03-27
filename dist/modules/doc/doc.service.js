"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.docService = exports.uploadStreamToDrive = void 0;
const googleapis_1 = require("googleapis");
const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const REDIRECT_URI = 'https://developers.google.com/oauthplayground';
const REFRESH_TOKEN = process.env.REFRESH_TOKEN;
const oauth2Client = new googleapis_1.google.auth.OAuth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);
oauth2Client.setCredentials({ refresh_token: REFRESH_TOKEN });
const drive = googleapis_1.google.drive({ version: 'v3', auth: oauth2Client });
const uploadStreamToDrive = async (fileStream, fileName, mimeType, folderId) => {
    console.log('HIT');
    const drive = googleapis_1.google.drive({ version: 'v3', auth: oauth2Client });
    const response = await drive.files.create({
        requestBody: {
            name: `bucc_${Date.now()}_${fileName}`,
            parents: [folderId],
        },
        media: {
            mimeType: mimeType,
            body: fileStream,
        },
        fields: 'id, webViewLink',
    });
    return { id: response.data.id, url: response.data.webViewLink };
};
exports.uploadStreamToDrive = uploadStreamToDrive;
exports.docService = {
    uploadStreamToDrive: exports.uploadStreamToDrive,
};
//# sourceMappingURL=doc.service.js.map