
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api, { abrirArchivo } from '../services/api.js';
import Tabla from '../components/Tabla.jsx';

const columnas = [
    { clave: '_id', titulo: 'ID etiqueta', render: v => String(v).slice(-8) },
    { clave: 'pedido', titulo: 'Pedido' },
    { clave: 'cliente', titulo: 'Cliente' },
    { clave: 'producto', titulo: 'Producto' },
    { clave: 'caja', titulo: 'Caja' },
    { clave: 'fecha', titulo: 'Fecha', render: v => new Date(v).toLocaleString('es-MX') }
];

export default function Etiquetas() {
    const { token } = useAuth();

    const [etiquetas, setEtiquetas] = useState([]);
    const [pedidos, setPedidos] = useState([]);
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');

    const [etiquetaEditar, setEtiquetaEditar] = useState(null);
    const [pedidoDestino, setPedidoDestino] = useState('');
    const [guardando, setGuardando] = useState(false);

    const cargar = async () => {
        const datos = await api.get('/api/etiquetas', token);
        setEtiquetas(datos);
    };

    const cargarPedidos = async () => {
        const datos = await api.get('/api/pedidos', token);
        setPedidos(datos);
    };

    useEffect(() => {
        cargar().catch(e => setError(e.message));
        cargarPedidos().catch(e => setError(e.message));
    }, [token]);

    const pdf = async e => {
        const ventana = window.open('', '_blank');

        try {
            abrirArchivo(
                await api.descargar(`/api/etiquetas/${e._id}/pdf`, token),
                'etiqueta.pdf',
                false,
                ventana
            );
        } catch (err) {
            if (ventana) ventana.close();
            setError(err.message);
        }
    };

    const exportar = async () => {
        try {
            setError('');
            abrirArchivo(
                await api.descargar('/api/etiquetas/exportar/excel', token),
                'etiquetas_BIC.xlsx',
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

        if (!confirm('¿Confirmas el cambio de pedido? Debes imprimir nuevamente la etiqueta.')) {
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
                    <h1>Etiquetas</h1>
                    <p className="muted">
                        Consulta global para administradores.
                    </p>
                </div>

                <button onClick={exportar}>
                    Exportar Excel
                </button>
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

                    <label htmlFor="pedidoDestino">
                        Nuevo pedido:
                    </label>

                    <select
                        id="pedidoDestino"
                        value={pedidoDestino}
                        onChange={e => setPedidoDestino(e.target.value)}
                    >
                        <option value="">Selecciona un pedido</option>

                        {pedidos
                            .filter(p =>
                                p.numeroPedido !== etiquetaEditar.pedido &&
                                p.estatus !== 'terminado'
                            )
                            .map(p => (
                                <option
                                    key={p.numeroPedido}
                                    value={p.numeroPedido}
                                >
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
                                Ver / Imprimir PDF
                            </button>

                            <button
                                className="secondary"
                                onClick={() => abrirEdicion(e)}
                            >
                                Editar
                            </button>
                        </>
                    )}
                />
            </div>

            <p className="muted">
                <small>
                    Al cambiar una etiqueta de pedido, el sistema asigna
                    automáticamente el cliente, producto, caja y piezas
                    correspondientes al nuevo pedido. Después debe imprimirse
                    nuevamente la etiqueta. El administrador no puede eliminarla.
                </small>
            </p>
        </section>
    );
}
