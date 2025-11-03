import {pool} from "../db.js";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import fs from 'node:fs';



export const obtenerProductos = async(req, res)=>
{
    try {
        const [rows] = await pool.query("SELECT * FROM productos");
        res.status(200).json(rows);
        
    } catch (error) {
        res.status(500).json({msg:'Ocurrio un error inesperado', mensaje_error: error})
    }
}

export const obtenerProducto = async(req, res)=>
{
    try {
        const pk_producto = req.params.pk_producto;
        const [rows] =  await pool.query("SELECT * FROM productos WHERE pk_producto = ? LIMIT 1", [pk_producto]);

        if(rows.length <= 0)
        {
            return res.status(404).json({ msg : "no se ha encontrado el producto"});    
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

export const buscarProducto = async(req, res)=>
    {
    try {
        const filtros = [];
        const nombre = req.body.nombre;
        const fk_categoria = req.body.fk_categoria;
        let consulta = "SELECT * FROM productos";
        if(nombre)
        {
            consulta = consulta.includes("WHERE") ? consulta += ` AND nombre LIKE ?` : consulta += " WHERE nombre LIKE ?";
            filtros.push(`%${nombre}%`);
        }

        if(fk_categoria) {
            consulta = consulta.includes("WHERE") ? consulta += ` AND fk_categoria IN (?)` : consulta += " WHERE fk_categoria IN (?)";
            filtros.push(fk_categoria);
        }
        const [rows] =  await pool.query(consulta, filtros);

        if(rows.length <= 0)
        {
            return res.status(404).json({ msg : "no se han encontrado resultados para esta búsqueda"});    
        } 

        res.status(200).json({
            data : rows  
        });
        
    } catch (error) {
        res.status(500).json({
            msg : "ocurrio un error intentelo mas tarde",
            mensaje_error : error
        });
    }
}

export const crearProducto = async (req, res) =>
{
    try 
    {
        const {nombre, descripcion, fk_categoria, cantidad, precio} = req.body;
        const imagen = guardarImagen(req.file);
        await pool.query("INSERT INTO productos (nombre, descripcion, fk_categoria, imagen, cantidad, precio) VALUES(?, ?, ?, ?, ?, ?)", [nombre, descripcion, fk_categoria, imagen, cantidad, precio]);
        res.status(201).json({msg: "Producto creado con exito"});
    } 
    catch (error) {
        res.status(500).json({
            msg : "ocurrio un error intentelo mas tarde",
            mensaje_error : error
        });
    }
}

export const obtenerCategorias = async (req, res)=>
{
    try {
        const [rows] = await pool.query("SELECT * FROM categorias");
        return res.status(200).json({
            data: rows
        });
    } 
    catch (error) {
        res.status(500).json({
            msg : "ocurrio un error intentelo mas tarde",
            mensaje_error : error
        });
    }
}

const guardarImagen = (archivo)=>
{
    let extension = path.extname(archivo.originalname);
    let nombre = `${uuidv4()}${extension}`;
    let ruta = `uploads/${nombre}`;
    fs.renameSync(archivo.path, ruta);
    return nombre;
}