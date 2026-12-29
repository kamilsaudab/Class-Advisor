import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ExternalMarksComponent } from './external-marks.component';
const routes: Routes = [{ path: '', component: ExternalMarksComponent }];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class ExternalMarksRoutingModule {}
