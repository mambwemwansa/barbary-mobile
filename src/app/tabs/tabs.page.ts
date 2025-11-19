import { Component } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { AllServicesPage } from '../all-services/all-services.page';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss']
})
export class TabsPage {

  constructor(private modalController: ModalController) {}

  // Open all services modal
  async openAllServices() {
    const modal = await this.modalController.create({
      component: AllServicesPage,
      componentProps: { },
      swipeToClose: true,
      mode: 'ios',
      backdropDismiss: true,
      animated: true,
      cssClass: 'all-services',
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
  }

}
