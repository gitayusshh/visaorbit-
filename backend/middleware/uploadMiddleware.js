import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir = path.resolve("uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  }
});
const allowed = new Set([".pdf", ".jpg", ".jpeg", ".png"]);
function fileFilter(_req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase();
  if (!allowed.has(ext)) return cb(new Error("Only PDF, JPG, JPEG and PNG files are allowed."));
  cb(null, true);
}
export const uploadDocuments = multer({
  storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024, files: 4 }
}).fields([
  { name: "passport", maxCount: 1 },
  { name: "photograph", maxCount: 1 },
  { name: "bankStatement", maxCount: 1 },
  { name: "supportingDocument", maxCount: 1 }
]);
