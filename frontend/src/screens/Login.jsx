import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')        
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  async function handleLogin() {
    // aquí va tu validación de usuario y contraseña
    if (usuario === "" || password === "") {
        setError("obligatorio rellenar los campos")
        return   
    }
    setCargando(true)
    setError('')

    /* Llama al backend en lugar de validar en React */
    const respuesta = await fetch('http://localhost:3001/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario, password })
    })

    const datos = await respuesta.json()
    setCargando(false)

    if (datos.ok) {
      if (datos.rol === 'admin') {
        navigate('/admin')
      } else if (datos.rol === 'estudiante') {
        navigate('/student')
      }
    } else {
      setError(datos.mensaje)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🎓 GESACAD</h1>
        <p>Campus Virtual</p>

        <input
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />
        <input
          placeholder="Contraseña"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Muestra error si las credenciales son incorrectas */}
        {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}

        <button onClick={handleLogin}>
          {cargando ? 'Cargando...' : 'Ingresar'}
        </button>
      </div>
    </div>
  )
}

export default Login