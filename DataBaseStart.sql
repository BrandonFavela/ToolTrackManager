-- =========================================
-- BASE DE DATOS TOOLTRACK MANAGER
-- =========================================

DROP DATABASE IF EXISTS tooltrack_manager;
CREATE DATABASE tooltrack_manager;
USE tooltrack_manager;

-- =========================================
-- TABLA USUARIOS
-- =========================================
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero_empleado VARCHAR(20) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol ENUM('admin','tecnico') DEFAULT 'tecnico',
    activo BOOLEAN DEFAULT TRUE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================
-- TABLA HERRAMIENTAS
-- =========================================
CREATE TABLE herramientas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    codigo_interno VARCHAR(50) UNIQUE,
    stock_total INT NOT NULL DEFAULT 0,
    stock_disponible INT NOT NULL DEFAULT 0,
    ubicacion VARCHAR(100),
    estado ENUM('activa','baja') DEFAULT 'activa',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================================
-- TABLA PRESTAMOS
-- =========================================
CREATE TABLE prestamos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    herramienta_id INT NOT NULL,
    cantidad INT NOT NULL DEFAULT 1,
    fecha_salida DATETIME NOT NULL,
    fecha_limite DATETIME NOT NULL,
    fecha_devolucion DATETIME NULL,
    estado ENUM('activo','devuelto','retrasado') DEFAULT 'activo',
    observaciones TEXT,

    FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    FOREIGN KEY (herramienta_id)
        REFERENCES herramientas(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- =========================================
-- TABLA DEVOLUCIONES
-- =========================================
CREATE TABLE devoluciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    prestamo_id INT NOT NULL,
    fecha DATETIME NOT NULL,
    recibido_por INT,
    condicion VARCHAR(50),
    notas TEXT,

    FOREIGN KEY (prestamo_id)
        REFERENCES prestamos(id)
        ON DELETE CASCADE,

    FOREIGN KEY (recibido_por)
        REFERENCES usuarios(id)
        ON DELETE SET NULL
);

-- =========================================
-- TABLA MOVIMIENTOS
-- =========================================
CREATE TABLE movimientos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo VARCHAR(50) NOT NULL,
    descripcion TEXT,
    usuario_id INT,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (usuario_id)
        REFERENCES usuarios(id)
        ON DELETE SET NULL
);


-- =========================================
-- CONFIGURACION INICIAL
-- =========================================
INSERT INTO configuracion (clave, valor) VALUES
('dias_prestamo', '3'),
('hora_cierre', '18:00');

-- =========================================
-- USUARIO ADMIN GLOBAL (CON HASH BCRYPT)
-- contraseña real: 1234
-- =========================================

INSERT INTO usuarios (numero_empleado, nombre, password, rol)
VALUES (
    '0001',
    'GlobalAdmin',
    '$2y$10$wH8K1kQ2r4jRk7kR3Y3Y5u7KJmJ5Y8bT2Zx4n9YJp0D4ZQ6K1wG8S',
    'admin'
);