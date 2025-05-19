import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    totalSalaries: 0,
    averageSalary: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [employees, departments, salaries] = await Promise.all([
        axios.get('http://localhost:5000/api/employees', { withCredentials: true }),
        axios.get('http://localhost:5000/api/departments', { withCredentials: true }),
        axios.get('http://localhost:5000/api/salaries', { withCredentials: true })
      ]);

      const totalNetSalary = salaries.data.reduce((sum, salary) => sum + salary.NetSalary, 0);
      const averageSalary = salaries.data.length > 0 ? totalNetSalary / salaries.data.length : 0;

      setStats({
        totalEmployees: employees.data.length,
        totalDepartments: departments.data.length,
        totalSalaries: salaries.data.length,
        averageSalary
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('rw-RW', {
      style: 'currency',
      currency: 'RWF'
    }).format(amount);
  };

  return (
    <div className="container mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900">Total Employees</h3>
          <p className="mt-2 text-3xl font-semibold text-indigo-600">
            {stats.totalEmployees}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900">Total Departments</h3>
          <p className="mt-2 text-3xl font-semibold text-indigo-600">
            {stats.totalDepartments}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900">Total Salary Records</h3>
          <p className="mt-2 text-3xl font-semibold text-indigo-600">
            {stats.totalSalaries}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900">Average Salary</h3>
          <p className="mt-2 text-3xl font-semibold text-indigo-600">
            {formatCurrency(stats.averageSalary)}
          </p>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="/employees"
            className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100"
          >
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900">Manage Employees</p>
              <p className="text-sm text-gray-500">Add, edit, or remove employees</p>
            </div>
          </a>

          <a
            href="/departments"
            className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100"
          >
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900">Manage Departments</p>
              <p className="text-sm text-gray-500">View and manage departments</p>
            </div>
          </a>

          <a
            href="/salaries"
            className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100"
          >
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900">Manage Salaries</p>
              <p className="text-sm text-gray-500">Process and manage salaries</p>
            </div>
          </a>

          <a
            href="/reports"
            className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100"
          >
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-900">View Reports</p>
              <p className="text-sm text-gray-500">Generate and view reports</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Dashboard; 