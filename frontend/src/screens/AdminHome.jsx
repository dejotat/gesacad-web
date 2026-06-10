import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './AdminHome.css'

function AdminHome() {
  const navigate = useNavigate()
  const [seccion, setSeccion] = useState('dashboard')

  /* Estado para guardar los estudiantes que vienen del backend */
  const [estudiantes, setEstudiantes] = useState([])

  /* useEffect se ejecuta cuando el componente carga */
  useEffect(() => {
    fetch('http://localhost:3001/estudiantes')
      .then(res => res.json())
      .then(datos => setEstudiantes(datos))
  }, [])

  function cerrarSesion() {
    navigate('/')
  }

  return (
    <div className="admin-container">
      <div className="sidebar">
        <h2>🎓 GESACAD</h2>
        <p>Panel Administrador</p>
        <button onClick={() => setSeccion('dashboard')}>📊 Dashboard</button>
        <button onClick={() => setSeccion('estudiantes')}>👨‍🎓 Estudiantes</button>
        <button onClick={() => setSeccion('profesores')}>👨‍🏫 Profesores</button>
        <button onClick={() => setSeccion('cursos')}>📚 Cursos</button>
        <button onClick={cerrarSesion}>🚪 Cerrar Sesión</button>
      </div>

      <div className="main-content">

        {seccion === 'dashboard' && (
          <>
            <h1>Bienvenido Administrador</h1>
            <p>Resumen del sistema</p>
            <div className="cards-row">
              <div className="card">
                <div className="icono">👨‍🎓</div>
                <div className="numero">{estudiantes.length}</div>
                <div className="etiqueta">Estudiantes</div>
              </div>
              <div className="card">
                <div className="icono">👨‍🏫</div>
                <div className="numero">12</div>
                <div className="etiqueta">Profesores</div>
              </div>
              <div className="card">
                <div className="icono">📚</div>
                <div className="numero">8</div>
                <div className="etiqueta">Cursos</div>
              </div>
            </div>
          </>
        )}

        {seccion === 'estudiantes' && (
          <div className="tabla-container">
            <h2>👨‍🎓 Lista de Estudiantes</h2>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Curso</th>
                </tr>
              </thead>
              <tbody>
                {/* Recorre el array y crea una fila por cada estudiante */}
                {estudiantes.map((e) => (
                  <tr key={e.id}>
                    <td>{e.id}</td>
                    <td>{e.nombre}</td>
                    <td>{e.correo}</td>
                    <td>{e.curso}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {seccion === 'profesores' && (
          <div className="tabla-container">
            <h2>👨‍🏫 Profesores</h2>
            <p>Sección en construcción...</p>
          </div>
        )}

        {seccion === 'cursos' && (
          <div className="tabla-container">
            <h2>📚 Cursos</h2>
            <p>Sección en construcción...</p>
          </div>
        )}

      </div>
    </div>
  )
}

export default AdminHome