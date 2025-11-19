import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BvnValidationPageRoutingModule } from './bvn-validation-routing.module';

import { BvnValidationPage } from './bvn-validation.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BvnValidationPageRoutingModule
  ],
  declarations: [BvnValidationPage]
})
export class BvnValidationPageModule {}
