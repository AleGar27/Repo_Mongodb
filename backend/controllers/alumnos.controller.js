import { TablaAlumnos } from "../models/alumnos.model.js"

TablaAlumnos.create({
    name:"jesus",
    edad:25,
    calificacion:10
},
{
    name:"jessy",
    edad:24,
    calificacion:9.9
},
{
    name:"alejandra",
    edad:19,
    calificacion:10
}
)

export const test = ()=>{
    console.log("Se esta llamando el controlador desde app")
}