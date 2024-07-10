import {pool} from "../db.js";
import { validarNuevoUsuario } from "../validaciones/usuarios/insertar.js";


export const obtenerProductos = async(req, res)=>
{
    try {
        const [rows] = await pool.query("SELECT * FROM employees AS empleado JOIN roles AS rol ON empleado.rol_id = rol.id");
        res.status(200).json(rows);
        
    } catch (error) {
        res.status(500).json({msg:'Ocurrio un error inesperado', mensaje_error: error})
    }
}

export const getEmployee = async(req, res)=>
{
    try {
        const id = req.params.id;
        const [rows] =  await pool.query("SELECT * FROM employees AS empleado JOIN roles AS rol ON empleado.rol_id = rol.id WHERE empleado.id = ?", [id]);

        if(rows.length <= 0)
        {
            return res.status(404).json({ msg : "no se ha encontrado el recurso"});    
        } 

        res.status(200).json({
            data : rows[0]  
        });
        
    } catch (error) {
        res.status(500).json({
            msg : "ocurrio un error intentelo mas tarde",
            mensaje_error : error
        });
    }
}

export const crearUsuario = async(req, res)=>
{
    try {
        let {nombre, apellido,  correo, clave} = req.body;
        nombre = nombre.trim();
        apellido = apellido.trim();
        correo = correo.trim();
        clave = clave.trim();
        const errores = await validarNuevoUsuario(nombre, apellido, correo, clave);
        if(errores.length > 0)
        {
            return res.status(400).json({errores: errores});
        }
        await pool.query("INSERT INTO usuarios (nombre, apellido, correo, clave, fk_rol) VALUES (?, ?, ?, ?, ?)", [nombre, apellido, correo, clave, 2]);
        res.status(201).json({
            msg :  "se ha insertado el usuario con éxito",
        });
        
    } 
    catch (error) {

        res.status(500).json({
            msg :  "ocurrio un error, intentelo mas tarde",
            mensaje_error: error
        })
    }
}


export const deleteEmployee = async(req, res) =>
{
    try {
        const id = req.params.id;
        const [result] =  await pool.query("DELETE FROM employees WHERE id = ?", [id]);

        if(result.affectedRows <= 0)
        {
            return res.status(404).json({msg : "No se ha podido econtrar el recurso que se desea eliminar"});            
        }

        res.sendStatus(204);
        
    } 
    catch (error) {
        res.status(500).json({
            msg :  "ocurrio un error, intentelo mas tarde",
            mensaje_error: error 
        })
    }
}


export const updateEmployee = async(req, res)=>
{
    try {
        const id = req.params.id;
        const {name, salary, last_name, age, rol_id} = req.body;
        const [result] =  await pool.query("UPDATE employees SET name = ? , salary = ?, last_name = ?, age = ?, rol_id = ? WHERE id = ?", [name, salary, last_name, age, rol_id, id]);

        if(result.affectedRows <= 0)
        {
            return res.status(404).json({msg : "No se ha podido econtrar el recurso que se desea eliminar"});            
        }
    
        res.status(200).json({ msg: "se ha actualizado el recurso correctamente"});
        
    } catch (error) 
    {
        res.status(500).json({
            msg :  "ocurrio un error, intentelo mas tarde",
            mensaje_error: error 
        })
    }

}




