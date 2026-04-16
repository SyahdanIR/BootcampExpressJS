import multer from "multer";

export function handleUploadErrors(upload) {    
    return (req, res, next) => {
        upload(req, res, (err) => {
            if (err instanceof multer.MulterError) {
                if (err.code === "LIMIT_FILE_SIZE") {
                    req.flash("error", "File size is too large");
                } else if (err.code === "LIMIT_FILE_COUNT") {
                    req.flash("error", "Too Many Files!");
                } else {
                    req.flash("error", err.message);
                }
                return res.redirect("/my-project");
            } else if(err){
                req.flash("error", err.message);
                return res.redirect("/my-project");
            } else{
                next(); //jika sukses
            }
        });
    }
}