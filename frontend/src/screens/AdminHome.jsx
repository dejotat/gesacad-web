import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './AdminHome.css'

function AdminHome() {
  const navigate = useNavigate()
  const [seccion, setSeccion] = useState('dashboard')
  const [estudiantes, setEstudiantes] = useState([])

  /* Estado del formulario */
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [curso, setCurso] = useState('')
  const [mensaje, setMensaje] = useState('')

  /* Función para traer estudiantes del backend */
  function cargarEstudiantes() {
    fetch('http://localhost:3001/estudiantes')
      .then(res => res.json())
      .then(datos => setEstudiantes(datos))
  }

  useEffect(() => {
    cargarEstudiantes()
  }, [])

  function cerrarSesion() {
    navigate('/')
  }

  /* Función para agregar estudiante */
  async function agregarEstudiante() {
    if (!nombre || !correo || !curso) {
      setMensaje('⚠️ Completa todos los campos')
      return
    }

    const respuesta = await fetch('http://localhost:3001/estudiantes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, correo, curso })
    })

    const datos = await respuesta.json()

    if (datos.ok) {
      setMensaje('✅ Estudiante agregado exitosamente')
      setNombre('')
      setCorreo('')
      setCurso('')
      cargarEstudiantes()
    } else {
      setMensaje('❌ Error al agregar estudiante')
    }
  }

  return (
    <div className="admin-container">
      <div className="sidebar">
        <h2>🎓 GESACAD</h2>
        <p>Panel Administrador</p>
        <button onClick={() => setSeccion('dashboard')}>📊 Dashboard</button>
        <button onClick={() => setSeccion('estudiantes')}>👨‍🎓 Estudiantes</button>
        <button onClick={() => setSeccion('agregar')}>➕ Agregar Estudiante</button>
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

        {seccion === 'agregar' && (
          <div className="formulario">
            <h2>➕ Agregar Estudiante</h2>

            <input
              placeholder="Nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            <input
              placeholder="Correo electrónico"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
            <input
              placeholder="Curso"
              value={curso}
              onChange={(e) => setCurso(e.target.value)}
            />

            <button onClick={agregarEstudiante}>Guardar Estudiante</button>

            {mensaje && <p className="exito">{mensaje}</p>}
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