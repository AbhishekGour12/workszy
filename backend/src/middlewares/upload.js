const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const createUploader = (folder, allowedMimes, maxSizeMb = 5) => {
  const destDir = path.join(process.cwd(), 'uploads', folder);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, destDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${crypto.randomUUID()}${ext}`);
    },
  });

  return multer({
    storage,
    limits: { fileSize: maxSizeMb * 1024 * 1024 },
    fileFilter: (_req, file, cb) => {
      if (allowedMimes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('Unsupported file type'));
      }
    },
  });
};

const uploadResume = createUploader(
  'resumes',
  ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  5
);

const uploadAvatar = createUploader(
  'avatars',
  ['image/jpeg', 'image/png', 'image/webp'],
  3
);

const uploadAttachment = createUploader(
  'attachments',
  ['application/pdf', 'image/jpeg', 'image/png', 'application/zip'],
  10
);

module.exports = { uploadResume, uploadAvatar, uploadAttachment };
