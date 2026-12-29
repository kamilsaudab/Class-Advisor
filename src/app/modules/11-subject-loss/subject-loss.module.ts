import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubjectLossComponent } from './subject-loss.component';
import { SubjectLossRoutingModule } from './subject-loss-routing.module';

@NgModule({ declarations: [SubjectLossComponent], imports: [CommonModule, SubjectLossRoutingModule] })
export class SubjectLossModule {}
