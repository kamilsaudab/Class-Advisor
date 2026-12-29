import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AcademicOverviewComponent } from './academic-overview.component';
const routes: Routes = [{ path: '', component: AcademicOverviewComponent }];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class AcademicOverviewRoutingModule {}
