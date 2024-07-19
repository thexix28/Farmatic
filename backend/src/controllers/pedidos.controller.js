import {pool} from "../db.js";
import { autenticado } from "../validaciones/usuarios/insertar.js";


export const obtenerPedidos = async(req, res)=>
{
    try {
        let busqueda = req.params.busqueda;
        if(!busqueda){
            busqueda = '';
        } 
        //console.log(busqueda); 
        const [rows] = await pool.query(
            "SELECT pedido.pk_pedido, CONCAT(usuario.nombre, ' ', usuario.apellido) AS cliente, pago.codigo_referencia AS codigo_referencia,pedido.direccion,pedido.fecha,pedido.monto,pedido.fk_estado AS fk_estado,estado.estado AS estado_pedido FROM pedidos AS pedido JOIN usuarios AS usuario ON usuario.pk_usuario = pedido.fk_cliente JOIN pagos AS pago ON pago.pk_pago = pedido.fk_pago JOIN estados AS estado ON estado.pk_estado = pedido.fk_estado WHERE CONCAT(usuario.nombre, ' ', usuario.apellido) LIKE ? OR pago.codigo_referencia LIKE ? OR pedido.direccion LIKE ? OR pedido.monto LIKE ? OR estado.estado LIKE ? OR pedido.fecha LIKE ?", [`%${busqueda}%`, `%${busqueda}%`, `%${busqueda}%`, `%${busqueda}%`, `%${busqueda}%`, `%${busqueda}%`]
        );
        if(!(rows.length > 0))
        {
            res.status(404).json({msg: "no se han encontrado resultados para esta busqueda"});
            return;
        }
        res.status(200).json(rows);
        return
        
    } catch (error) {
        res.status(500).json({msg:'Ocurrio un error inesperado', mensaje_error: error})
    }
}

export const crearPedido = async(req, res)=>
{
    try {

        const pk_usuario = autenticado(req, res);
        if(!pk_usuario) return;
        const {productos, codigo_referencia, direccion} = req.body
        const monto = await calcularMonto(productos);
        const pago = await crearPago(codigo_referencia, res);
        if(!pago) return;
        //console.log(pago);
        let  fecha = new Date();
        const ano = fecha.getFullYear();
        const dia = fecha.getDate();
        const mes = fecha.getMonth() + 1;

        fecha = `${ano}-${mes}-${dia}`;
        await pool.query("INSERT INTO pedidos (fk_cliente, fk_pago, direccion, monto, fecha) VALUES(?, ?, ?, ?, ?)", [pk_usuario, pago, direccion, monto, fecha]);

        
        const [[{ pk_pedido }]] = await pool.query("SELECT LAST_INSERT_ID() AS pk_pedido");
        await registrarProductos(productos, pk_pedido);

        //console.log("he llegado hasta aqwui");
        res.json({mensaje: "se creo el pedido con exito"});

    } 
    
    catch (error) {
        //console.log("estoy en ele rro");
        //console.log(error);
        res.status(500).json({msg:'Ocurrio un error inesperado', mensaje_error: error});    
    }
}


const calcularMonto = async(productos)=>
{
    let monto = 0;

    // Utiliza una función asíncrona y Promise.all() para esperar a que todas las consultas se completen
    const calcularMonto = async () => {
      const promises = productos.map(async (producto) => {
        const { cantidad, pk_producto } = producto;
        const [rows] = await pool.query("SELECT precio FROM productos WHERE pk_producto = ? LIMIT 1", [pk_producto]);
        return rows[0].precio * cantidad;
      });
    
      const montosParciales = await Promise.all(promises);
      return montosParciales.reduce((total, monto) => total + monto, 0);
    };
    
    const totalMonto = await calcularMonto();
    console.log(`monto: ${totalMonto}`);
    
    return totalMonto;
    
}

const crearPago = async(codigo, res)=>
{
    try {
        //console.log("en crear pago");
        //CHEQUEAR QUE EL CODIGO DE REFERENCIA NO ESTE REGISTRADO
        const [rows] = await pool.query("SELECT * FROM pagos WHERE codigo_referencia = ?", [codigo]);
        if(rows.length > 0)
        {
           
            console.log("se encontro un pago ya registrado con ese codigo");
            res.status(400).json({errores: [{
                codigo_referencia:"ese codigo de referencia ya ha sido registrado"
            }]});

            return false;
        }
        await pool.query("INSERT INTO pagos (codigo_referencia) VALUES (?)", [codigo]);
        const [[{ pk_pago }]] = await pool.query("SELECT LAST_INSERT_ID() AS pk_pago");
        return pk_pago;
    } catch (error) {
        return res.status(500).json({msg:'Ocurrio un error inesperado', mensaje_error: error});
    }
}

export const cambiarEstado = async (req, res)=>
{
    try {

        const {pk_pedido} = req.params;
        const [rows] = await pool.query("SELECT * FROM pedidos WHERE pk_pedido = ? LIMIT 1", [pk_pedido]);
        if(!(rows.length > 0))
        {
            res.status(404).json({msg: "no se ha encontrado el pedido al que se le desea cambiar su estado"});
            return;
        }
        const pedido = rows[0];
        let {fk_estado} = pedido;
        fk_estado = fk_estado === 1 ? 2 : 1;
    
        await pool.query("UPDATE pedidos SET fk_estado = ? WHERE pk_pedido = ?", [fk_estado, pk_pedido]);
        return res.status(204).send();
    } catch (error) {
        return res.status(500).json({msg:'Ocurrio un error inesperado', mensaje_error: error});
    }
    
}

//REGISTRA TODOS LOS PRODUCTOS QUE FORMAN PARTE DEL PEDIDO EN LA TABLA PIVOTE PRODUCTO_PEDIDO
const registrarProductos = async(productos, pk_pedido)=>
{
    productos.forEach(async(producto)=>{
        await pool.query("INSERT INTO producto_pedido (fk_producto, fk_pedido) VALUES(?, ?)", [producto.pk_producto, pk_pedido])
    })
}