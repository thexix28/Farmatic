import {Router} from 'express'
import { createEmployee, deleteEmployee, getEmployee,crearUsuario, updateEmployee } from '../controllers/usuarios.controller.js';
const router = Router();


router.post("/api/usuarios", crearUsuario);   

router.get("/employees/:id", getEmployee);

router.delete("/employees/:id", deleteEmployee);
router.post("/employees", createEmployee);

router.put("/employees/:id", updateEmployee);


export default router 
