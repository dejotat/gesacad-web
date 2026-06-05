import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleLogin() {
    if (usuario === 'admin' && password === '1234') {
      navigate('/admin')
    } else if (usuario === 'estudiante' && password === '1234') {
      navigate('/student')
    } else {
      alert('Usuario o contraseña incorrectos')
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
        <button onClick={handleLogin}>Ingresar</button>
      </div>
    </div>
  )
}

export default Login