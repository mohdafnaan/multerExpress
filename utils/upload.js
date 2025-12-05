import multer from "multer";
import path from "path";

// Allowed file types
const allowedExt = [".jpg", ".jpeg", ".png"];
const allowedMime = ["image/jpeg", "image/png", "image/webp"];

const upload = multer({
  storage: multer.diskStorage({
    destination: "/home/afnaan/multerExpress/uploads",
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const name = path.basename(file.originalname, ext);
      const date = Date.now();
      cb(null, `${date}_${name}${ext}`);
    },
  }),
  limits: { fileSize: 2 * 1024 * 1024 }, // 2mb

  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype;
    if (!allowedExt.includes(ext) || !allowedMime.includes(mime)) {
      return cb(new Error("only .jpg, .jpeg, .png , webp allowed"));
    }
    cb(null, true);
  },
});

export default upload;
