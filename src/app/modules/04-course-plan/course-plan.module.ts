import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoursePlanComponent } from './course-plan.component';
import { CoursePlanRoutingModule } from './course-plan-routing.module';

@NgModule({ declarations: [CoursePlanComponent], imports: [CommonModule, CoursePlanRoutingModule] })
export class CoursePlanModule {}
