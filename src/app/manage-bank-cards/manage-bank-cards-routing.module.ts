import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ManageBankCardsPage } from './manage-bank-cards.page';

const routes: Routes = [
  {
    path: '',
    component: ManageBankCardsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ManageBankCardsPageRoutingModule {}
