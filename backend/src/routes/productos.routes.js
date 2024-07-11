import {Router} from 'express'
import {obtenerProductos, obtenerProducto, obtenerPorNombre  } from '../controllers/productos.controller.js';

const router = Router();

router.get("/api/productos", obtenerProductos)
router.get("/api/productos/:pk_producto", obtenerProducto);   
router.post("/api/productos/nombre/", obtenerPorNombre);


export default router 
