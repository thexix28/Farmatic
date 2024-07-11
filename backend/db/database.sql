
CREATE DATABASE IF NOT EXISTS farmacia;
USE farmacia;
CREATE TABLE roles
(
	pk_rol INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    rol VARCHAR(100)
);

CREATE TABLE usuarios
(
	pk_usuario INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    correo VARCHAR(100) UNIQUE,
    clave VARCHAR(100),
    fk_rol INT NOT NULL,
    FOREIGN KEY (fk_rol) REFERENCES roles (pk_rol)
);

CREATE TABLE estados
(
	pk_estado INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    estado VARCHAR(30)
);

CREATE TABLE pagos
(
	pk_pago INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    codigo_referencia INT NOT NULL
);

CREATE TABLE categorias 
(
	pk_categoria INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    categoria VARCHAR(100)
);

CREATE TABLE productos
(
	pk_producto INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    cantidad INT NOT NULL,
    precio DECIMAL(10,2),
    fk_categoria INT NOT NULL,
    FOREIGN KEY(fk_categoria) REFERENCES categorias (pk_categoria)
);

CREATE TABLE pedidos
(
	pk_pedido INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    fk_cliente INT NOT NULL,
    fk_estado INT NOT NULL,
    fk_pago INT NOT NULL,
    direccion TEXT,
    monto DECIMAL(10, 2),
    FOREIGN KEY (fk_cliente) REFERENCES usuarios(pk_usuario),
    FOREIGN KEY (fk_estado) REFERENCES estados(pk_estado),
    FOREIGN KEY (fk_pago) REFERENCES pagos(pk_pago)
);

CREATE TABLE producto_pedido
(
	pk_producto_pedido INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    fk_producto INT NOT NULL,
    fk_pedido INT NOT NULL,
    FOREIGN KEY (fk_producto) REFERENCES productos (pk_producto),
    FOREIGN KEY(fk_pedido) REFERENCES pedidos(pk_pedido)
);

INSERT INTO categorias (categoria) VALUES('Higiene Personal'), ('Medicamentos'), ('Comida'), ('Bebidas');
INSERT INTO roles (rol) VALUES ('Administrador'), ('Cliente');
INSERT INTO estados (estado) VALUES ('En proceso'), ('Entregado'), ('Cancelado');

INSERT INTO productos (nombre, cantidad, precio, fk_categoria) VALUES ("Atamel", 10, 5.99, 2);
INSERT INTO productos (nombre, cantidad, precio, fk_categoria) VALUES ("Chocolate", 50, 1.99, 3);
INSERT INTO productos (nombre, cantidad, precio, fk_categoria) VALUES ("Coca-cola", 25, 2.99, 4);
INSERT INTO productos (nombre, cantidad, precio, fk_categoria) VALUES ("Pasta Colgate", 15, 3.25, 1);


