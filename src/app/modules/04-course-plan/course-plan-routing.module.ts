import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoursePlanComponent } from './course-plan.component';
const routes: Routes = [{ path: '', component: CoursePlanComponent }];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class CoursePlanRoutingModule {}
