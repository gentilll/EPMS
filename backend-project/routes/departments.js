const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get all departments
router.get('/', async (req, res) => {
    try {
        const [departments] = await db.query('SELECT * FROM Department');
        res.json(departments);
    } catch (error) {
        console.error('Error fetching departments:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get single department
router.get('/:code', async (req, res) => {
    try {
        const [department] = await db.query('SELECT * FROM Department WHERE DepartmentCode = ?', [req.params.code]);
        
        if (department.length === 0) {
            return res.status(404).json({ message: 'Department not found' });
        }
        
        res.json(department[0]);
    } catch (error) {
        console.error('Error fetching department:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create department
router.post('/', async (req, res) => {
    const { DepartmentCode, DepartmentName, GrossSalary } = req.body;
    
    try {
        await db.query(`
            INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary)
            VALUES (?, ?, ?)
        `, [DepartmentCode, DepartmentName, GrossSalary]);
        
        res.status(201).json({ message: 'Department created successfully' });
    } catch (error) {
        console.error('Error creating department:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update department
router.put('/:code', async (req, res) => {
    const { DepartmentName, GrossSalary } = req.body;
    
    try {
        await db.query(`
            UPDATE Department 
            SET DepartmentName = ?, GrossSalary = ?
            WHERE DepartmentCode = ?
        `, [DepartmentName, GrossSalary, req.params.code]);
        
        res.json({ message: 'Department updated successfully' });
    } catch (error) {
        console.error('Error updating department:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete department
router.delete('/:code', async (req, res) => {
    try {
        await db.query('DELETE FROM Department WHERE DepartmentCode = ?', [req.params.code]);
        res.json({ message: 'Department deleted successfully' });
    } catch (error) {
        console.error('Error deleting department:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router; 