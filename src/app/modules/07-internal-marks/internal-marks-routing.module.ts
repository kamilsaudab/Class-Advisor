import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InternalMarksComponent } from './internal-marks.component';
const routes: Routes = [{ path: '', component: InternalMarksComponent }];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class InternalMarksRoutingModule {}
