console.log("hello world");
import express from 'express';
import  employeesRoutes  from "./routes/usuarios.routes.js";
import './config.js'
import { PORT } from './config.js';

const app = express();
app.use(express.json());
app.listen(PORT);

app.use(employeesRoutes);

