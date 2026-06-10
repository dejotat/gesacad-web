const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')

const app = express()
app.use(cors())
app.use(express.json())

/* Conexión a MySQL */
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '12345',
  database: 'gesacad_web'
})

db.connect((err) => {
  if (err) {
    console.log('Error conectando a MySQL:', err)
  } else {
    console.log('✅ Conectado a MySQL')
  }
})

/* Ruta de prueba */
app.get('/', (req, res) => {
  res.json({ mensaje: 'Servidor GESACAD funcionando' })
})

/* Ruta login — busca en la base de datos */
app.post('/login', (req, res) => {
  const { usuario, password } = req.body

  db.query(
    'SELECT * FROM usuarios WHERE usuario = ? AND password = ?',
    [usuario, password],
    (err, resultados) => {
      if (err) return res.json({ ok: false, mensaje: 'Error en servidor' })

      if (resultados.length > 0) {
        res.json({ ok: true, rol: resultados[0].rol })
      } else {
        res.json({ ok: false, mensaje: 'Usuario o contraseña incorrectos' })
      }
    }
  )
})

/* Ruta estudiantes — trae de la base de datos */
app.get('/estudiantes', (req, res) => {
  db.query('SELECT * FROM estudiantes', (err, resultados) => {
    if (err) return res.json({ error: 'Error al obtener estudiantes' })
    res.json(resultados)
  })
})

app.listen(3001, () => {
  console.log('🚀 Servidor corriendo en http://localhost:3001')
})