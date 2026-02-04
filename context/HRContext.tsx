
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Employee, Department, AttendanceRecord, LeaveRequest, Notification, LeaveStatus } from '../types';
import { INITIAL_EMPLOYEES, INITIAL_DEPARTMENTS, INITIAL_LEAVES, INITIAL_NOTIFICATIONS } from '../constants';

interface HRContextType {
  employees: Employee[];
  departments: Department[];
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  notifications: Notification[];
  addEmployee: (emp: Partial<Employee>) => void;
  updateEmployee: (id: string, emp: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  punchIn: (employeeId: string) => void;
  punchOut: (employeeId: string) => void;
  requestLeave: (leave: Partial<LeaveRequest>) => void;
  updateLeaveStatus: (id: string, status: LeaveStatus) => void;
  markNotificationRead: (id: string) => void;
}

const HRContext = createContext<HRContextType | undefined>(undefined);

export const HRProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [leaves, setLeaves] = useState<LeaveRequest[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const data = localStorage.getItem('hrms_data');
    if (data) {
      const parsed = JSON.parse(data);
      setEmployees(parsed.employees || INITIAL_EMPLOYEES);
      setDepartments(parsed.departments || INITIAL_DEPARTMENTS);
      setAttendance(parsed.attendance || []);
      setLeaves(parsed.leaves || INITIAL_LEAVES);
      setNotifications(parsed.notifications || INITIAL_NOTIFICATIONS);
    } else {
      setEmployees(INITIAL_EMPLOYEES);
      setDepartments(INITIAL_DEPARTMENTS);
      setLeaves(INITIAL_LEAVES);
      setNotifications(INITIAL_NOTIFICATIONS);
    }
  }, []);

  const persist = useCallback((data: any) => {
    localStorage.setItem('hrms_data', JSON.stringify(data));
  }, []);

  useEffect(() => {
    if (employees.length > 0) {
      persist({ employees, departments, attendance, leaves, notifications });
    }
  }, [employees, departments, attendance, leaves, notifications, persist]);

  const addEmployee = (emp: Partial<Employee>) => {
    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      name: emp.name || 'New Employee',
      email: emp.email || '',
      role: emp.role || 'Employee',
      department: emp.department || 'General',
      jobTitle: emp.jobTitle || 'Trainee',
      joinDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      salary: emp.salary || 3000,
      phone: emp.phone || '',
      address: emp.address || '',
      attendance: [],
      leaves: []
    };
    setEmployees(prev => [...prev, newEmp]);
  };

  const updateEmployee = (id: string, updates: Partial<Employee>) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const deleteEmployee = (id: string) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
  };

  const punchIn = (employeeId: string) => {
    const today = new Date().toISOString().split('T')[0];
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      employeeId,
      date: today,
      punchIn: new Date().toLocaleTimeString(),
      punchOut: null,
      status: 'Present',
      totalHours: 0
    };
    setAttendance(prev => [...prev, newRecord]);
  };

  const punchOut = (employeeId: string) => {
    const today = new Date().toISOString().split('T')[0];
    setAttendance(prev => prev.map(a => 
      a.employeeId === employeeId && a.date === today && !a.punchOut 
        ? { ...a, punchOut: new Date().toLocaleTimeString(), totalHours: 8 } 
        : a
    ));
  };

  const requestLeave = (leave: Partial<LeaveRequest>) => {
    const newLeave: LeaveRequest = {
      id: `lv-${Date.now()}`,
      employeeId: leave.employeeId!,
      type: leave.type || 'Casual',
      startDate: leave.startDate || '',
      endDate: leave.endDate || '',
      reason: leave.reason || '',
      status: 'Pending',
      requestedAt: new Date().toISOString()
    };
    setLeaves(prev => [...prev, newLeave]);
    setNotifications(prev => [{
      id: `nt-${Date.now()}`,
      title: 'New Leave Request',
      message: `A new leave request has been submitted.`,
      timestamp: new Date().toISOString(),
      isRead: false,
      type: 'Info'
    }, ...prev]);
  };

  const updateLeaveStatus = (id: string, status: LeaveStatus) => {
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status } : l));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  return (
    <HRContext.Provider value={{
      employees, departments, attendance, leaves, notifications,
      addEmployee, updateEmployee, deleteEmployee, punchIn, punchOut,
      requestLeave, updateLeaveStatus, markNotificationRead
    }}>
      {children}
    </HRContext.Provider>
  );
};

export const useHR = () => {
  const context = useContext(HRContext);
  if (!context) throw new Error('useHR must be used within an HRProvider');
  return context;
};
