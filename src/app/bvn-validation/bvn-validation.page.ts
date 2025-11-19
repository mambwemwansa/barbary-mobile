import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { ModalController } from '@ionic/angular';
import { VerifyOtpPage } from '../verify-otp/verify-otp.page';
import { PaymentService } from '../../providers/payment.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';
import { UserService } from '../../providers/user.service';
import { SystemService } from '../../providers/system.service';
import { SplashScreen } from '@capacitor/splash-screen';


@Component({
  selector: 'app-bvn-validation',
  templateUrl: './bvn-validation.page.html',
  styleUrls: ['./bvn-validation.page.scss'],
})
export class BvnValidationPage implements OnInit {

  banksHeader = {
    header: 'Banks',
    subHeader: 'Select from the available banks'
  };
  user_id: any;
  user: any = {};
  country_shortcode: any;
  bank: any = {};
  banks: any = [];
  account_number: any;
  account_name: any;
  showSpinner: any = false;
  bvn: any;
  first_name: any;
  last_name: any;
  middle_name: any;
  date_of_birth: any;
  phone: any;
  gender: any;

  constructor(private systemService: SystemService, private userService: UserService, private popupNotificationsService: PopupNotificationsService, private paymentService: PaymentService, private modalController: ModalController, public router: Router, public location: Location) { }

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
    SplashScreen.hide();
  }

  // Get stored data from local storage
  getDataFromLocalStorage() {
    this.user_id = localStorage.getItem('user_id');
    this.country_shortcode = localStorage.getItem('country_shortcode');
    console.log(this.country_shortcode)
  }

  /* Routes and navigation starts */

  // Go back
  goBack() {
    this.location.back();
  }

  // Go home
  goHome() {
    this.router.navigate(['/home'])
  }

  /* Routes and navigation ends */

  // Get banks
  getBanks() {
    this.paymentService.getBanksUsingFlutterwave(this.country_shortcode)
    .then((res: any) => {
      this.banks = res;
      this.getDefaultBank();
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    })
  }

  // Get default bank
  getDefaultBank() {
    this.paymentService.getDefaultBankAccount(this.user_id)
    .then((res: any) => {
      console.log(res)
      this.bank = res;
      this.account_number = res.account_number;
      this.account_name = res.account_name;
      this.getCompleteProfile();
    })
    .catch(err => {
      this.getCompleteProfile();
    }) 
  }

  // Get complete profile
  getCompleteProfile() {
    this.userService.getUserProfile(this.user_id)
    .then((res: any) => {
      this.user = res;
      this.first_name = res.user.first_name;
      this.last_name = res.user.last_name;
      this.middle_name = res.user.middle_name;
      this.date_of_birth = res.profile.date_of_birth;
      this.gender = res.profile.gender;
      this.phone = res.user.phone;
      console.log(res)
      this.popupNotificationsService.stopLoader();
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

  // Verify account
  proceed() {
    if (!this.bvn) {
      return this.popupNotificationsService.presentToast('Please enter your bvn!');
    }
    if (!this.first_name || !this.last_name || !this.date_of_birth || !this.gender || !this.phone) {
      return this.popupNotificationsService.presentToast('All fields are required!');
    }
    // if (!this.account_number || !this.bank) {
    //   return this.popupNotificationsService.presentToast('Invalid bank details! Try again');
    // }
    return this.addBank();
  }

  // Check if bvn already exists
  checkBvnExists() {
    this.popupNotificationsService.startLoader();
    this.userService.checkIfBvnExists(this.bvn)
    .then((res: any) => {
      this.verifyBvn();
      console.log(res)
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Verify bvn
  verifyBvn() {
    const postData = {
      bvn: this.bvn,
      account_number: this.account_number,
      bank_code: this.bank.bank_code,
      first_name: this.first_name,
      last_name: this.last_name,
      middle_name: this.middle_name,
    }
    this.paymentService.resolveBvn(postData)
    .then((res: any) => {
      this.validateBvnDetails(res);
      console.log(res);
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Validate bvn details
  validateBvnDetails(bvn) {
    if (bvn.is_blacklisted === true) {
      this.popupNotificationsService.stopLoader();
      return this.popupNotificationsService.presentToast('Snap! Your bvn has been blacklisted, try a different one');
    }
    if (bvn.first_name === true && bvn.last_name === true && bvn.account_number === true) {
      return this.addBank();
    } else {
      this.popupNotificationsService.stopLoader();
      return this.popupNotificationsService.presentToast('Information submitted does not match your bvn records! Please check, make sure to fill the correct information and try again');
    }
    if (bvn.account_number !== true) {
      this.popupNotificationsService.stopLoader();
      return this.popupNotificationsService.presentToast('Bank account does not match your bvn records! Please use the bank linked to your bvn');
    }
  }

  // Add bank details
  addBank() {
    const postData = {
      user_id: this.user_id,
      bank_code: this.bank.bank_code,
      bank_name: this.bank.bank_name,
      bvn: this.bvn,
      country: this.user.user.country,
      country_currency_short: this.user.profile.country_currency_short,
      country_currency_symbol: this.user.profile.country_currency_symbol,
      country_currency_full: this.user.profile.country_currency_full,
      account_number: this.account_number,
      account_name: this.account_name,
    }
    this.paymentService.addBankAccount(postData)
    .then((res: any) => {
      this.makeDefaultBank(res.bank_id)
      console.log(res)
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
      this.updateProfile();
      console.log(res)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Update profile
  updateProfile() {
    const postData = {
      bvn: this.bvn,
      first_name: this.first_name,
      last_name: this.last_name,
      middle_name: this.middle_name,
      date_of_birth: this.date_of_birth,
      gender: this.gender,
      phone: this.phone,
    }
    console.log(postData)
    this.userService.updateUserProfile(this.user_id, postData)
    .then((res: any) => {
      this.updateUserPhone();
      //this.sendOTPVerification(res.user.country_code, res.user.phone)
      console.log(res)
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Send OTP verification
  sendOTPVerification(country_code, phone) {
    const postData = {
      CountryCode: country_code,
      From: 'LoanApp',
      To: phone,
    }
    this.systemService.requestVerificationCode(postData)
    .then((res: any) => {
      this.popupNotificationsService.stopLoader();
      this.openVerifyOtp(country_code, phone, res.message)
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Open verify OTP modal
  async openVerifyOtp(country_code, phone, otp_code) {
    const modal = await this.modalController.create({
      component: VerifyOtpPage,
      componentProps: { 
        'country_code': country_code,
        'otp_code': otp_code,
        'phone': phone,
      },
      swipeToClose: true,
      mode: 'ios',
      backdropDismiss: true,
      animated: true,
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data !== undefined) {
      if (data.status === true) {
        this.popupNotificationsService.presentToast('Verification successful!');      
        return this.updateUserPhone();
      }
    }
  }

  // Update user phone
  updateUserPhone() {
    const postData = {
      phone: this.phone,
      phone_verified: true,
      last_verified_phone: this.phone,
    }
    console.log(postData)
    this.popupNotificationsService.startLoader();
    this.userService.updateUserProfile(this.user_id, postData)
    .then((res: any) => {
      console.log(res)
      this.popupNotificationsService.stopLoader();
      this.goHome();
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

}
