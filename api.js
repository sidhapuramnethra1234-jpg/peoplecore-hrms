const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Connect to SQLite database
const dbPath = path.join(__dirname, '../database/peoplecore.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error('Error connecting to DB in routes:', err.message);
});

// GET all employees
router.get('/employees', (req, res) => {
    const query = `
        SELECT e.*, d.name as department_name 
        FROM employees e 
        LEFT JOIN departments d ON e.department_id = d.id
    `;
    db.all(query, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ status: 'success', data: rows });
    });
});

// GET all departments
router.get('/departments', (req, res) => {
    db.all("SELECT * FROM departments", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ status: 'success', data: rows });
    });
});

module.exports = router;