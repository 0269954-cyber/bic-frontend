import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api, { abrirArchivo } from '../services/api.js';
import VistaEtiqueta from '../components/VistaEtiqueta.jsx';

export default function GenerarEtiqueta() {
    const { token } = useAuth();
    const [pedidos, setPedidos] = useState([]);
    const [cliente, setCliente] = useState('');
    const [pedido, setPedido] = useState('');
    const [preview, setPreview] = useState(null);
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const clientes = useMemo(() => [...new Set(pedidos.map(p => p.cliente))], [pedidos]);
    const disponibles = pedidos.filter(p => p.cliente === cliente);
    const seleccionado = pedidos.find(p => p.numeroPedido === pedido);
    const consultar = async () => {
        const datos = await api.get('/api/etiquetas/opciones', token);
        setPedidos(datos);
    };
    useEffect(() => { consultar().catch(e => setError(e.message)); }, [token]);
    useEffect(() => {
        setPreview(null);
        if (pedido) api.get(`/api/etiquetas/preview?pedido=${encodeURIComponent(pedido)}`, token).then(setPreview).catch(e => setError(e.message));
    }, [pedido, token]);
    const mostrarPDF = async () => {
        const ventana = window.open('', '_blank');
        try { abrirArchivo(await api.descargar(`/api/etiquetas/preview/pdf?pedido=${encodeURIComponent(pedido)}`, token), 'previa.pdf', false, ventana); }
        catch (e) { if (ventana) ventana.close(); setError(e.message); }
    };
    const generar = async () => {
        const ventana = window.open('', '_blank');
        setCargando(true); setError(''); setMensaje('');
        try {
            const creada = await api.post('/api/etiquetas', { pedido }, token);
            const pdf = await api.descargar(`/api/etiquetas/${creada._id}/pdf`, token);
            abrirArchivo(pdf, 'etiqueta.pdf', false, ventana);
            setMensaje(`Etiqueta de la caja ${creada.caja} guardada. El PDF se abrió para imprimirlo.`);
            await consultar();
            setPedido(''); setCliente(''); setPreview(null);
        } catch (e) { if (ventana) ventana.close(); setError(e.message); }
        finally { setCargando(false); }
    };
    return <section>
        <h1>Generar etiqueta</h1><p className="muted">Selecciona cliente, pedido y producto. La caja y las piezas se calculan automáticamente.</p>
        {error && <div className="error">{error}</div>}{mensaje && <div className="exito">{mensaje}</div>}
        <div className="panel formulario-grid">
            <label>Cliente <select value={cliente} onChange={e => { setCliente(e.target.value); setPedido(''); }}><option value="">Selecciona cliente</option>{clientes.map(c => <option key={c}>{c}</option>)}</select></label>
            <label>Pedido <select value={pedido} onChange={e => setPedido(e.target.value)} disabled={!cliente}><option value="">Selecciona pedido</option>{disponibles.map(p => <option key={p.numeroPedido} value={p.numeroPedido}>{p.numeroPedido}</option>)}</select></label>
            <label>Producto <input value={seleccionado?.producto || ''} disabled placeholder="Se obtiene del pedido" /></label>
        </div>
        <div className="panel"><h2>Vista previa de la siguiente etiqueta</h2><VistaEtiqueta etiqueta={preview}/>
            <div className="botones"><button className="secondary" disabled={!preview} onClick={mostrarPDF}>Vista previa PDF</button><button disabled={!preview || cargando} onClick={generar}>Guardar y abrir para imprimir</button></div>
            <p className="muted"><small>El navegador muestra el PDF; confirma la impresión desde su visor. La impresora física no se controla automáticamente.</small></p>
        </div>
    </section>;
}
