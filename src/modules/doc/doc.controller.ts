import Busboy from 'busboy';
import { docService } from './doc.service';

export const uploadDocument = (req: any, res: any) => {
  const busboy = Busboy({ headers: req.headers });
  let folderName = '';

  busboy.on('field', (fieldname, val) => {
    if (fieldname === 'folderName') folderName = val;
  });

  busboy.on('file', async (fieldname, fileStream, info) => {
    const { filename, mimeType } = info;

    const folderId =
      folderName === 'events'
        ? process.env.EVENTS_FOLDER
        : process.env.NOTIFICATION_FOLDER;

    try {
      const result = await docService.uploadStreamToDrive(
        fileStream,
        filename,
        mimeType,
        folderId!
      );

      res.status(200).json({ success: true, attachments: [result] });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  });

  req.pipe(busboy);
};
