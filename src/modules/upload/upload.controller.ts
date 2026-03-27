import { Request, Response } from 'express';
import multer from 'multer';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import cloudinary from '../../config/cloudinary';

// Multer + Cloudinary storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req: any, file: any) => {
    const fileFormat = file.mimetype.split('/')[1];
    const allowedFormats = ['jpg', 'jpeg', 'png', 'webp'];
    const finalFormat = allowedFormats.includes(fileFormat as string)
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

const parser = multer({ storage });

// API controller
const uploadImages = (req: Request, res: Response) => {
  try {
    const files = req.files as any[];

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
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Cloudinary Upload Failed',
    });
  }
};

export { parser, uploadImages };
