import multer from "multer";
import { GridFsStorage } from "multer-gridfs-storage";

import dotenv from "dotenv";

dotenv.config();

const url = process.env.URL;

const storage = new GridFsStorage({
  url,
  file: (req, file) => {
    // const match = ["image/png", "image/jpg","image/jpeg"];
    // console.log(file);
    // console.log(match.indexOf(file.mimetype) === -1);
    // if(match.indexOf(file.mimetype) === -1)
    //     return`${Date.now()}-file-${file.originalname}`;

    return {
      bucketName: "files",
      filename: `${Date.now()}-file-${file.originalname}`,
    };
  },
});

export default multer({ storage });
