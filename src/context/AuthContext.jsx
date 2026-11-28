import { createContext, useContext, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext(null);

const leer = () => {
    try { return JSON.parse(sessionStorage.getItem('bicSesion')) || null; } catch { return null; }
};

export const AuthProvider = ({ children }) => {
    const [sesion, setSesion] = useState(leer);

    const login = async (numeroEmpleado, contrasena) => {
        const resultado = await api.post('/api/auth/login', { numeroEmpleado: Number(numeroEmpleado), contrasena });
        sessionStorage.setItem('bicSesion', JSON.stringify(resultado));
        setSesion(resultado);
        return resultado.empleado;
    };
    const logout = () => {
        sessionStorage.removeItem('bicSesion');
        setSesion(null);
    };
    return <AuthContext.Provider value={{ sesion, token: sesion?.token, empleado: sesion?.empleado, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
