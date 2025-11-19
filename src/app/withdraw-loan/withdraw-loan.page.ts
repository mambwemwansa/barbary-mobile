import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';
import * as moment from 'moment';
import { LoanService } from '../../providers/loan.service';
import { NotificationsService } from '../../providers/notifications.service';
import { PermissionsService } from '../../providers/permissions.service';
import { SystemService } from '../../providers/system.service';
import { ModalController } from '@ionic/angular';
import { VerifyOtpPage } from '../verify-otp/verify-otp.page';

@Component({
  selector: 'app-withdraw-loan',
  templateUrl: './withdraw-loan.page.html',
  styleUrls: ['./withdraw-loan.page.scss'],
})
export class WithdrawLoanPage implements OnInit {
  
  loanPurposeHeader = {
    header: 'Loan Purpose',
    subHeader: 'Select from the available options'
  };
  user: any = {};
  interest: any;
  total_amount: any;
  amount: any;
  loan: any = {};
  due_date: any;
  due_date_str: any;
  due_date_dd: any;
  due_date_mm: any;
  due_date_yyyy: any;
  loan_limits: any = {};
  user_id: any;
  purpose: any;
  bank: any = {};
  start_date: any;
  start_date_str: any;
  start_date_dd: any;
  start_date_mm: any;
  start_date_yyyy: any;
  loan_duration: any = {};
  loan_purpose = [
    {
      name: 'Business'
    },
    {
      name: 'Emergency'
    },
    {
      name: 'Shopping'
    },
    {
      name: 'Travel'
    },
    {
      name: 'Health'
    }
  ]

  constructor(private modalController: ModalController, private systemService: SystemService, private permissionsService: PermissionsService, private notificationsService: NotificationsService, private loanService: LoanService, private popupNotificationsService: PopupNotificationsService, private route: ActivatedRoute, public location: Location, public router: Router) {
      // Get params from route
      this.route.queryParams.subscribe(params => {
        if (this.router.getCurrentNavigation().extras.state) {
          this.user = this.router.getCurrentNavigation().extras.state.user;
          this.loan_limits = this.router.getCurrentNavigation().extras.state.loan_limits;
          this.loan = this.router.getCurrentNavigation().extras.state.loan;
          this.bank = this.router.getCurrentNavigation().extras.state.bank;
          this.amount = this.loan.max_amount;
        } 
      });
   }

   ngOnInit() {
    this.getDataFromLocalStorage();
  }

  ionViewWillEnter() {
    this.calculateTotal();
    console.log(this.loan_limits, this.loan)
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

  // Go to manage banks and cards
  goToManageBanks() {
    this.router.navigate(['/manage-bank-cards'], { replaceUrl: true })
  }

  // Go to successful
  goToSuccess() {
    this.router.navigate(['/successful'], { replaceUrl: true })
  }

  // Go to failed
  goToFailed() {
    this.router.navigate(['/failed'], { replaceUrl: true })
  }

  /* Routes & navigations ends */

  // Select loan duration
  selectDuration(item, status: boolean) {
    if (item) {
      this.loan_duration = item;
      this.loan_duration.selected = status;
      this.setDates();
      this.calculateTotal();
      console.log(this.due_date)
    } else {
      this.loan_duration = {};
      this.due_date = null;
      this.interest = 0;
      this.total_amount = this.amount;
    }
  }

  // Set dates
  setDates() {
    this.start_date = moment().format('DD/MM/YYYY');
    this.start_date_str = moment().format();
    this.start_date_dd = moment().format('DD');
    this.start_date_mm = moment().format('MM');
    this.start_date_yyyy = moment().format('YYYY');
    this.due_date = moment().add(this.loan_duration.period, 'days').format('DD/MM/YYYY');
    this.due_date_str = moment().add(this.loan_duration.period, 'days').format();
    this.due_date_dd = moment().add(this.loan_duration.period, 'days').format('DD');
    this.due_date_mm = moment().add(this.loan_duration.period, 'days').format('MM');
    this.due_date_yyyy = moment().add(this.loan_duration.period, 'days').format('YYYY');
  }

  // Calculate total
  calculateTotal() {
    var rate = parseFloat(this.loan.rate.loan_rate);
    var duration = Number(this.loan_duration.period) || 0;
    this.interest = (rate / 100 * this.amount) * duration;
    this.total_amount = this.interest + this.amount;
    console.log(this.interest, this.total_amount)
  }

  // Withdraw loan
  withdrawLoan() {
    // if (this.amount < this.loan.min_amount) {
    //   return this.popupNotificationsService.presentToast('Your minimum loan amount is ' + this.loan_limits.country_currency_symbol + this.loan.min_amount + '! Please adjust to this amount')
    // }
    // if (this.amount > this.loan.max_amount) {
    //   return this.popupNotificationsService.presentToast('Your loan limit is ' + this.loan_limits.country_currency_symbol + this.loan.max_amount + '! Please adjust to this amount')
    // }
    if (!this.loan_duration.period) {
      return this.popupNotificationsService.presentToast('Please select a duration!')
    }
    if (!this.purpose) {
      return this.popupNotificationsService.presentToast('Please select a purpose for your loan!')
    }
    const loan_log_id = Math.floor(1000 + Math.random() * 9000 * Date.now()).toString();
    // this.verifyPermissions(this.user_id, loan_log_id, (status) => {
    //   if (status) {
    //     return this.sendOTPVerification(loan_log_id, this.user.user.country_code, this.user.user.phone)
    //   }
    // })
    this.sendLoanRequest(loan_log_id);
  }

  // Send loan request
  sendLoanRequest(loan_log_id) {
    const postData = {
      user_id: this.user_id,
      loan_log_id: loan_log_id,
      amount: this.amount,
      interest: this.interest,
      total: this.total_amount,
      duration: this.loan_duration.duration,
      period: this.loan_duration.period,
      type: this.loan.name,
      purpose: this.purpose,
      start_date: this.start_date,
      start_date_str: this.start_date_str,
      start_date_dd: this.start_date_dd,
      start_date_mm: this.start_date_mm,
      start_date_yyyy: this.start_date_yyyy,
      country_currency_symbol: this.bank.country_currency_symbol,
      country_currency_short: this.bank.country_currency_short,
      country_currency_full: this.bank.country_currency_full,
      end_date: this.due_date,
      end_date_str: this.due_date_str,
      end_date_dd: this.due_date_dd,
      end_date_mm: this.due_date_mm,
      end_date_yyyy: this.due_date_yyyy,
      disbursement: this.bank,
      status_message: 'Loan is pending approval'
    }
    console.log(postData)
    this.popupNotificationsService.startLoader();
    this.loanService.createLoanRequest(postData)
    .then((res: any) => {
      this.goToSuccess();
      //this.notificationsService.storeLoanRequestNotification(res);
      this.popupNotificationsService.stopLoader();
      console.log(res)
    })
    .catch(err => {
      this.goToFailed();
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
      console.log(err)
    })
  }

  // Verify permissions
  verifyPermissions(user_id, loan_id, status) {
    this.popupNotificationsService.startLoader();
    this.getContacts(user_id, loan_id, (result) => {
      if (result) {
        status(true);
      }
    })
    
  }

  // Send OTP verification
  sendOTPVerification(loan_log_id, country_code, phone) {
    const postData = {
      CountryCode: country_code,
      From: 'LoanApp',
      To: phone,
    }
    this.systemService.requestVerificationCode(postData)
    .then((res: any) => {
      this.popupNotificationsService.stopLoader();
      this.openVerifyOtp(loan_log_id, country_code, phone, res.message)
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Open verify OTP modal
  async openVerifyOtp(loan_log_id, country_code, phone, otp_code) {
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
        return this.sendLoanRequest(loan_log_id);
      }
    }
  }

  /* Required permissions starts */

  // Get contacts
  getContacts(user_id, loan_id, status) {
    this.permissionsService.getContacts(user_id, loan_id, (reject, resolve) => {
      if (reject) {
        this.popupNotificationsService.stopLoader();
        this.popupNotificationsService.presentToast(reject.message);
      }
      if (resolve) {
        this.getLocation(user_id, loan_id, status);
      }
    })
  }

  // Get location
  getLocation(user_id, loan_id, status) {
    // Get location
    this.permissionsService.getLocation(user_id, loan_id, (reject, resolve) => {
      if (reject) {
        this.popupNotificationsService.stopLoader();
        this.popupNotificationsService.presentToast(reject.message);
      }
      if (resolve) {
        this.getSimInformation(user_id, loan_id, status)
      } 
    })
  }

  // Get sim information
  getSimInformation(user_id, loan_id, status) {
    // Get sim information
    this.permissionsService.requestSimPermission(user_id, loan_id, (reject, resolve) => {
      if (reject) {
        this.popupNotificationsService.stopLoader();
        this.popupNotificationsService.presentToast(reject.message);
      }
      if (resolve) {
        status(true);
      }
    })
  }

  /* Required permissions ends */

}
