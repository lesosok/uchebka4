const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sql = require('mssql');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'secret_key';

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Введите email и пароль' });
  }

  try {
    const result = await req.pool.request()
      .input('email', sql.VarChar, email)
      .query('SELECT * FROM Users WHERE Email=@email');

    if (!result.recordset.length) {
      return res.status(400).json({ error: 'Неверный email или пароль' });
    }

    const user = result.recordset[0];
    const isValid = await bcrypt.compare(password, user.PasswordHash);

    if (!isValid) {
      return res.status(400).json({ error: 'Неверный email или пароль' });
    }

    const token = jwt.sign(
      { id: user.ID_user, roleId: user.Role_ID },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера: ' + err.message });
  }
});

module.exports = router;