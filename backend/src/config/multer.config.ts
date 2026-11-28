import { memoryStorage } from 'multer';
import { Request } from 'express';

const validMimeTypes = ['image/png', 'image/jpeg'];

export const multerConfig = {
  storage: memoryStorage(),
  fileFilter: (_req: Request, file: Express.Multer.File, cb: (error: Error | null, acceptFile: boolean) => void) => {
    if (validMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type, only PNG and JPG are allowed'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
};
