const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

// Database file path
const dbPath = path.join(__dirname, 'peoplecore.db');
const schemaPath = path.join(__dirname, 'schema.sql');

// Create/Connect to SQLite database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database successfully.');
        initializeSchema();
    }
});

function initializeSchema() {
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    db.exec(schemaSql, (err) => {
        if (err) {
            console.error('Error executing schema:', err.message);
        } else {
            console.log('Database tables created successfully from schema.sql!');
        }
        db.close();
    });
}