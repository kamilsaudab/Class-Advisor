import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.model';
import { StudentsService } from '../../services/students.service';

@Component({
  selector: 'app-student-master',
  standalone: false,
  templateUrl: './student-master.component.html',
  styleUrl: './student-master.component.css'
})
export class StudentMasterComponent {
  query = '';
  showForm = false;
  editing = false;
  selectedStudent: Student | null = null;

  draft: Omit<Student, 'id'> = this.emptyStudent();

  constructor(private readonly studentsService: StudentsService) {}

  get students(): Student[] {
    const query = this.query.trim().toLowerCase();
    if (!query) return this.studentsService.getAll();
    return this.studentsService.getAll().filter(student =>
      Object.values(student).some(value => String(value).toLowerCase().includes(query))
    );
  }

  openAdd(): void {
    this.editing = false;
    this.draft = this.emptyStudent();
    this.showForm = true;
  }

  openEdit(student: Student): void {
    this.editing = true;
    this.selectedStudent = student;
    const { id, ...data } = student;
    this.draft = { ...data };
    this.showForm = true;
  }

  save(): void {
    if (!this.draft.admissionNo.trim() || !this.draft.name.trim()) return;
    if (this.editing && this.selectedStudent) {
      this.studentsService.update({ id: this.selectedStudent.id, ...this.draft });
    } else {
      this.studentsService.add(this.draft);
    }
    this.closeForm();
  }

  remove(student: Student): void {
    if (confirm(`Delete the master record for ${student.name}?`)) {
      this.studentsService.delete(student.id);
    }
  }

  closeForm(): void {
    this.showForm = false;
    this.selectedStudent = null;
    this.editing = false;
  }

  private emptyStudent(): Omit<Student, 'id'> {
    return {
      admissionNo: '', name: '', status: 'Active', entrySemester: 'S1', branch: 'Automobile Engineering',
      quota: '', admissionRoute: '', entryType: 'Regular', gender: '', dob: '', phone: '', admissionDate: '',
      guardian: '', guardianPhone: '', address: '', remarks: '', roll: ''
    };
  }
}
