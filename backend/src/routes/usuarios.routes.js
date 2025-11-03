import {Router} from 'express'
import {  deleteEmployee, getEmployee,crearUsuario, autenticarUsuario, updateEmployee, cerrarSesion } from '../controllers/usuarios.controller.js';
const router = Router();


router.post("/api/usuarios", crearUsuario);   
router.post("/api/usuarios/login", autenticarUsuario);   

router.post("/api/usuarios/logout", cerrarSesion);
//router.get("/employees/:id", getEmployee);

//router.delete("/employees/:id", deleteEmployee);
//router.post("/employees", createEmployee);

//router.put("/employees/:id", updateEmployee);


export default router 
