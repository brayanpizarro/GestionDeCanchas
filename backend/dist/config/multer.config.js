"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.multerConfig = void 0;
const multer_1 = require("multer");
const validMimeTypes = ['image/png', 'image/jpeg'];
exports.multerConfig = {
    storage: (0, multer_1.memoryStorage)(),
    fileFilter: (_req, file, cb) => {
        if (validMimeTypes.includes(file.mimetype)) {
            cb(null, true);
        }
        else {
            cb(new Error('Invalid file type, only PNG and JPG are allowed'), false);
        }
    },
    limits: {
        fileSize: 5 * 1024 * 1024,
    },
};
//# sourceMappingURL=multer.config.js.map