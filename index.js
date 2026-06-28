import express from "express";
import fileUpload from "express-fileupload";
import { uploadFile } from './s3.js';

const app = express();
app.use(fileUpload({
    useTempFiles : true,
    tempFileDir : './uploads',
}));

app.get("/", (req, res) => {
    res.json({message : "Prueba de subida de archivos numero 3, uwu "})
})

app.post("/files", async (req, res) => {
    // Verificamos que sí venga un archivo en la petición
    if (!req.files || !req.files.file) {
        return res.status(400).json({ message: "No se subió ningún archivo" });
    }

    // Si mandas varios archivos, esto extrae solo el primero
    const archivo = Array.isArray(req.files.file) ? req.files.file[0] : req.files.file;

    try {
        await uploadFile(archivo);
        res.json({ message: "Archivo subido correctamente a AWS S3" });
    } catch (error) {
        console.error("Error al subir:", error);
        res.status(500).json({ message: "Hubo un error al subir el archivo" });
    }
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
})