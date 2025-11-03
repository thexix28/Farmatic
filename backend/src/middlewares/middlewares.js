import jwt from 'jsonwebtoken';
import {pool} from "../db.js";
export const usuarioAutenticado = (req, res, next)=>
    {
        try {
            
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
        
            next();
        } 
        catch (error) 
        {
            res.status(500).json({
                msg :  "ocurrio un error, intentelo mas tarde",
                mensaje_error: error 
            });
            return;    
        }
    }


const obtenerUsuarioAutenticado = async (req, res)=>
{
    const cookie = req.cookies['jwt'];
    const autenticado = jwt.verify(cookie, "secret");
    const [rows] = await pool.query("SELECT * FROM usuarios WHERE pk_usuario = ? LIMIT 1", [autenticado._id]);
    const usuario = rows[0];
    return usuario;
}

export const admin = async (req, res, next)=>
{
    try {
        const usuario = await obtenerUsuarioAutenticado(req, res);
    
        if(usuario.fk_rol !== 1)
        {
            console.log(usuario.fk_rol);
            res.status(403).json({'msg': "Debes ser administrador para acceder a este recurso"});
            return;
        }
    
        next();
        
    } catch (error) {
        res.status(500).json({
            msg :  "ocurrio un error, intentelo mas tarde",
            mensaje_error: error 
        });
        return;
    }
}