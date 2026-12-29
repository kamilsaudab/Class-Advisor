import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentReportComponent } from './student-report.component';
import { StudentReportRoutingModule } from './student-report-routing.module';

@NgModule({ declarations: [StudentReportComponent], imports: [CommonModule, StudentReportRoutingModule] })
export class StudentReportModule {}
