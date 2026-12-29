import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BacklogsComponent } from './backlogs.component';
import { BacklogsRoutingModule } from './backlogs-routing.module';

@NgModule({ declarations: [BacklogsComponent], imports: [CommonModule, BacklogsRoutingModule] })
export class BacklogsModule {}
