import { Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import MenuLateral from './components/MenuLateral.jsx';
import RutaProtegida from './components/RutaProtegida.jsx';
import { useAuth } from './context/AuthContext.jsx';
import Login from './pages/Login.jsx';
import GenerarEtiqueta from './pages/GenerarEtiqueta.jsx';
import Reimpresiones from './pages/Reimpresiones.jsx';
import Pedidos from './pages/Pedidos.jsx';
import Empleados from './pages/Empleados.jsx';
import Etiquetas from './pages/Etiquetas.jsx';

const operadores = ['Operador'];
const administradores = ['Administrador'];

export default function App() {
    const { empleado } = useAuth();
    const inicio = empleado?.rol === 'Administrador' ? '/pedidos' : '/generar-etiqueta';
    return <Routes>
        <Route path="/login" element={empleado ? <Navigate to={inicio} replace /> : <Login />} />
        <Route path="/*" element={empleado ? <div className="app"><Header /><div className="app-body"><MenuLateral /><main><Routes>
            <Route path="generar-etiqueta" element={<RutaProtegida roles={operadores}><GenerarEtiqueta /></RutaProtegida>} />
            <Route path="reimpresiones" element={<RutaProtegida roles={operadores}><Reimpresiones /></RutaProtegida>} />
            <Route path="pedidos" element={<RutaProtegida roles={administradores}><Pedidos /></RutaProtegida>} />
            <Route path="empleados" element={<RutaProtegida roles={administradores}><Empleados /></RutaProtegida>} />
            <Route path="etiquetas" element={<RutaProtegida roles={administradores}><Etiquetas /></RutaProtegida>} />
            <Route path="*" element={<Navigate to={inicio} replace />} />
        </Routes></main></div></div> : <Navigate to="/login" replace />} />
    </Routes>;
}
