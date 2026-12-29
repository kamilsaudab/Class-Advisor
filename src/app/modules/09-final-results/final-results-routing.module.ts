import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FinalResultsComponent } from './final-results.component';
const routes: Routes = [{ path: '', component: FinalResultsComponent }];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class FinalResultsRoutingModule {}
