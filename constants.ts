
import { Employee, Department, LeaveRequest, AttendanceRecord, Notification } from './types';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'emp-1',
    name: 'Sarah Johnson',
    email: 'admin@hr.com',
    role: 'Admin',
    department: 'Human Resources',
    jobTitle: 'HR Director',
    joinDate: '2021-01-15',
    status: 'Active',
    salary: 8500,
    phone: '+1 555-0101',
    address: '123 Oak St, Springfield',
    attendance: [],
    leaves: []
  },
  {
    id: 'emp-2',
    name: 'Michael Chen',
    email: 'm.chen@example.com',
    role: 'Employee',
    department: 'Engineering',
    jobTitle: 'Senior Frontend Engineer',
    joinDate: '2022-03-10',
    status: 'Active',
    salary: 7200,
    phone: '+1 555-0102',
    address: '456 Pine Ave, Metropolis',
    attendance: [],
    leaves: []
  },
  {
    id: 'emp-3',
    name: 'Emily Davis',
    email: 'e.davis@example.com',
    role: 'HR',
    department: 'Human Resources',
    jobTitle: 'Talent Acquisition',
    joinDate: '2022-06-20',
    status: 'Active',
    salary: 5800,
    phone: '+1 555-0103',
    address: '789 Maple Rd, Gotham',
    attendance: [],
    leaves: []
  }
];

export const INITIAL_DEPARTMENTS: Department[] = [
  { id: 'dept-1', name: 'Human Resources', managerId: 'emp-1', employeeCount: 2 },
  { id: 'dept-2', name: 'Engineering', managerId: 'emp-2', employeeCount: 15 },
  { id: 'dept-3', name: 'Marketing', managerId: 'emp-4', employeeCount: 8 },
  { id: 'dept-4', name: 'Sales', managerId: 'emp-5', employeeCount: 12 }
];

export const INITIAL_LEAVES: LeaveRequest[] = [
  {
    id: 'lv-1',
    employeeId: 'emp-2',
    type: 'Sick',
    startDate: '2023-10-24',
    endDate: '2023-10-25',
    reason: 'Flu',
    status: 'Approved',
    requestedAt: '2023-10-23'
  },
  {
    id: 'lv-2',
    employeeId: 'emp-3',
    type: 'Casual',
    startDate: '2023-11-01',
    endDate: '2023-11-03',
    reason: 'Family event',
    status: 'Pending',
    requestedAt: '2023-10-25'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'nt-1',
    title: 'New Leave Request',
    message: 'Emily Davis has requested a casual leave.',
    timestamp: new Date().toISOString(),
    isRead: false,
    type: 'Info'
  },
  {
    id: 'nt-2',
    title: 'Payroll Processed',
    message: 'Monthly payroll for October has been generated.',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    isRead: true,
    type: 'Success'
  }
];
