const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

const peticion = async (ruta, token, opciones = {}) => {
    const esArchivo = opciones.body instanceof FormData;
    const respuesta = await fetch(`${BASE}${ruta}`, {
        ...opciones,
        headers: {
            ...(esArchivo ? {} : { 'Content-Type': 'application/json' }),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...(opciones.headers || {})
        }
    });
    if (!respuesta.ok) {
        let mensaje = `Error ${respuesta.status}`;
        try { mensaje = (await respuesta.json()).mensaje || mensaje; } catch { /* respuesta sin JSON */ }
        throw new Error(mensaje);
    }
    if (respuesta.status === 204) return null;
    if (opciones.blob) return respuesta.blob();
    return respuesta.json();
};

const api = {
    get: (ruta, token) => peticion(ruta, token),
    post: (ruta, datos, token) => peticion(ruta, token, { method: 'POST', body: JSON.stringify(datos) }),
    put: (ruta, datos, token) => peticion(ruta, token, { method: 'PUT', body: JSON.stringify(datos) }),
    eliminar: (ruta, token) => peticion(ruta, token, { method: 'DELETE' }),
    archivo: (ruta, formData, token) => peticion(ruta, token, { method: 'POST', body: formData }),
    descargar: (ruta, token) => peticion(ruta, token, { blob: true })
};

const abrirArchivo = (blob, nombre = 'archivo.pdf', descargar = false, ventana = null) => {
    const url = URL.createObjectURL(blob);
    if (descargar) {
        const a = document.createElement('a');
        a.href = url;
        a.download = nombre;
        a.click();
    } else if (ventana && !ventana.closed) {
        ventana.location.href = url;
    } else {
        window.open(url, '_blank', 'noopener');
    }
    // Se libera al cabo de un tiempo para permitir lectura/descarga del PDF.
    setTimeout(() => URL.revokeObjectURL(url), 60000);
};

export { abrirArchivo };
export default api;
