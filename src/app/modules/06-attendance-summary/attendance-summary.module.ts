import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AttendanceSummaryComponent } from './attendance-summary.component';
import { AttendanceSummaryRoutingModule } from './attendance-summary-routing.module';

@NgModule({ declarations: [AttendanceSummaryComponent], imports: [CommonModule, AttendanceSummaryRoutingModule] })
export class AttendanceSummaryModule {}
