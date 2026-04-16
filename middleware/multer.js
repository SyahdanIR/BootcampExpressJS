import multer from "multer";
import path from "path";

//proses deklarasi path dan penamaan file
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    const ext = path.extname(file.originalname)
    const withoutExt = path.basename(file.originalname, ext)
    cb(null, withoutExt + '-' + uniqueSuffix + '-' + ext)
  }
})

//file filter (validation file type)
const fileFilter = (req, file, cb) => {
    //1. Check mime type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg']

    //2. Check File extension
    const ext = path.extname(file.originalname).toLowerCase();
    const allowedExt = ['.jpg', '.jpeg', '.png'];

    //Harus Melewati nomor 1 dan 2
    const isMimeTypeValid = allowedTypes.includes(file.mimetype);
    const isExtensionValid = allowedExt.includes(ext);

    if (isMimeTypeValid && isExtensionValid) {
        cb(null, true);
    } else {
        if (!isMimeTypeValid) {
            cb(new Error('file harus berupa file png, jpg, atau jpeg'), false);
        } else {
            cb(new Error('file extention tidak sesuai!'), false);
        }
    }
}

//Limit file size (5 MB) + create upload middleware
const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    }
})

export default upload;