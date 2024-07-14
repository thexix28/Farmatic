import {Router} from 'express'
import {obtenerPedidos, crearPedido } from '../controllers/pedidos.controller.js';

const router = Router();
router.get("/api/pedidos", obtenerPedidos)
router.post("/api/pedidos/", crearPedido);


export default router 
