import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentMasterComponent } from './components/student-master/student-master.component';

const routes: Routes = [{ path: '', component: StudentMasterComponent }];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class StudentsRoutingModule {}
