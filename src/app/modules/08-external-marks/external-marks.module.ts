import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExternalMarksComponent } from './external-marks.component';
import { ExternalMarksRoutingModule } from './external-marks-routing.module';

@NgModule({ declarations: [ExternalMarksComponent], imports: [CommonModule, ExternalMarksRoutingModule] })
export class ExternalMarksModule {}
