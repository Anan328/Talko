import grid from "gridfs-stream";
import mongoose from "mongoose";

const url = "http://localhost:8000";
let gfs, gridFsBucket;

const conn = mongoose.connection;
conn.once("open", () => {
  gridFsBucket = new mongoose.mongo.GridFSBucket(conn.db, {
    bucketName: "files",
  });
  gfs = grid(conn.db, mongoose.mongo);
  gfs.collection("files");
});
export const uploadFile = (req, res) => {
  // console.log("Upload file triggered", req.file);

  if (!req.file) {
    return res.status(404).json("File not Found");
  }
  const imageUrl = `${url}/file/${req.file.filename}`;
  return res.status(200).json(imageUrl);
};

export const getImage = async (req, res) => {
    try {   
        const file = await gfs.files.findOne({ filename: req.params.filename });
        // const readStream = gfs.createReadStream(file.filename);
        // readStream.pipe(response);
        const readStream = gridFsBucket.openDownloadStream(file._id);
        readStream.pipe(res);
    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
}
