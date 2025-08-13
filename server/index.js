// server/index.js

const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Conexión a MySQL local
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'ari010704',
  database: 'mi_app', // Asegúrate de que exista
});

// Verificar conexión
db.connect((err) => {
  if (err) {
    console.error('❌ Error de conexión a MySQL:', err);
  } else {
    console.log('✅ Conectado a la base de datos MySQL');
  }
});

// Ruta principal de prueba
app.get('/', (req, res) => {
  res.send('Servidor Express conectado correctamente');
});

// Login con reemplazo automático del token
app.post('/api/login', (req, res) => {
  const { usuario, contrasena } = req.body;

  if (!usuario || !contrasena) {
    return res.status(400).json({ error: 'Faltan datos' });
  }

  const query = 'SELECT * FROM usuarios WHERE usuario = ? AND contrasena = ?';
  db.query(query, [usuario, contrasena], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error en la base de datos' });

    if (results.length > 0) {
      const user = results[0];
      const nuevoToken = uuidv4(); // Siempre genera uno nuevo

      const updateQuery = 'UPDATE usuarios SET token_sesion = ? WHERE id = ?';
      db.query(updateQuery, [nuevoToken, user.id], (err) => {
        if (err) return res.status(500).json({ error: 'Error actualizando sesión' });

        res.json({
          mensaje: 'Login correcto',
          usuario: {
            id: user.id,
            usuario: user.usuario,
            rol: user.rol,
            token_sesion: nuevoToken,
          },
        });
      });
    } else {
      res.status(401).json({ error: 'Credenciales inválidas' });
    }
  });
});

// logout
app.post('/api/logout', (req, res) => {
  const { id } = req.body;

  if (!id) return res.status(400).json({ error: 'ID de usuario requerido' });

  const query = 'UPDATE usuarios SET token_sesion = NULL WHERE id = ?';
  db.query(query, [id], (err) => {
    if (err) return res.status(500).json({ error: 'Error cerrando sesión' });

    res.json({ mensaje: 'Sesión cerrada correctamente' });
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://10.13.14.143:${PORT}`);
});
