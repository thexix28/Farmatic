import {Router} from 'express'
import {obtenerProductos, obtenerProducto, buscarProducto  } from '../controllers/productos.controller.js';

const router = Router();

router.get("/api/productos", obtenerProductos)
router.get("/api/productos/:pk_producto", obtenerProducto);   
router.post("/api/productos/buscar", buscarProducto);


export default router 
