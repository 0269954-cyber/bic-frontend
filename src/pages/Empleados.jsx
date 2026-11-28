import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';
import Tabla from '../components/Tabla.jsx';

const vacio = { numeroEmpleado: '', nombre: '', apellido: '', turno: 'Matutino', rol: 'Operador', contrasena: '' };
const columnas = [
    { clave: 'numeroEmpleado', titulo: 'Número' }, { clave: 'nombre', titulo: 'Nombre' },
    { clave: 'apellido', titulo: 'Apellido' }, { clave: 'turno', titulo: 'Turno' }, { clave: 'rol', titulo: 'Rol' }
];

export default function Empleados() {
    const { token } = useAuth();
    const [empleados, setEmpleados] = useState([]);
    const [form, setForm] = useState(vacio);
    const [editando, setEditando] = useState(null);
    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');
    const consultar = async () => setEmpleados(await api.get('/api/empleados', token));
    useEffect(() => { consultar().catch(e => setError(e.message)); }, [token]);
    const editar = e => { setEditando(e._id); setForm({ numeroEmpleado: e.numeroEmpleado, nombre: e.nombre, apellido: e.apellido, turno: e.turno, rol: e.rol, contrasena: '' }); setError(''); };
    const limpiar = () => { setEditando(null); setForm(vacio); };
    const guardar = async e => {
        e.preventDefault(); setError(''); setMensaje('');
        try {
            const datos = { ...form, numeroEmpleado: Number(form.numeroEmpleado) };
            if (editando && !datos.contrasena) delete datos.contrasena;
            if (editando) await api.put(`/api/empleados/${editando}`, datos, token);
            else await api.post('/api/empleados', datos, token);
            setMensaje(editando ? 'Empleado actualizado.' : 'Empleado agregado.'); limpiar(); await consultar();
        } catch (err) { setError(err.message); }
    };
    const eliminar = async e => {
        if (!confirm(`¿Eliminar al empleado ${e.nombre} ${e.apellido}?`)) return;
        try { await api.eliminar(`/api/empleados/${e._id}`, token); setMensaje('Empleado eliminado.'); await consultar(); }
        catch (err) { setError(err.message); }
    };
    return <section><h1>Empleados</h1><p className="muted">La contraseña no aparece en la lista y se guarda con hash.</p>
        {error && <div className="error">{error}</div>}{mensaje && <div className="exito">{mensaje}</div>}
        <form className="panel" onSubmit={guardar}><h2>{editando ? 'Editar empleado' : 'Agregar empleado'}</h2><div className="formulario-grid">
            <label>Número de empleado <input type="number" min="1" required value={form.numeroEmpleado} onChange={e => setForm({ ...form, numeroEmpleado: e.target.value })} /></label>
            <label>Nombre <input required value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} /></label>
            <label>Apellido <input required value={form.apellido} onChange={e => setForm({ ...form, apellido: e.target.value })} /></label>
            <label>Turno <select value={form.turno} onChange={e => setForm({ ...form, turno: e.target.value })}>{['Matutino', 'Vespertino', 'Nocturno'].map(t => <option key={t}>{t}</option>)}</select></label>
            <label>Rol <select value={form.rol} onChange={e => setForm({ ...form, rol: e.target.value })}>{['Operador', 'Administrador'].map(t => <option key={t}>{t}</option>)}</select></label>
            <label>{editando ? 'Nueva contraseña (opcional)' : 'Contraseña (mín. 8 caracteres)'} <input type="password" minLength="8" required={!editando} value={form.contrasena} onChange={e => setForm({ ...form, contrasena: e.target.value })} /></label>
        </div><div className="botones"><button>{editando ? 'Guardar cambios' : 'Agregar empleado'}</button>{editando && <button type="button" className="secondary" onClick={limpiar}>Cancelar</button>}</div></form>
        <div className="panel"><h2>Lista de empleados</h2><Tabla columnas={columnas} datos={empleados} acciones={e => <><button className="secondary" onClick={() => editar(e)}>Editar</button><button className="danger" onClick={() => eliminar(e)}>Eliminar</button></>} /></div>
    </section>;
}
