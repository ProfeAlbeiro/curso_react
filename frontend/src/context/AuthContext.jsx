// ============================================================
// AuthContext.jsx
// Pertenece a: Clase 03 - Login funcional
// ------------------------------------------------------------
// Contexto global de autenticacion. Permite que CUALQUIER
// componente de la app (Sidebar, Navbar, paginas protegidas...)
// sepa si hay un usuario logueado, quien es, y pueda cerrar sesion,
// sin tener que pasar esa informacion "a mano" de componente en
// componente (eso se llama "prop drilling" y el Context lo evita).
// ============================================================

// createContext: crea el contexto; useContext: lo consume; useEffect:
// codigo que corre en momentos especificos del ciclo de vida; useState:
// estado local del componente.
import { createContext, useContext, useEffect, useState } from 'react';
// Funcion que llama al backend para validar email/password
import { iniciarSesion } from '../api/authService';

// 1) Creamos el contexto (una especie de "caja" compartida)
const AuthContext = createContext(null);

// 2) Componente proveedor: envuelve la app y le da a todos sus
//    hijos acceso al valor de autenticacion actual.
export function AuthProvider({ children }) {
  // usuario: datos publicos del usuario logueado (o null si no hay sesion)
  const [usuario, setUsuario] = useState(null);

  // cargando: true mientras revisamos si ya habia una sesion guardada
  // en localStorage (por ejemplo, al recargar la pagina con F5)
  const [cargando, setCargando] = useState(true);

  // useEffect con arreglo vacio [] -> se ejecuta UNA sola vez,
  // justo cuando la app arranca.
  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    const tokenGuardado = localStorage.getItem('token');

    // Si en localStorage hay usuario y token de una sesion anterior,
    // restauramos esa sesion sin obligar a volver a hacer login.
    if (usuarioGuardado && tokenGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }

    setCargando(false);
  }, []);

  // Funcion de login: la llama LoginPage cuando el usuario envia el formulario.
  async function login(email, password) {
    // Puede lanzar un error (por ejemplo credenciales invalidas);
    // dejamos que LoginPage lo capture con try/catch para mostrar el mensaje.
    const { token, usuario: usuarioRecibido } = await iniciarSesion(email, password);

    // Guardamos la sesion en localStorage para que sobreviva a un F5
    localStorage.setItem('token', token);
    localStorage.setItem('usuario', JSON.stringify(usuarioRecibido));

    // Actualizamos el estado en memoria para que la UI reaccione al instante
    setUsuario(usuarioRecibido);
  }

  // Funcion de logout: borra la sesion tanto de localStorage como del estado
  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
  }

  // Valor que va a estar disponible para cualquier componente que use useAuth()
  const value = {
    usuario,
    cargando,
    estaAutenticado: !!usuario, // convierte usuario (objeto o null) en true/false
    login,
    logout,
  };

  // Todo lo que este dentro de <AuthProvider>...</AuthProvider> (osea,
  // "children", toda la app) puede leer "value" con useAuth().
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 3) Hook personalizado para consumir el contexto mas facil:
//    en vez de useContext(AuthContext), los componentes hacen useAuth().
export function useAuth() {
  // Lee el valor actual del contexto (usuario, cargando, login, logout...)
  const contexto = useContext(AuthContext);
  // Si alguien usa useAuth() fuera de <AuthProvider>, contexto seria null:
  // avisamos con un error claro en vez de fallar mas adelante de forma confusa.
  if (!contexto) {
    throw new Error('useAuth debe usarse dentro de un <AuthProvider>');
  }
  return contexto;
}
