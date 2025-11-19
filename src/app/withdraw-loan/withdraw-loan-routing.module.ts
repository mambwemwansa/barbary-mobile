import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WithdrawLoanPage } from './withdraw-loan.page';

const routes: Routes = [
  {
    path: '',
    component: WithdrawLoanPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WithdrawLoanPageRoutingModule {}
