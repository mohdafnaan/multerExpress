import express from "express";
import dotenv from "dotenv";
dotenv.config();
import upload from "./utils/upload.js";

const app = express();
app.use(express.json());

const port = process.env.PORT;


// app.post("/uploads",uploads.single("file"),(req,res)=>{
//     try {
//         res.status(200).json({msg : "file uploaded", file : req.file})
//     } catch (error) {
//         console.log(error);
//         res.status(500).json({msg : json})
//     }
// })
app.post("/uploads", upload.array("photos",5),(req,res)=>{
    try {
        console.log(req.files);
        res.status(200).json({msg : "files uploaded", file : req.files})
    } catch (error) {
        console.log(error);
        res.status(200).json({msg : error})
    }
})
app.listen(port,()=>{
    console.log(`server running at http://localhost:5000/uploads`);
})