import {Router} from 'express'
import {obtenerPedidos, crearPedido, cambiarEstado } from '../controllers/pedidos.controller.js';
import { admin, usuarioAutenticado } from '../middlewares/middlewares.js';

const router = Router();
router.get("/api/pedidos/:busqueda?", usuarioAutenticado, admin, obtenerPedidos);
router.patch("/api/pedidos/:pk_pedido", usuarioAutenticado, admin, cambiarEstado)
router.post("/api/pedidos/", usuarioAutenticado, crearPedido);


export default router 
