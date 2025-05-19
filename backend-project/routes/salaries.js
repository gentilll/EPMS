const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all salaries
router.get('/', async (req, res) => {
    try {
        const [salaries] = await db.query(`
            SELECT s.*, e.FirstName, e.LastName, e.Position, d.DepartmentName
            FROM Salary s
            JOIN Employee e ON s.EmployeeNumber = e.EmployeeNumber
            JOIN Department d ON e.DepartmentCode = d.DepartmentCode
        `);
        res.json(salaries);
    } catch (error) {
        console.error('Error fetching salaries:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get monthly payroll report
router.get('/report/:month', async (req, res) => {
    try {
        const [report] = await db.query(`
            SELECT 
                e.FirstName,
                e.LastName,
                e.Position,
                d.DepartmentName,
                s.NetSalary
            FROM Salary s
            JOIN Employee e ON s.EmployeeNumber = e.EmployeeNumber
            JOIN Department d ON e.DepartmentCode = d.DepartmentCode
            WHERE s.Month = ?
        `, [req.params.month]);
        
        res.json(report);
    } catch (error) {
        console.error('Error generating payroll report:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create salary record
router.post('/', async (req, res) => {
    const { EmployeeNumber, GrossSalary, TotalDeduction, NetSalary, Month } = req.body;
    
    try {
        await db.query(`
            INSERT INTO Salary (EmployeeNumber, GrossSalary, TotalDeduction, NetSalary, Month)
            VALUES (?, ?, ?, ?, ?)
        `, [EmployeeNumber, GrossSalary, TotalDeduction, NetSalary, Month]);
        
        res.status(201).json({ message: 'Salary record created successfully' });
    } catch (error) {
        console.error('Error creating salary record:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update salary record
router.put('/:id', async (req, res) => {
    const { GrossSalary, TotalDeduction, NetSalary, Month } = req.body;
    
    try {
        await db.query(`
            UPDATE Salary 
            SET GrossSalary = ?, TotalDeduction = ?, NetSalary = ?, Month = ?
            WHERE SalaryID = ?
        `, [GrossSalary, TotalDeduction, NetSalary, Month, req.params.id]);
        
        res.json({ message: 'Salary record updated successfully' });
    } catch (error) {
        console.error('Error updating salary record:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete salary record
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM Salary WHERE SalaryID = ?', [req.params.id]);
        res.json({ message: 'Salary record deleted successfully' });
    } catch (error) {
        console.error('Error deleting salary record:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router; 