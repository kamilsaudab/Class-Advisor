import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SystemConfigurationComponent } from './system-configuration.component';
import { SystemConfigurationRoutingModule } from './system-configuration-routing.module';

@NgModule({ declarations: [SystemConfigurationComponent], imports: [CommonModule, SystemConfigurationRoutingModule] })
export class SystemConfigurationModule {}
