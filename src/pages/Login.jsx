import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
    const [numero, setNumero] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);
    const { login } = useAuth();
    const navegar = useNavigate();
    const enviar = async e => {
        e.preventDefault();
        setError('');
        setCargando(true);
        try {
            const empleado = await login(numero, contrasena);
            navegar(empleado.rol === 'Administrador' ? '/pedidos' : '/generar-etiqueta', { replace: true });
        } catch (err) { setError(err.message); }
        finally { setCargando(false); }
    };
    return <div className="login-fondo"><form className="login panel" onSubmit={enviar}>
        <h1>Empresa BIC</h1><p>Control de etiquetas de producción</p><h2>Iniciar sesión</h2>
        <label>Número de empleado <input type="number" min="1" required value={numero} onChange={e => setNumero(e.target.value)} /></label>
        <label>Contraseña <input type="password" required value={contrasena} onChange={e => setContrasena(e.target.value)} /></label>
        {error && <p className="error">{error}</p>}
        <button disabled={cargando}>{cargando ? 'Ingresando...' : 'Entrar'}</button>
    </form></div>;
}
