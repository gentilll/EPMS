const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all employees
router.get('/', async (req, res) => {
    try {
        const [employees] = await db.query(`
            SELECT e.*, d.DepartmentName 
            FROM Employee e 
            LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
        `);
        res.json(employees);
    } catch (error) {
        console.error('Error fetching employees:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get single employee
router.get('/:id', async (req, res) => {
    try {
        const [employee] = await db.query(`
            SELECT e.*, d.DepartmentName 
            FROM Employee e 
            LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
            WHERE e.EmployeeNumber = ?
        `, [req.params.id]);
        
        if (employee.length === 0) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        
        res.json(employee[0]);
    } catch (error) {
        console.error('Error fetching employee:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create employee
router.post('/', async (req, res) => {
    const { FirstName, LastName, Position, Address, Telephone, Gender, HiredDate, DepartmentCode } = req.body;
    
    try {
        const [result] = await db.query(`
            INSERT INTO Employee (FirstName, LastName, Position, Address, Telephone, Gender, HiredDate, DepartmentCode)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [FirstName, LastName, Position, Address, Telephone, Gender, HiredDate, DepartmentCode]);
        
        res.status(201).json({ 
            message: 'Employee created successfully',
            employeeId: result.insertId 
        });
    } catch (error) {
        console.error('Error creating employee:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update employee
router.put('/:id', async (req, res) => {
    const { FirstName, LastName, Position, Address, Telephone, Gender, HiredDate, DepartmentCode } = req.body;
    
    try {
        await db.query(`
            UPDATE Employee 
            SET FirstName = ?, LastName = ?, Position = ?, Address = ?, 
                Telephone = ?, Gender = ?, HiredDate = ?, DepartmentCode = ?
            WHERE EmployeeNumber = ?
        `, [FirstName, LastName, Position, Address, Telephone, Gender, HiredDate, DepartmentCode, req.params.id]);
        
        res.json({ message: 'Employee updated successfully' });
    } catch (error) {
        console.error('Error updating employee:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete employee
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM Employee WHERE EmployeeNumber = ?', [req.params.id]);
        res.json({ message: 'Employee deleted successfully' });
    } catch (error) {
        console.error('Error deleting employee:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router; 