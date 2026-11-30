const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'peoplecore.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to database for seeding...');
        seedData();
    }
});

function seedData() {
    db.serialize(() => {
        // Insert sample departments
        db.run(`INSERT OR IGNORE INTO departments (id, name) VALUES 
            (1, 'Engineering'),
            (2, 'Human Resources'),
            (3, 'Finance')`, (err) => {
            if (err) console.error('Error seeding departments:', err.message);
            else console.log('Departments seeded successfully.');
        });

        // Insert sample employees
        db.run(`INSERT OR IGNORE INTO employees (id, employee_code, first_name, last_name, email, department_id, designation, date_of_joining, salary) VALUES 
            (1, 'EMP001', 'Nethra', 'Siddapuram', 'nethra@peoplecore.com', 1, 'Software Testing Specialist', '2026-11-01', 65000),
            (2, 'EMP002', 'Rahul', 'Sharma', 'rahul@peoplecore.com', 1, 'Full Stack Developer', '2026-11-15', 70000),
            (3, 'EMP003', 'Priya', 'Patel', 'priya@peoplecore.com', 2, 'HR Manager', '2026-10-10', 60000)`, (err) => {
            if (err) console.error('Error seeding employees:', err.message);
            else console.log('Employees seeded successfully.');
        });
    });

    db.close((err) => {
        if (err) console.error('Error closing database', err.message);
        else console.log('Database connection closed after seeding.');
    });
}