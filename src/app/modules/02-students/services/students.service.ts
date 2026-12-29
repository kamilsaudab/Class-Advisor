import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentsService {
  private readonly seedStudents: Student[] = [
    {
      id: 'STU-001', admissionNo: 'AE26-001', name: 'Aarav Mohammed', status: 'Active',
      entrySemester: 'S1', branch: 'Automobile Engineering', quota: 'General', admissionRoute: 'Merit',
      entryType: 'Regular', gender: 'Male', dob: '2008-05-14', phone: '9876543210', admissionDate: '2026-06-01',
      guardian: 'Mohammed Basheer', guardianPhone: '9876501234', address: 'Malappuram, Kerala', remarks: '', roll: '1'
    },
    {
      id: 'STU-002', admissionNo: 'AE26-002', name: 'Aiswarya S', status: 'Active',
      entrySemester: 'S1', branch: 'Automobile Engineering', quota: 'General', admissionRoute: 'Merit',
      entryType: 'Regular', gender: 'Female', dob: '2008-09-21', phone: '9847012345', admissionDate: '2026-06-01',
      guardian: 'Suresh Kumar', guardianPhone: '9847009876', address: 'Kozhikode, Kerala', remarks: '', roll: '2'
    }
  ];

  private students: Student[] = [...this.seedStudents];

  getAll(): Student[] {
    return [...this.students];
  }

  add(student: Omit<Student, 'id'>): void {
    const id = `STU-${String(this.students.length + 1).padStart(3, '0')}`;
    this.students = [...this.students, { ...student, id }];
  }

  update(student: Student): void {
    this.students = this.students.map(item => item.id === student.id ? { ...student } : item);
  }

  delete(id: string): void {
    this.students = this.students.filter(student => student.id !== id);
  }
}
