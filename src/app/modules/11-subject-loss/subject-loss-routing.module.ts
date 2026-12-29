import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubjectLossComponent } from './subject-loss.component';
const routes: Routes = [{ path: '', component: SubjectLossComponent }];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class SubjectLossRoutingModule {}
