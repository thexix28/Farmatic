import {Router} from 'express'
import {obtenerProductos, obtenerProducto, buscarProducto, crearProducto, obtenerCategorias  } from '../controllers/productos.controller.js';
import { admin, usuarioAutenticado } from '../middlewares/middlewares.js';
import multer from 'multer';
const router = Router();
const upload = multer({dest: "uploads/"});  
router.get("/api/productos", obtenerProductos);
router.get("/api/productos/categorias", obtenerCategorias);
router.post("/api/productos/crear_producto", usuarioAutenticado, admin, upload.single('imagen'), crearProducto)
router.get("/api/productos/:pk_producto", obtenerProducto);   
router.post("/api/productos/buscar", buscarProducto);


export default router 
