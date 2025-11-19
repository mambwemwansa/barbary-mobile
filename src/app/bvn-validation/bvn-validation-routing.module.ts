import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BvnValidationPage } from './bvn-validation.page';

const routes: Routes = [
  {
    path: '',
    component: BvnValidationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BvnValidationPageRoutingModule {}
