import { useMemo, useState } from 'react';

export default function Tabla({ columnas, datos, acciones }) {
    const [columna, setColumna] = useState(columnas[0]?.clave || '');
    const [operador, setOperador] = useState('contiene');
    const [valor, setValor] = useState('');
    const [orden, setOrden] = useState('asc');
    const [ordenarPor, setOrdenarPor] = useState('');
    const [pagina, setPagina] = useState(1);
    const TAMANO = 8;
    const filtrados = useMemo(() => {
        let resultado = [...(datos || [])];
        if (valor.trim()) resultado = resultado.filter(item => {
            const v = String(item[columna] ?? '').toLowerCase();
            const busqueda = valor.toLowerCase();
            if (operador === 'igual') return v === busqueda;
            if (operador === 'empieza') return v.startsWith(busqueda);
            return v.includes(busqueda);
        });
        if (ordenarPor) resultado.sort((a, b) => String(a[ordenarPor] ?? '').localeCompare(String(b[ordenarPor] ?? ''), 'es', { numeric: true }) * (orden === 'asc' ? 1 : -1));
        return resultado;
    }, [datos, columna, operador, valor, ordenarPor, orden]);
    const paginas = Math.max(1, Math.ceil(filtrados.length / TAMANO));
    const actual = Math.min(pagina, paginas);
    const visibles = filtrados.slice((actual - 1) * TAMANO, actual * TAMANO);
    return <>
        <div className="filtros">
            <label>Columna <select value={columna} onChange={e => { setColumna(e.target.value); setPagina(1); }}>{columnas.map(c => <option key={c.clave} value={c.clave}>{c.titulo}</option>)}</select></label>
            <label>Operador <select value={operador} onChange={e => { setOperador(e.target.value); setPagina(1); }}><option value="contiene">Contiene</option><option value="igual">Igual a</option><option value="empieza">Empieza con</option></select></label>
            <label>Valor <input value={valor} onChange={e => { setValor(e.target.value); setPagina(1); }} placeholder="Filtrar" /></label>
        </div>
        <div className="tabla-scroll"><table><thead><tr>{columnas.map(c => <th key={c.clave}><button className="th-button" onClick={() => { setOrdenarPor(c.clave); setOrden(ordenarPor === c.clave && orden === 'asc' ? 'desc' : 'asc'); }}>{c.titulo} {ordenarPor === c.clave ? (orden === 'asc' ? '↑' : '↓') : ''}</button></th>)}{acciones && <th>Acciones</th>}</tr></thead><tbody>
            {visibles.map((item, indice) => <tr key={item._id || indice}>{columnas.map(c => <td key={c.clave}>{c.render ? c.render(item[c.clave], item) : String(item[c.clave] ?? '—')}</td>)}{acciones && <td className="acciones">{acciones(item)}</td>}</tr>)}
            {visibles.length === 0 && <tr><td colSpan={columnas.length + (acciones ? 1 : 0)}>No hay registros</td></tr>}
        </tbody></table></div>
        <div className="paginacion"><small>{filtrados.length} registros · Página {actual} de {paginas}</small><div><button className="secondary" disabled={actual === 1} onClick={() => setPagina(actual - 1)}>Anterior</button><button className="secondary" disabled={actual >= paginas} onClick={() => setPagina(actual + 1)}>Siguiente</button></div></div>
    </>;
}
