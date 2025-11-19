import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { PaymentService } from '../../providers/payment.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';
import { UserService } from '../../providers/user.service';


@Component({
  selector: 'app-add-bank-account',
  templateUrl: './add-bank-account.page.html',
  styleUrls: ['./add-bank-account.page.scss'],
})
export class AddBankAccountPage implements OnInit {

  banksHeader = {
    header: 'Banks',
    subHeader: 'Select from the available banks'
  };
  user_id: any;
  user: any = {};
  country_shortcode: any;
  bank: any;
  banks: any = [];
  account_number: any;
  account_name: any;
  showSpinner: any = false;

  constructor(private userService: UserService, private popupNotificationsService: PopupNotificationsService, private paymentService: PaymentService, public location: Location) { }

  ngOnInit() {
    this.getDataFromLocalStorage();
    this.popupNotificationsService.startLoader();
  }

  ionViewDidEnter() {
    const ionSelects = document.querySelectorAll('ion-select');
    ionSelects.forEach((sel) => {
      sel.shadowRoot.querySelectorAll('.select-icon-inner')
        .forEach((elem) => {
          elem.setAttribute('style', 'display: none;');
        });
    });
  }

  ionViewWillEnter() {
    this.getBanks();
  }

  // Get stored data from local storage
  getDataFromLocalStorage() {
    this.user_id = localStorage.getItem('user_id');
    this.country_shortcode = localStorage.getItem('country_shortcode');
    console.log(this.country_shortcode)
  }

  /* Routes & navigations starts */

  // Go back
  goBack() {
    this.location.back();
  }

  /* Routes & navigations ends */

  // Get banks
  getBanks() {
    this.paymentService.getBanksUsingFlutterwave(this.country_shortcode)
    .then((res: any) => {
      this.banks = res;
      console.log(res)
      this.getCompleteProfile();
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    })
  }

  // Resolve account
  resolveAccount() {
    console.log(this.bank, this.account_number, this.account_name)
    this.showSpinner = true;
    this.paymentService.getBankAccountDetailsWithFlutterwave(this.account_number, this.bank.bank_code)
    .then((res: any) => {
      this.account_name = res.data.account_name;
      this.account_number = res.data.account_number;
      this.showSpinner = false;
      console.log(res)
    })
    .catch(err => {
      this.account_name = null;
      this.showSpinner = false;
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    })
  }

  // Get complete profile
  getCompleteProfile() {
    this.userService.getUserProfile(this.user_id)
    .then((res: any) => {
      this.user = res;
      console.log(res)
      this.popupNotificationsService.stopLoader();
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Verify bank details
  verifyBank() {
    if (!this.bank) {
      return this.popupNotificationsService.presentToast('Please select a bank!');
    }
    if (!this.account_name || !this.account_number) {
      return this.popupNotificationsService.presentToast('Invalid bank details! Try again');
    }
    this.addBank();
  }

  // Add bank details
  addBank() {
    const postData = {
      user_id: this.user_id,
      bank_code: this.bank.bank_code,
      bank_name: this.bank.bank_name,
      bvn: this.user.profile.bvn,
      country: this.user.user.country,
      country_currency_short: this.user.profile.country_currency_short,
      country_currency_symbol: this.user.profile.country_currency_symbol,
      country_currency_full: this.user.profile.country_currency_full,
      account_number: this.account_number,
      account_name: this.account_name,
    }
    this.popupNotificationsService.startLoader();
    this.paymentService.addBankAccount(postData)
    .then((res: any) => {
      console.log(res)
      this.makeDefaultBank(res.bank_id)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Make default bank
  makeDefaultBank(bank_id) {
    this.paymentService.setDefaultBankAccount(this.user_id, bank_id)
    .then((res: any) => {
      console.log(res)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast('Bank account added successfully!');
      this.goBack();
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

}
