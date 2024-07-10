
import { pool } from "../../db.js";

export const validarNuevoUsuario = async (nombre, apellido, correo, clave)=>
{
    nombre = nombre.trim();
    apellido = apellido.trim();
    correo = correo.trim();
    clave = clave.trim();
    const errores = [];
    let regex;
    //VALIDACIONES PARA EL EMAIL
    regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if(!regex.test(correo))
        {
            errores.push({correo: "Inserte un correo electrónico válido"});
        }

        let [rows] = await pool.query("SELECT COUNT(*) AS cantidad FROM usuarios WHERE correo = ? LIMIT 1", [correo]);
        //console.log(rows[0]);
        if(rows[0].cantidad > 0)
        {
            //console.log("ya hay un correo");
            errores.push({correo: "Este correo electrónico ya existe"})
        }
        //console.log(errores);

        if(nombre.length < 3)
        {
            errores.push({nombre : "Debe contener al menos 3 caracteres"});
        }

        if(apellido.length < 3)
        {
            errores.push({apellido : "Debe contener al menos 3 caracteres"});
        }

        if(clave.length < 4)
        {
            errores.push({clave: "Debe contener al menos 4 caracteres"});
        }
        return errores;
}