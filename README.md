## 1. Descripción del proyecto

Este repositorio contiene el frontend del sistema web **Empresa BIC**, desarrollado para facilitar la administración de empleados, pedidos y etiquetas de producción.

El frontend es la parte visual del sistema, donde los usuarios pueden iniciar sesión, consultar información y realizar diferentes operaciones dependiendo de su rol.

La aplicación se comunica con el backend mediante una API y utiliza la información almacenada en MongoDB Atlas.

**Enlace del proyecto:**  
https://anasofi.jorgeup.fun

## 2. Tecnologías utilizadas

- **React:** desarrollo de las pantallas y componentes de la aplicación.
- **Vite:** herramienta para ejecutar y compilar el frontend.
- **JavaScript:** programación de las funcionalidades y eventos.
- **Tailwind CSS:** estilos y diseño de la interfaz.
- **HTML y CSS:** estructura y presentación de los elementos.
- **Fetch API:** comunicación con las rutas del backend.
- **Docker:** ejecución del frontend mediante contenedores.
- **Nginx:** servidor web utilizado para mostrar la aplicación.
- **AWS EC2:** alojamiento del proyecto en internet.

## 3. Estructura del proyecto

El frontend está organizado principalmente en las siguientes carpetas y archivos:

```text
bic-frontend/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── README.md
```

**Descripción:**

- `public/`: archivos públicos utilizados por la aplicación.
- `src/`: contiene el código principal del frontend.
- `components/`: componentes reutilizables de la interfaz.
- `pages/`: pantallas que utilizan los administradores y operadores.
- `App.jsx`: organiza las rutas y pantallas principales del sistema.
- `main.jsx`: archivo que inicia la aplicación React.
- `index.html`: archivo HTML principal.
- `package.json`: dependencias y comandos del proyecto.
- `vite.config.js`: configuración de Vite.

## 4. Pantallas principales

El sistema cuenta con seis pantallas principales.

### 4.1. Inicio de sesión (Login)

Permite que los empleados ingresen al sistema utilizando su número de empleado y contraseña.

El frontend envía los datos al backend para validar las credenciales.

Después del inicio de sesión, se muestran las opciones correspondientes al rol del usuario.

### 4.2. Generar etiqueta

Esta pantalla está dirigida a los operadores.

Permite seleccionar un cliente y un pedido para preparar una etiqueta de producción.

El sistema muestra automáticamente la información del producto, el número de caja y la cantidad de piezas correspondientes.

También permite consultar una vista previa en PDF antes de guardar la etiqueta.

Al generar una etiqueta, se abre el PDF para que el operador pueda revisarlo e imprimirlo desde el navegador.

### 4.3. Reimpresiones

Permite que los operadores consulten las etiquetas que han generado anteriormente.

Desde esta pantalla pueden abrir los documentos PDF y realizar reimpresiones cuando sea necesario.

También se muestran las acciones disponibles sobre las etiquetas, de acuerdo con los permisos del usuario.

### 4.4. Pedidos

Esta pantalla está dirigida a los administradores.

Permite consultar los pedidos registrados en el sistema e importar nuevos pedidos mediante archivos Excel o CSV.

Se muestra información como:

- Número de pedido.
- Cliente.
- Producto.
- Cantidad solicitada.
- Fecha.
- Estado del pedido.
- Cajas necesarias.
- Porcentaje de avance.

También incluye herramientas para buscar y filtrar pedidos.

### 4.5. Empleados

Permite que los administradores registren, consulten, editen y eliminen empleados.

Cada empleado cuenta con un número de identificación, nombre, apellido, turno y rol.

El administrador puede asignar el rol de Operador o Administrador según corresponda.

Las contraseñas no se muestran en el listado de empleados.

### 4.6. Etiquetas

Esta pantalla permite que los administradores consulten las etiquetas generadas en el sistema.

Incluye información sobre el pedido, cliente, producto, caja y fecha de generación.

También permite:

- Buscar y filtrar etiquetas.
- Abrir etiquetas en PDF.
- Editar información de las etiquetas.
- Exportar los registros a Excel.

## 5. Roles de usuario

La aplicación cuenta con dos roles principales.

**Administrador**

Tiene acceso a los módulos de:

- Pedidos.
- Empleados.
- Etiquetas.

Puede administrar la información y consultar los registros del sistema.

**Operador**

Tiene acceso a los módulos de:

- Generar etiqueta.
- Reimpresiones.

Puede trabajar con las etiquetas correspondientes a su usuario.

El frontend muestra un menú diferente dependiendo del rol con el que se inicia sesión.

El backend también verifica los permisos para proteger las operaciones.

## 6. Instalación y ejecución local

Para ejecutar el frontend se necesita tener instalado Node.js.

**Paso 1.** Descargar o clonar este repositorio.

**Paso 2.** Abrir la carpeta `bic-frontend` en Visual Studio Code.

**Paso 3.** Instalar las dependencias:

```bash
npm install
```

**Paso 4.** Iniciar el frontend:

```bash
npm run dev
```

**Paso 5.** Abrir en el navegador:

http://localhost:5173

Para que todas las funciones trabajen correctamente, también debe estar encendido el backend.

Por defecto, se utiliza:

http://localhost:5000

Si el backend utiliza otra dirección, se puede crear un archivo `.env` tomando como referencia `.env.example`.

Ejemplo:

```env
VITE_API_URL=http://localhost:5000
```

La dirección debe corresponder al servidor donde se ejecuta el backend.

## 7. Conexión con el backend

El frontend se comunica con el backend mediante solicitudes HTTP.

Las solicitudes permiten iniciar sesión, consultar empleados y pedidos, generar etiquetas y descargar archivos.

Las rutas de la API utilizan el prefijo `/api`.

Por ejemplo:

```text
POST /api/auth/login
GET /api/pedidos
GET /api/empleados
GET /api/etiquetas
POST /api/etiquetas
```

Después de iniciar sesión, el frontend utiliza el token JWT proporcionado por el backend para realizar las solicitudes protegidas.

La aplicación trabaja con datos reales almacenados en MongoDB Atlas a través del backend. No utiliza datos simulados para las listas de empleados, pedidos o etiquetas.

## 8. Despliegue del proyecto

El frontend se encuentra desplegado en una máquina virtual de **AWS EC2**, utilizando Docker y Nginx.

El proyecto se compila con Vite y los archivos generados se utilizan para mostrar la aplicación desde el navegador.

Nginx permite acceder al frontend y dirigir las solicitudes `/api` hacia el backend.

**Dirección del sistema:**

https://anasofi.jorgeup.fun

El proyecto cuenta con HTTPS para el acceso desde el navegador.

Los usuarios pueden ingresar desde una computadora sin necesidad de instalar el frontend.

## 9. Prototipo de referencia

Para el diseño del proyecto se utilizó el prototipo de Empresa BIC proporcionado en Figma.

Este prototipo sirvió como referencia para organizar las pantallas y las funciones principales.

**Prototipo en Figma:**

https://www.figma.com/proto/aQGfqZPukda5DioTNiyejh/BIC

La aplicación desarrollada implementa las funciones principales de administración de pedidos, empleados y etiquetas, con una interfaz propia basada en los requerimientos del proyecto.

## 10. Conclusión

El frontend de Empresa BIC proporciona una interfaz sencilla para que administradores y operadores realicen sus actividades dentro del sistema.

La separación de funciones por roles permite mostrar a cada usuario las herramientas que necesita.

La conexión con el backend y MongoDB Atlas permite consultar y actualizar la información de producción, mientras que la generación de PDF y la exportación a Excel facilitan el manejo de etiquetas y reportes.

El frontend está desplegado en AWS EC2