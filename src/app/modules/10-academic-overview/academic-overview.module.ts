import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AcademicOverviewComponent } from './academic-overview.component';
import { AcademicOverviewRoutingModule } from './academic-overview-routing.module';

@NgModule({ declarations: [AcademicOverviewComponent], imports: [CommonModule, AcademicOverviewRoutingModule] })
export class AcademicOverviewModule {}
