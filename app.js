// Importaciones de librerias
import mongoose from "mongoose"; // conecta a mongo db
import express from "express"; // crea servidores
import dotenv from "dotenv"; // llama las variables de 
import cors from "cors"; // Da seguridad
import { test } from "./backend/controllers/alumnos.controller.js";

dotenv.config(); // Acceder a la configuracion de dotenv

// Conectar una base de datos 
mongoose.connect(process.env.urlbd)
.then(()=>{
    console.log("Si funcionaaaaa")
})
.catch((error)=>{
    console.log("no jalo la base ptm", error)
}) //Promesa

const app = express(); //Creando un servidor local
app.use(cors()); //Seguridad en el servidor
app.listen(4000, ()=>{
    console.log("se escucha el servidor")
}) // Verificando funcionalidad del servidor

test();