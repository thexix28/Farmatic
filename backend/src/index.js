//console.log("hello world");
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import  usuariosRoutes  from "./routes/usuarios.routes.js";
import  productosRoutes  from "./routes/productos.routes.js";
import pedidosRoutes from "./routes/pedidos.routes.js";
import './config.js'
import { PORT } from './config.js';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.json());
app.listen(PORT);
app.use(cookieParser());
app.use(cors({
    credentials:true,
    origin : ['http://localhost:8081']
}))
app.use(usuariosRoutes);
app.use(productosRoutes);
app.use(pedidosRoutes);

app.use('/uploads', express.static(path.resolve('uploads')));

