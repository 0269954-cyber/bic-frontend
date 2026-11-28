import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';
import Tabla from '../components/Tabla.jsx';

const columnas = [
    { clave: 'numeroPedido', titulo: 'Pedido' }, { clave: 'cantidad', titulo: 'Cantidad' },
    { clave: 'producto', titulo: 'Producto' }, { clave: 'cliente', titulo: 'Cliente' },
    { clave: 'fecha', titulo: 'Fecha', render: v => new Date(v).toLocaleDateString('es-MX') },
    { clave: 'estatus', titulo: 'Estatus' }, { clave: 'numeroCajas', titulo: 'Cajas necesarias' },
    { clave: 'porcentajeAvance', titulo: 'Avance (%)' }
];

export default function Pedidos() {
    const { token } = useAuth();
    const [pedidos, setPedidos] = useState([]);
    const [archivo, setArchivo] = useState(null);
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);
    const consultar = async () => setPedidos(await api.get('/api/pedidos', token));
    useEffect(() => { consultar().catch(e => setError(e.message)); }, [token]);
    const importar = async e => {
        e.preventDefault(); if (!archivo) return;
        setError(''); setMensaje(''); setCargando(true);
        try {
            const form = new FormData(); form.append('archivo', archivo);
            const respuesta = await api.archivo('/api/pedidos/importar', form, token);
            setMensaje(respuesta.mensaje); setArchivo(null); e.target.reset(); await consultar();
        } catch (err) { setError(err.message); }
        finally { setCargando(false); }
    };
    const eliminar = async pedido => {
        if (!confirm(`¿Eliminar el pedido ${pedido.numeroPedido}?`)) return;
        try { await api.eliminar(`/api/pedidos/${pedido._id}`, token); setMensaje('Pedido eliminado.'); await consultar(); }
        catch (err) { setError(err.message); }
    };
    return <section><h1>Pedidos</h1><p className="muted">Importar, consultar y dar seguimiento a los pedidos.</p>
        {error && <div className="error">{error}</div>}{mensaje && <div className="exito">{mensaje}</div>}
        <form className="panel importar" onSubmit={importar}>
            <label>Archivo Excel o CSV <input type="file" accept=".csv,.xlsx" required onChange={e => setArchivo(e.target.files?.[0] || null)} /></label>
            <button disabled={!archivo || cargando}>{cargando ? 'Importando...' : 'Importar pedidos'}</button>
            <small>Formato de ejemplo: numeroPedido, cantidad, producto, cliente, fecha. Antes de importar, debe configurarse PIEZAS_POR_CAJA.</small>
        </form>
        <div className="panel"><Tabla columnas={columnas} datos={pedidos} acciones={p => p.estatus === 'no iniciado' ? <button className="danger" onClick={() => eliminar(p)}>Eliminar</button> : <span className="muted">No se puede eliminar</span>} /></div>
    </section>;
}
