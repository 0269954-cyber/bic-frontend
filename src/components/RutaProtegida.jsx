import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function RutaProtegida({ roles, children }) {
    const { empleado } = useAuth();
    if (!empleado) return <Navigate to="/login" replace />;
    if (!roles.includes(empleado.rol)) return <Navigate to={empleado.rol === 'Administrador' ? '/pedidos' : '/generar-etiqueta'} replace />;
    return children;
}
