# Servidor de Alumnos 🎓

Este proyecto consiste en un *Servidor Estático y API* construido con *Node.js* y *Express*. Su función principal es servir una aplicación web frontend que visualiza una lista de alumnos y permite filtrar los datos mediante endpoints personalizados.

## 🚀 Características

- *Servidor Estático:* Sirve archivos HTML, CSS y JS desde la carpeta public.
- *API REST:* Provee endpoints JSON filtrados y formateados.
- *Frontend Interactivo:* Interfaz gráfica "estética" para visualizar y filtrar tablas de datos.
- *Configuración Robusta:* Uso de variables de entorno (.env) y rutas absolutas.

## 🛠 Tecnologías Utilizadas

- *Node.js* (Entorno de ejecución)
- *Express* (Framework web)
- *Dotenv* (Manejo de variables de entorno)
- *HTML5 / CSS3 / JavaScript Vanilla* (Frontend)

## 📋 Endpoints de la API

El servidor cuenta con las siguientes rutas para consumo de datos:

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| GET | / | Carga la interfaz visual (Dashboard). |
| GET | /api/idm | Devuelve JSON con todos los alumnos de la carrera *IDM*. |
| GET | /api/isc-yucatan | Devuelve JSON con alumnos de *ISC* del estado de *Yucatán*. |

## 🔧 Instalación y Uso

1.  *Clonar el repositorio:*
    bash
    git clone [https://github.com/coffee09/elvis-merari-fernanda.git](https://github.com/coffee09/elvis-merari-fernanda.git)
    cd elvis-merari-fernanda
    

2.  *Instalar dependencias:*
    bash
    npm install
    

3.  *Configurar entorno:*
    Crea un archivo .env en la raíz del proyecto y define el puerto:
    env
    PORT=3000
    

4.  *Iniciar el servidor:*
    bash
    npm start
    
    > O alternativamente: node app.js

5.  *Ver el proyecto:*
    Abre tu navegador en: http://localhost:3000

## 👥 Integrantes del Equipo

Este proyecto fue desarrollado por:

* *Elvis Antonio Domínguez Cano*
* *Merari Zasil Centeno Guzmán*
* *María Fernanda López Ruiz*

---
© 2025 - Proyecto Escolar de Node.js + Express