//console.log("hello world");
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import  usuariosRoutes  from "./routes/usuarios.routes.js";
import  productosRoutes  from "./routes/productos.routes.js";
import pedidosRoutes from "./routes/pedidos.routes.js";
import './config.js'
import { PORT } from './config.js';

const app = express();

app.use(express.json());
app.listen(PORT);
app.use(cookieParser());
app.use(cors({
    credentials:true,
    origin : ['http://192.168.6.103:8081']
}))
app.use(usuariosRoutes);
app.use(productosRoutes);
app.use(pedidosRoutes);


