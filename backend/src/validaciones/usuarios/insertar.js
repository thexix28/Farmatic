
import { pool } from "../../db.js";
import jwt from 'jsonwebtoken';

export const validarNuevoUsuario = async (nombre, apellido, correo, clave)=>
{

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

export const autenticado = (req, res)=>
{
    const cookie = req.cookies['jwt'];
      
    if(!cookie)
    {
        res.status(401).json({
            mensaje:"el usuario no se encuentra autenticado"
        });
        
        return false;
    }
    const autenticado = jwt.verify(cookie, "secret");
    
    if(!autenticado)
    {
        res.status(401).json({
            mensaje:"el usuario no se encuentra autenticado"
        });
        return false;
    }

    return autenticado._id;
}