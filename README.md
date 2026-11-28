# Frontend — ProyectoW / BIC

React + Vite. Seis pantallas: Login, Generar etiqueta, Reimpresiones, Pedidos, Empleados y Etiquetas. Menús distintos según rol.

En la terminal de esta carpeta:

```powershell
npm install
npm run dev
```

Abre `http://localhost:5173`. El backend debe estar encendido en `http://localhost:5000`.

Si el backend está en otra URL, copia `.env.example` a `.env` y cambia `VITE_API_URL`.

El frontend necesita conexión real a backend/Atlas. No tiene datos simulados de empleados o pedidos. Los PDF se abren en una pestaña del navegador para confirmar la impresión.

**Pendiente:** revisar estilo exacto de Figma, edición avanzada de etiquetas y pruebas de despliegue.
