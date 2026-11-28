export default function VistaEtiqueta({ etiqueta }) {
    if (!etiqueta) return <p className="muted">Selecciona un pedido para ver la próxima etiqueta.</p>;
    return <div className="etiqueta-vista">
        <h3>Etiqueta de producción – Lapiceras BIG</h3>
        <p><strong>Pedido:</strong> {etiqueta.pedido}</p>
        <p><strong>Cliente:</strong> {etiqueta.cliente}</p>
        <p><strong>Producto:</strong> {etiqueta.producto}</p>
        <div className="etiqueta-numeros"><strong>Caja: {etiqueta.caja}</strong><strong>Piezas: {etiqueta.piezas}</strong></div>
        <small>Representación de datos. El PDF real se abre con «Vista previa PDF».</small>
    </div>;
}
