import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ManageBankCardsPageRoutingModule } from './manage-bank-cards-routing.module';

import { ManageBankCardsPage } from './manage-bank-cards.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ManageBankCardsPageRoutingModule
  ],
  declarations: [ManageBankCardsPage]
})
export class ManageBankCardsPageModule {}
