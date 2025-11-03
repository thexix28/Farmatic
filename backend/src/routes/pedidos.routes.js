import {Router} from 'express'
import {obtenerPedidos, crearPedido, cambiarEstado } from '../controllers/pedidos.controller.js';
import { admin, usuarioAutenticado } from '../middlewares/middlewares.js';

const router = Router();
router.get("/api/pedidos/:busqueda?",obtenerPedidos);
router.patch("/api/pedidos/:pk_pedido",  cambiarEstado)
router.post("/api/pedidos/", crearPedido);


export default router 
