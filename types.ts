
export type Role = 'Admin' | 'HR' | 'Employee';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatar?: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  jobTitle: string;
  joinDate: string;
  status: 'Active' | 'On Leave' | 'Terminated';
  salary: number;
  phone: string;
  address: string;
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  date: string;
  punchIn: string;
  punchOut: string | null;
  status: 'Present' | 'Late' | 'Absent' | 'WFH';
  totalHours: number;
}

export type LeaveType = 'Sick' | 'Casual' | 'Paid' | 'Unpaid';
export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  requestedAt: string;
}

export interface Department {
  id: string;
  name: string;
  managerId: string;
  employeeCount: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: 'Info' | 'Success' | 'Warning';
}

export interface AppState {
  employees: Employee[];
  departments: Department[];
  attendance: AttendanceRecord[];
  leaves: LeaveRequest[];
  notifications: Notification[];
}
