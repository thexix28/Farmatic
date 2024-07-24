
CREATE DATABASE IF NOT EXISTS farmacia;
USE farmacia;
CREATE TABLE roles
(
	pk_rol INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    rol VARCHAR(100) NOT NULL
);

CREATE TABLE usuarios
(
	pk_usuario INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    clave VARCHAR(100) NOT NULL,
    fk_rol INT NOT NULL,
    FOREIGN KEY (fk_rol) REFERENCES roles (pk_rol)
);

CREATE TABLE estados
(
	pk_estado INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    estado VARCHAR(30) NOT NULL
);

CREATE TABLE pagos
(
	pk_pago INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    codigo_referencia INT NOT NULL
);

CREATE TABLE categorias 
(
	pk_categoria INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    categoria VARCHAR(100) NOT NULL
);

CREATE TABLE productos
(
	pk_producto INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    cantidad INT NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    fk_categoria INT NOT NULL,
    imagen VARCHAR(200) NOT NULL,
    descripcion TEXT,
    FOREIGN KEY(fk_categoria) REFERENCES categorias (pk_categoria)
);

CREATE TABLE pedidos
(
	pk_pedido INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    fk_cliente INT NOT NULL,
    fk_estado INT NOT NULL DEFAULT 1,
    fk_pago INT NOT NULL,
    fecha DATE NOT NULL,
    direccion TEXT NOT NULL,
    monto DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (fk_cliente) REFERENCES usuarios(pk_usuario),
    FOREIGN KEY (fk_estado) REFERENCES estados(pk_estado),
    FOREIGN KEY (fk_pago) REFERENCES pagos(pk_pago)
);

CREATE TABLE producto_pedido
(
	pk_producto_pedido INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    fk_producto INT NOT NULL,
    fk_pedido INT NOT NULL,
    cantidad_producto INT NOT NULL DEFAULT 1,
    FOREIGN KEY (fk_producto) REFERENCES productos (pk_producto),
    FOREIGN KEY(fk_pedido) REFERENCES pedidos(pk_pedido)
);

INSERT INTO categorias (categoria) VALUES('Higiene Personal'), ('Medicamentos'), ('Comida'), ('Bebidas');
INSERT INTO roles (rol) VALUES ('Administrador'), ('Cliente');
INSERT INTO estados (estado) VALUES ('Pendiente'), ('Entregado');

/*INSERT INTO productos (nombre, cantidad, precio, fk_categoria, imagen, descripcion) VALUES ("Atamel", 10, 5.99, 2, 'ProductoCarrusel3.png', 'atamel 12 tabletas 10mg');
INSERT INTO productos (nombre, cantidad, precio, fk_categoria, imagen, descripcion) VALUES ("Chocolate", 50, 1.99, 3, 'productoCarrusel1.jpg', 'Chocolate savoy grande 10g');*/
/*INSERT INTO productos (nombre, cantidad, precio, fk_categoria, imagen) VALUES ("Coca-cola", 25, 2.99, 4);
INSERT INTO productos (nombre, cantidad, precio, fk_categoria, imagen) VALUES ("Pasta Colgate", 15, 3.25, 1);*/





