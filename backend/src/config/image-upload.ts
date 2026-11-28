import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { extname } from 'path';
import { v2 as cloudinary } from 'cloudinary';
import { v4 as uuidv4 } from 'uuid';

const isCloudinaryConfigured = () =>
  !!process.env.CLOUDINARY_URL ||
  (!!process.env.CLOUDINARY_CLOUD_NAME &&
    !!process.env.CLOUDINARY_API_KEY &&
    !!process.env.CLOUDINARY_API_SECRET);

const configureCloudinary = () => {
  // Con CLOUDINARY_URL el SDK se configura solo
  if (process.env.CLOUDINARY_URL) return;
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
};

/**
 * Sube la imagen a Cloudinary y devuelve su URL https.
 * Sin credenciales de Cloudinary (desarrollo local) la guarda en ./uploads.
 */
export async function saveUploadedImage(file: Express.Multer.File): Promise<string> {
  if (isCloudinaryConfigured()) {
    configureCloudinary();
    const folder = process.env.CLOUDINARY_FOLDER || 'gestion-canchas';
    return new Promise<string>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder, resource_type: 'image' }, (error, result) => {
          if (error || !result) {
            return reject(error ?? new Error('Cloudinary no devolvió resultado'));
          }
          resolve(result.secure_url);
        })
        .end(file.buffer);
    });
  }

  const uploadPath = './uploads';
  if (!existsSync(uploadPath)) {
    mkdirSync(uploadPath, { recursive: true });
  }
  const filename = `${uuidv4()}${extname(file.originalname).toLowerCase()}`;
  writeFileSync(`${uploadPath}/${filename}`, file.buffer);
  return `uploads/${filename}`;
}
