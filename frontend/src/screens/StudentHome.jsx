import { useNavigate } from 'react-router-dom'
import './StudentHome.css'

function StudentHome() {
  const navigate = useNavigate()

  function cerrarSesion() {
    navigate('/')
  }

  return (
    <div className="student-container">
      <div className="student-sidebar">
        <h2>🎓 GESACAD</h2>
        <p>Panel Estudiante</p>
        <button>📊 Mi Dashboard</button>
        <button>📚 Mis Cursos</button>
        <button>📝 Mis Notas</button>
        <button>📅 Horario</button>
        <button onClick={cerrarSesion}>🚪 Cerrar Sesión</button>
      </div>
      <div className="student-content">
        <h1>Bienvenido Estudiante</h1>
        <p>Selecciona una opción del menú</p>
      </div>
    </div>
  )
}

export default StudentHome