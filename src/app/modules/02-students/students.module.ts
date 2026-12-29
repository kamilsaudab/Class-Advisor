import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentMasterComponent } from './components/student-master/student-master.component';
import { StudentsRoutingModule } from './students-routing.module';

@NgModule({
  declarations: [StudentMasterComponent],
  imports: [CommonModule, FormsModule, StudentsRoutingModule]
})
export class StudentsModule {}
