CREATE DATABASE IF NOT EXISTS EPMS;
USE EPMS;

CREATE TABLE IF NOT EXISTS Department (
    DepartmentCode VARCHAR(10) PRIMARY KEY,
    DepartmentName VARCHAR(50) NOT NULL,
    GrossSalary DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS Employee (
    EmployeeNumber INT PRIMARY KEY AUTO_INCREMENT,
    FirstName VARCHAR(50) NOT NULL,
    LastName VARCHAR(50) NOT NULL,
    Position VARCHAR(50) NOT NULL,
    Address VARCHAR(100),
    Telephone VARCHAR(20),
    Gender VARCHAR(10),
    HiredDate DATE,
    DepartmentCode VARCHAR(10),
    FOREIGN KEY (DepartmentCode) REFERENCES Department(DepartmentCode)
);

CREATE TABLE IF NOT EXISTS Salary (
    SalaryID INT PRIMARY KEY AUTO_INCREMENT,
    EmployeeNumber INT,
    GrossSalary DECIMAL(10,2) NOT NULL,
    TotalDeduction DECIMAL(10,2) NOT NULL,
    NetSalary DECIMAL(10,2) NOT NULL,
    Month VARCHAR(20) NOT NULL,
    FOREIGN KEY (EmployeeNumber) REFERENCES Employee(EmployeeNumber)
);

CREATE TABLE IF NOT EXISTS Users (
    UserID INT PRIMARY KEY AUTO_INCREMENT,
    Username VARCHAR(50) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Role VARCHAR(20) DEFAULT 'user'
);

-- Insert default departments
INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary) VALUES
('CW', 'Carwash', 300000),
('ST', 'Stock', 200000),
('MC', 'Mechanic', 450000),
('ADMS', 'Administration', 600000);

-- Insert default admin user (password: admin123)
INSERT INTO Users (Username, Password, Role) VALUES
('admin', '$2a$10$X7UrH5YxX5YxX5YxX5YxX.5YxX5YxX5YxX5YxX5YxX5YxX5YxX', 'admin'); 