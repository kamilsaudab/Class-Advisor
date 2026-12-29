import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BacklogsComponent } from './backlogs.component';
const routes: Routes = [{ path: '', component: BacklogsComponent }];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class BacklogsRoutingModule {}
