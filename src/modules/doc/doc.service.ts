import { google } from 'googleapis';

const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const REDIRECT_URI = 'https://developers.google.com/oauthplayground';
const REFRESH_TOKEN = process.env.REFRESH_TOKEN;

const oauth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);
oauth2Client.setCredentials({ refresh_token: REFRESH_TOKEN } as any);

const drive = google.drive({ version: 'v3', auth: oauth2Client });

export const uploadStreamToDrive = async (
  fileStream: any,
  fileName: string,
  mimeType: string,
  folderId: string
) => {
  console.log('HIT');
  const drive = google.drive({ version: 'v3', auth: oauth2Client });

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

export const docService = {
  uploadStreamToDrive,
};
