import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WithdrawLoanPageRoutingModule } from './withdraw-loan-routing.module';

import { WithdrawLoanPage } from './withdraw-loan.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WithdrawLoanPageRoutingModule
  ],
  declarations: [WithdrawLoanPage]
})
export class WithdrawLoanPageModule {}
