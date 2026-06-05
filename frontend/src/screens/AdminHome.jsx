import { useNavigate } from 'react-router-dom'
import './AdminHome.css'

function AdminHome() {
  const navigate = useNavigate()

  function cerrarSesion() {
    navigate('/')
  }

  return (
    <div className="admin-container">
      <div className="sidebar">
        <h2>🎓 GESACAD</h2>
        <p>Panel Administrador</p>
        <button>📊 Dashboard</button>
        <button>👨‍🎓 Estudiantes</button>
        <button>👨‍🏫 Profesores</button>
        <button>📚 Cursos</button>
        <button onClick={cerrarSesion}>🚪 Cerrar Sesión</button>
      </div>
      <div className="main-content">
        <h1>Bienvenido Administrador</h1>
        <p>Selecciona una opción del menú</p>
      </div>
    </div>
  )
}

export default AdminHome