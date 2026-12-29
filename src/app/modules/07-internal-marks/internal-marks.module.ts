import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InternalMarksComponent } from './internal-marks.component';
import { InternalMarksRoutingModule } from './internal-marks-routing.module';

@NgModule({ declarations: [InternalMarksComponent], imports: [CommonModule, InternalMarksRoutingModule] })
export class InternalMarksModule {}
