import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { PaymentService } from '../../providers/payment.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';

@Component({
  selector: 'app-manage-bank-cards',
  templateUrl: './manage-bank-cards.page.html',
  styleUrls: ['./manage-bank-cards.page.scss'],
})
export class ManageBankCardsPage implements OnInit {

  banks: any = [];
  cards: any = [];
  user_id: any;

  constructor(private popupNotificationsService: PopupNotificationsService, private paymentService: PaymentService, public router: Router, public alertController: AlertController, public location: Location) { }

  ngOnInit() {
    this.getDataFromLocalStorage();
    this.popupNotificationsService.startLoader();
  }

  ionViewWillEnter() {
    this.getBanks();
  }

  // Get stored data from local storage
  getDataFromLocalStorage() {
    this.user_id = localStorage.getItem('user_id');
  }

  /* Routes & navigations starts */

  // Go back
  goBack() {
    this.location.back();
  }

  // Add bank accounts
  addBank() {
    if (this.banks.length >= 3) {
      return this.popupNotificationsService.presentToast('You can only link a maximum of 3 bank accounts! Contact customer care for more information');      
    }
    this.router.navigate(['/add-bank-account'])
  }

  // Add cards
  addCard() {
    if (this.cards.length >= 3) {
      return this.popupNotificationsService.presentToast('You can only link a maximum of 3 cards! Contact customer care for more information');      
    }
    this.router.navigate(['/add-card'])
  }

  /* Routes & navigations ends */

  // Get all user banks
  getBanks() {
    this.paymentService.getUserBankAccounts(this.user_id)
    .then((res: any) => {
      this.banks = res;
      this.getCards();
      console.log(res)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Get all user cards
  getCards() {
    this.paymentService.getUserCards(this.user_id)
    .then((res: any) => {
      this.cards = res;
      console.log(res)
      this.popupNotificationsService.stopLoader();
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Set default card
  setDefaultCard(card_id) {
    this.popupNotificationsService.startLoader();
    this.paymentService.setDefaultCard(this.user_id, card_id)
    .then((res: any) => {
      this.popupNotificationsService.stopLoader();
      console.log(res)
      this.ionViewWillEnter();
      this.popupNotificationsService.presentToast('Your default card has been changed successfully!');      
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Set default bank
  setDefaultBank(bank_id) {
    this.popupNotificationsService.startLoader();
    this.paymentService.setDefaultBankAccount(this.user_id, bank_id)
    .then((res: any) => {
      this.popupNotificationsService.stopLoader();
      console.log(res)
      this.ionViewWillEnter();
      this.popupNotificationsService.presentToast('Your default bank account has been changed successfully!');      
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Add bank or card
  async addBankOrCard() {
    const alert = await this.alertController.create({
      header: 'What would you like to add?',
      message: 'You must link a bank account and card before your loan can be disbursed',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'red',
        }, 
        {
          text: 'Add Bank Account',
          handler: () => {
            this.addBank();
          }
        }, 
        {
          text: 'Add Card',
          handler: () => {
            this.addCard();
          }
        }
      ]
    });
    await alert.present();
  }

  // Change default bank or card
  async changeDefaultBankOrCard(type, id) {
    const alert = await this.alertController.create({
      header: 'Are you sure you want to make this ' + type + ' your default?',
      message: '(This would be used for your transactions)',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'red',
        }, 
        {
          text: 'Yes',
          handler: () => {
            if (type === 'card') {
              return this.setDefaultCard(id);
            }
            if (type === 'bank') {
              return this.setDefaultBank(id);
            }
          }
        }
      ]
    });
    await alert.present();
  }

}
