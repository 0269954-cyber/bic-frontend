import { useAuth } from '../context/AuthContext.jsx';

export default function Header() {
    const { empleado, logout } = useAuth();
    return <header className="header">
        <div><strong>Empresa BIC</strong><span>Control de etiquetas</span></div>
        <div className="usuario"><span>{empleado?.nombre} {empleado?.apellido} · {empleado?.rol}</span><button className="secondary" onClick={logout}>Cerrar sesión</button></div>
    </header>;
}
