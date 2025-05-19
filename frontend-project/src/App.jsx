import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import MainLayout from './components/layout/MainLayout';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Dashboard from './components/dashboard/Dashboard';
import EmployeeList from './components/employees/EmployeeList';
import DepartmentList from './components/departments/DepartmentList';
import SalaryList from './components/salaries/SalaryList';
import api from './config/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          // Verify token with backend
          await api.get('/auth/verify');
          setIsAuthenticated(true);
        }
      } catch (error) {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={
          !isAuthenticated ? <Login setIsAuthenticated={setIsAuthenticated} /> : <Navigate to="/" />
        } />
        
        <Route path="/signup" element={
          !isAuthenticated ? <Signup /> : <Navigate to="/" />
        } />
        
        <Route path="/" element={
          isAuthenticated ? (
            <MainLayout>
              <Dashboard />
            </MainLayout>
          ) : <Navigate to="/login" />
        } />

        <Route path="/employees" element={
          isAuthenticated ? (
            <MainLayout>
              <EmployeeList />
            </MainLayout>
          ) : <Navigate to="/login" />
        } />

        <Route path="/departments" element={
          isAuthenticated ? (
            <MainLayout>
              <DepartmentList />
            </MainLayout>
          ) : <Navigate to="/login" />
        } />

        <Route path="/salaries" element={
          isAuthenticated ? (
            <MainLayout>
              <SalaryList />
            </MainLayout>
          ) : <Navigate to="/login" />
        } />
      </Routes>
    </Router>
  );
}

export default App;
