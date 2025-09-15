const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sql = require('mssql');
const authRoutes = require('./auth');


dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use('/src/api/auth', authRoutes);

// Настройки MSSQL
const pool = new sql.ConnectionPool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_HOST,
    database: process.env.DB_NAME,
    options: {
        encrypt: process.env.DB_ENCRYPT === 'false',
        trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === 'true',
        port: Number(process.env.DB_PORT)
    }
});

// Подключение к базе
pool.connect()
    .then(() => console.log('Подключение к MSSQL успешно!'))
    .catch(err => console.error('Ошибка подключения к MSSQL:', err));

// ======= Тестовый маршрут =======
app.get('/test', (req, res) => {
    res.send('Server is working!');
});

// ======= CRUD Users =======
app.get('/api/users', async (req, res) => {
    try {
        const result = await pool.request().query('SELECT * FROM Users');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/users/:id', async (req, res) => {
    try {
        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('SELECT * FROM Users WHERE ID_user=@id');
        if (!result.recordset.length) return res.status(404).json({ error: 'Пользователь не найден' });
        res.json(result.recordset[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ======= CRUD Roles =======
app.get('/api/roles', async (req, res) => {
    try {
        const result = await pool.request().query('SELECT * FROM Roles');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ======= CRUD Services =======
app.get('/api/services', async (req, res) => {
    try {
        const result = await pool.request().query('SELECT * FROM Services');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ======= CRUD Appointments =======
app.get('/api/appointments', async (req, res) => {
    try {
        const result = await pool.request().query('SELECT * FROM Appointments');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ======= CRUD Payments =======
app.get('/api/payments', async (req, res) => {
    try {
        const result = await pool.request().query('SELECT * FROM Payments');
        res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ======= Запуск сервера =======
app.listen(port, () => {
    console.log(`Сервер работает на http://localhost:${port}`);
    console.log('Эндпоинты:');
    console.log('/api/users');
    console.log('/api/roles');
    console.log('/api/services');
    console.log('/api/appointments');
    console.log('/api/payments');
});
