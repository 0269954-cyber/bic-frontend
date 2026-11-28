import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function MenuLateral() {
    const { empleado } = useAuth();
    const opciones = empleado?.rol === 'Operador'
        ? [['/generar-etiqueta', 'Generar etiqueta'], ['/reimpresiones', 'Reimpresiones']]
        : [['/pedidos', 'Pedidos'], ['/empleados', 'Empleados'], ['/etiquetas', 'Etiquetas']];
    return <aside className="sidebar"><h3>Menú</h3>{opciones.map(([ruta, nombre]) => <NavLink key={ruta} to={ruta} className={({ isActive }) => isActive ? 'active' : ''}>{nombre}</NavLink>)}</aside>;
}
