console.log("hello world");
import express from 'express';
import  usuariosRoutes  from "./routes/usuarios.routes.js";
import  productosRoutes  from "./routes/productos.routes.js";
import './config.js'
import { PORT } from './config.js';

const app = express();
app.use(express.json());
app.listen(PORT);

app.use(usuariosRoutes);
app.use(productosRoutes);


