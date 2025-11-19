import { Component, OnInit } from '@angular/core';
import { PaymentService } from '../../providers/payment.service';
import { Location } from '@angular/common';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';
import { todayMonth, todayYear } from '../../providers/system.constants';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-card',
  templateUrl: './add-card.page.html',
  styleUrls: ['./add-card.page.scss'],
})
export class AddCardPage implements OnInit {

  card_number: any;
  expire_mm: any;
  expire_yy: any;
  card_pin: any;
  cvv: any;
  bin: any;
  user_id: any;

  constructor(public router: Router, public location: Location, private paymentService: PaymentService, private popupNotificationsService: PopupNotificationsService) { }

  ngOnInit() {
    this.getDataFromLocalStorage();
  }

  /* Routes & navigations starts */

  // Go back
  goBack() {
    this.location.back();
  }

  // Get stored data from local storage
  getDataFromLocalStorage() {
    this.user_id = localStorage.getItem('user_id');
  }

  /* Routes & navigations ends */

  // Verify card details
  verifyCard() {
    console.log(todayMonth(), this.expire_mm, '||', todayYear(), this.expire_yy)
    if (!this.card_number || !this.expire_mm || !this.expire_yy || !this.cvv || !this.card_pin) {
      return this.popupNotificationsService.presentToast('Invalid card details! Try again and make sure to input the correct details');
    }
    // if (this.expire_mm < todayMonth() && this.expire_yy < todayYear() || this.expire_mm > todayMonth() && this.expire_yy < todayYear()) {
    //   return this.popupNotificationsService.presentToast('Card expired! Try a different card');
    // }
    this.resolveCard();
  }

  // Resolve card details
  resolveCard() {
    this.bin = this.card_number.substr(0, 6)
    this.popupNotificationsService.startLoader();
    this.paymentService.checkCardBinWithPaystack(this.bin)
    .then((res: any) => {
      this.addCard(res);
      console.log(res)
      this.popupNotificationsService.stopLoader();
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Add card details
  addCard(data) {
    const postData = {
      user_id: this.user_id,
      card_type: data.card_type,
      card_brand: data.brand,
      bin: data.bin,
      card_number: this.card_number,
      expire_month: this.expire_mm,
      expire_year: this.expire_yy,
      cvv: this.cvv,
      card_pin: this.card_pin,
      bank_code: data.linked_bank_id,
      bank_name: data.bank,
      country_code: data.country_code,
      country_name: data.country_name,
    }
    this.popupNotificationsService.startLoader();
    this.paymentService.addCard(postData)
    .then((res: any) => {
      console.log(res)
      this.makeDefaultCard(res.card_id);
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Make default card
  makeDefaultCard(card_id) {
    this.paymentService.setDefaultCard(this.user_id, card_id)
    .then((res: any) => {
      console.log(res)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast('Card added successfully!');
      this.router.navigate(['/home'], { replaceUrl: true })
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

}
