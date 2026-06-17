# Certamen_3

# Paso 1: 
Se crea el repositorio en Github, agregando el archivo README y .gitignore para Node. 
Luego se abre en Visual Studio Code

# Paso 2: 
Se crean las carpetas src, middlewares y routes

# Paso 3:
Creamos el app.js

# Paso 4: Intalación y configuración de herramientas
Se crea el proyecto en node con el comando npm init -y
Instalamos dependencias de nodeModules con npm i
Instalación de express con npm i express
Instalamos NodeMon con npm i -D nodemon
Luego se aplica la configuración de nodemon al archivo package.json en el apartado "scrip"

# Paso 5: Creación de CRUD
Se crea una ruta GET ALL para mostrar todos los juegos del Array videojuegos
Se crea una ruta GET para encontrar los juegos por ID, si este no existe, envía un codigo de error

Se crea el POST para agregar un nuevo juego. El nuevo juego para agregar en Postman será:
titulo: "Hitman"
genero: "Acción"
anio: 2001
clasificacion: "A"

Se crea el PUT para actualizar la información de un juego ya existente. 
La actualización se aplicará al juego:     
{ 
    id: 1, 
    titulo: "Pro Evolution Soccer", 
    genero: "Deporte", 
    anio: 2006,     // Este es el nuevo año (de 2000 a 2006)
    clasificacion: "S"
},

Se crea el DELETE para eliminar juegos del Array. 
En este caso se debe eliminar el juego con ID:3, siendo la ruta para Postman: 
localhost:3500/catalogo/3

# Paso 6: 
Se crea la ruta llamada "catalogo"
Se define el PORT: 3500
Se define un mensaje al ingresar al puerto: "Bienvenido al Certamen 3"

# Paso 7: 
Se crea el archivo logger.js en la carpeta middlewares con la configuración correspondiente

# Paso 8:
Se ejecuta el comando npm run dev para comprobar el funcionamiento
Proyecto exitoso! 