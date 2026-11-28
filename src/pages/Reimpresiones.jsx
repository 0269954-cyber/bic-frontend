
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api, { abrirArchivo } from '../services/api.js';
import Tabla from '../components/Tabla.jsx';

const columnas = [
    { clave: 'pedido', titulo: 'Pedido' },
    { clave: 'cliente', titulo: 'Cliente' },
    { clave: 'producto', titulo: 'Producto' },
    { clave: 'caja', titulo: 'Caja' },
    { clave: 'piezas', titulo: 'Piezas' },
    {
        clave: 'fecha',
        titulo: 'Fecha',
        render: v => new Date(v).toLocaleString('es-MX')
    }
];

export default function Reimpresiones() {
    const { token } = useAuth();

    const [etiquetas, setEtiquetas] = useState([]);
    const [pedidos, setPedidos] = useState([]);
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [fechaReporte, setFechaReporte] = useState('');

    const [etiquetaEditar, setEtiquetaEditar] = useState(null);
    const [pedidoDestino, setPedidoDestino] = useState('');
    const [guardando, setGuardando] = useState(false);

    const cargar = async () => {
        const datos = await api.get('/api/etiquetas', token);
        setEtiquetas(datos);
    };

    const cargarPedidos = async () => {
        const datos = await api.get('/api/etiquetas/opciones', token);
        setPedidos(datos);
    };

    useEffect(() => {
        cargar().catch(e => setError(e.message));
        cargarPedidos().catch(e => setError(e.message));
    }, [token]);

    const pdf = async (e, reimprimir = false) => {
        const ventana = window.open('', '_blank');

        try {
            if (reimprimir) {
                await api.post(`/api/etiquetas/${e._id}/reimprimir`, {}, token);
            }

            abrirArchivo(
                await api.descargar(`/api/etiquetas/${e._id}/pdf`, token),
                'etiqueta.pdf',
                false,
                ventana
            );

            if (reimprimir) {
                setMensaje('Reimpresión registrada. Utiliza el visor del PDF para imprimir.');
            }
        } catch (err) {
            if (ventana) ventana.close();
            setError(err.message);
        }
    };

    const eliminar = async e => {
        if (!confirm(`¿Eliminar la etiqueta del pedido ${e.pedido}, caja ${e.caja}?`)) {
            return;
        }

        try {
            setError('');
            await api.eliminar(`/api/etiquetas/${e._id}`, token);
            setMensaje('Etiqueta eliminada.');
            await cargar();
            await cargarPedidos();
        } catch (err) {
            setError(err.message);
        }
    };

    const reporte = async () => {
        try {
            setError('');

            const url = fechaReporte
                ? `/api/reportes/turno/excel?fecha=${fechaReporte}`
                : '/api/reportes/turno/excel';

            abrirArchivo(
                await api.descargar(url, token),
                'reporte_turno_BIC.xlsx',
                true
            );
        } catch (err) {
            setError(err.message);
        }
    };

    const abrirEdicion = e => {
        setError('');
        setMensaje('');
        setEtiquetaEditar(e);
        setPedidoDestino('');
    };

    const guardarEdicion = async () => {
        if (!pedidoDestino) {
            setError('Selecciona un pedido destino.');
            return;
        }

        if (!confirm('¿Confirmas el cambio de pedido? Deberás imprimir nuevamente la etiqueta.')) {
            return;
        }

        try {
            setGuardando(true);
            setError('');

            await api.put(
                `/api/etiquetas/${etiquetaEditar._id}`,
                { pedido: pedidoDestino },
                token
            );

            setEtiquetaEditar(null);
            setPedidoDestino('');
            setMensaje('Etiqueta editada correctamente. Imprime nuevamente el PDF.');

            await cargar();
            await cargarPedidos();
        } catch (err) {
            setError(err.message);
        } finally {
            setGuardando(false);
        }
    };

    return (
        <section>
            <div className="titulo-con-accion">
                <div>
                    <h1>Reimpresiones</h1>
                    <p className="muted">
                        Etiquetas generadas por tu empleado en su turno asignado.
                    </p>
                </div>

                <div>
                    <label htmlFor="fechaReporte">Fecha del reporte: </label>
                    <input
                        id="fechaReporte"
                        type="date"
                        value={fechaReporte}
                        onChange={e => setFechaReporte(e.target.value)}
                    />
                    <button onClick={reporte}>
                        Descargar reporte del turno
                    </button>
                </div>
            </div>

            {error && <div className="error">{error}</div>}
            {mensaje && <div className="exito">{mensaje}</div>}

            {etiquetaEditar && (
                <div className="panel">
                    <h2>Editar etiqueta</h2>

                    <p>
                        Etiqueta del pedido <strong>{etiquetaEditar.pedido}</strong>,
                        caja <strong>{etiquetaEditar.caja}</strong>.
                    </p>

                    <label htmlFor="pedidoDestino">Nuevo pedido:</label>

                    <select
                        id="pedidoDestino"
                        value={pedidoDestino}
                        onChange={e => setPedidoDestino(e.target.value)}
                    >
                        <option value="">Selecciona un pedido</option>
                        {pedidos
                            .filter(p => p.numeroPedido !== etiquetaEditar.pedido)
                            .map(p => (
                                <option key={p.numeroPedido} value={p.numeroPedido}>
                                    {p.numeroPedido} - {p.cliente} - {p.producto}
                                </option>
                            ))}
                    </select>

                    <div style={{ marginTop: '12px' }}>
                        <button
                            onClick={guardarEdicion}
                            disabled={guardando}
                        >
                            {guardando ? 'Guardando...' : 'Guardar cambios'}
                        </button>

                        <button
                            className="secondary"
                            onClick={() => setEtiquetaEditar(null)}
                            disabled={guardando}
                        >
                            Cancelar
                        </button>
                    </div>
                </div>
            )}

            <div className="panel">
                <Tabla
                    columnas={columnas}
                    datos={etiquetas}
                    acciones={e => (
                        <>
                            <button
                                className="secondary"
                                onClick={() => pdf(e)}
                            >
                                Ver PDF
                            </button>

                            <button
                                className="secondary"
                                onClick={() => pdf(e, true)}
                            >
                                Reimprimir
                            </button>

                            <button
                                className="secondary"
                                onClick={() => abrirEdicion(e)}
                            >
                                Editar
                            </button>

                            <button
                                className="danger"
                                onClick={() => eliminar(e)}
                            >
                                Eliminar
                            </button>
                        </>
                    )}
                />
            </div>

            <p className="muted">
                <small>
                    Al cambiar una etiqueta de pedido, el sistema asignará
                    automáticamente el cliente, producto, número de caja y piezas.
                    Después será necesario imprimir nuevamente la etiqueta.
                </small>
            </p>
        </section>
    );
}
