import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { ModalController, AlertController } from '@ionic/angular';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';
import { LoanService } from '../../providers/loan.service';
import { PaymentService } from '../../providers/payment.service';
import { TransactionService } from '../../providers/transaction.service';
import { PaymentsPage } from '../payments/payments.page';
import { UserService } from '../../providers/user.service';
import { SplashScreen } from '@capacitor/splash-screen';
import * as moment from 'moment';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {

  loanSlideOpts = {
    initialSlide: 0,
  };
  cardSlideOpts = {
    initialSlide: 0,
    width: 170,
    spaceBetween: -15,
  }
  user_id: any;
  loan_limits: any = {};
  pending_loans: any = [];
  loan_rates: any = [];
  transactions: any = [];
  bank: any = {};
  user: any = {};
  due_date: any;
  due_date_str: any;
  due_date_dd: any;
  due_date_mm: any;
  due_date_yyyy: any;
  cards: any = [];

  constructor(private userService: UserService, public alertController: AlertController, private transactionService: TransactionService, private popupNotificationsService: PopupNotificationsService, private paymentService: PaymentService, private loanService: LoanService, private modalController: ModalController, private router: Router) {
    
  }

  ngOnInit() {
    SplashScreen.hide();
    this.getDataFromLocalStorage();
    this.popupNotificationsService.startLoader();
  }

  ionViewWillEnter() {
    this.getLimits();
  }

  // Get stored data from local storage
  getDataFromLocalStorage() {
    this.user_id = localStorage.getItem('user_id');
    console.log(this.user_id)
  }

  // Refresh page
  doRefresh(event) {
   this.ionViewWillEnter();
    setTimeout(() => {
      event.target.complete();
    });
  }

  /* Routes and navigation starts */

  // Go to loan details
  goToLoanDetails(item) {
    var navigationExtras: NavigationExtras = { state: { loan: item } };
    this.router.navigate(['/loan-details'], navigationExtras)
  }

  // Go to profile
  goToProfile() {
    this.router.navigate(['/my-profile'])
  }

  // Go to transaction history
  goToTransactionHistory() {
    this.router.navigate(['/transaction-history'])
  }

  // Go to add card
  goToAddCard() {
    this.router.navigate(['/add-card'])
  }

  // Go to add bank account
  goToAddBankAccount() {
    this.router.navigate(['/add-bank-account'])
  }

  // Go to withdraw loan
  goToWithdrawLoan(loan_limits, loan) {
    if (!this.bank.bank_code || !this.bank.bank_name || !this.bank.account_number) {
      this.popupNotificationsService.presentToast('Please link a bank account to be able to receive your loans!');
      return this.goToAddBankAccount();
    }
    if (this.cards.length === 0) {
      this.popupNotificationsService.presentToast('Please link a debit/credit card!');
      return this.goToAddCard();
    }
    // if (loan.max_amount === 0) {
    //   return this.popupNotificationsService.presentToast('Oops! You do not qualify for this type of loan at the moment, Keep your acount active and we would notify you once available');
    // }
    // if (this.pending_loans.length > 0) {
    //   return this.popupNotificationsService.presentToast('You already have an outstanding loan! Make repayments and try again');
    // }
    var navigationExtras: NavigationExtras = { state: { loan_limits: loan_limits, loan: loan, bank: this.bank, user: this.user } };
    this.router.navigate(['/withdraw-loan'], navigationExtras)
  }

  // Go to notifications
  goToNotifications() {
    this.router.navigate(['/notifications'])
  }

  /* Routes and navigation ends */

  // Add rates
  addRates(loan_limits, loan) {
    var rate = this.loan_rates.find(item => {
      return item.loan_name === loan.name;
    })
    if (rate) {
      loan_limits.rate = rate;
      loan.rate = rate;
      return this.goToWithdrawLoan(loan_limits, loan)
    }
    return this.popupNotificationsService.presentToast('Snap! Loan services are not available to you at the moment! Please contact customer care');
  }

  // Get loan limits
  getLimits() {
    this.loanService.getLoanLimits(this.user_id)
    .then((res: any) => {
      this.loan_limits = res;
      this.getRates();
      console.log(this.loan_limits)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Get loan rates
  getRates() {
    this.loanService.getLoanRates()
    .then((res: any) => {
      this.loan_rates = res;
      this.getDefaultBank();
      console.log(res)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Get default bank
  getDefaultBank() {
    this.paymentService.getDefaultBankAccount(this.user_id)
    .then((res: any) => {
      this.bank = res;
      this.getCards();
    })
    .catch(err => {
      this.getCards();
    }) 
  }

  // Get all user cards
  getCards() {
    this.paymentService.getUserCards(this.user_id)
    .then((res: any) => {
      this.cards = res;
      this.getTransactions();
      console.log(res)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Get transactions
  getTransactions() {
    this.transactionService.getUserTransactions(this.user_id)
    .then((res: any) => {
      this.transactions = res;
      this.getPendingLoans();
      console.log(res)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Get pending loans
  getPendingLoans() {
    this.loanService.getPendingLoans(this.user_id)
    .then((res: any) => {
      this.pending_loans = res;
      this.getCompleteProfile();
      console.log(res)
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Get complete profile
  getCompleteProfile() {
    this.userService.getUserProfile(this.user_id)
    .then((res: any) => {
      this.user = res;
      this.popupNotificationsService.stopLoader();
      console.log(res)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Extend due date
  async extendDueDate(loan) {
    console.log(loan)
    const alert = await this.alertController.create({
      header: 'Extend loan due date by 7 days',
      message: 'You are required to pay the sum of ' + loan.country_currency_symbol + loan.interest + ' for your loan to be extended.',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        }, 
        {
          text: 'Proceed',
          handler: () => {
            return this.proceedToPayment(loan.loan_id, 'Loan Extension', loan.interest, loan)
          }
        }
      ]
    });
    await alert.present();    
  }

  // Proceed to payment
  async proceedToPayment(loan_id, action, amount, loan) {
    console.log(this.user)
    const modal = await this.modalController.create({
      component: PaymentsPage,
      componentProps: {
        'full_name': this.user.user.first_name + ' ' + this.user.user.last_name,
        'user_id': this.user_id,
        'email': this.user.user.email,
        'amount': amount,
        'action_type': action,
        'country_currency_short': this.user.profile.country_currency_short,
      },
      swipeToClose: true,
      mode: 'ios',
      backdropDismiss: true,
      animated: true,
      cssClass: 'payments',
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data.status === true) {
        this.updateLoan(loan_id, loan)
    }
    if (data.status === false) {
      return this.popupNotificationsService.showPopupNotification(null, 'FAILED', data.error, 'assets/svg/cancel.svg');
    }
  }

  // Update loan
  updateLoan(loan_id, loan) {
    const postData = {
      loan_id: loan_id,
      end_date: moment(loan.end_date, 'DD/MM/YYYY').add(7, 'days').format('DD/MM/YYYY'),
      end_date_str: moment(loan.end_date_str).add(7, 'days').format(),
      end_date_dd: moment(loan.end_date_dd, 'DD').add(7, 'days').format('DD'),
      end_date_mm: moment(loan.end_date_mm, 'MM').add(7, 'days').format('MM'),
      end_date_yyyy: moment(loan.end_date_yyyy, 'YYYY').add(7, 'days').format('YYYY'),
      status_message: 'Loan duration was extended by 7 days',
    }
    this.loanService.extendLoan(postData)
    .then((res: any) => {
      this.ionViewWillEnter();
      this.popupNotificationsService.showPopupNotification(null, 'SUCCESSFUL', 'Transaction was successful', 'assets/svg/success.svg');
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Unavailable toast
  unavailable() {
    this.popupNotificationsService.presentToast('This feature is unavailable! Contact developer');
  }

  // Check if card is linked
  isCardLinked() {
    if (this.cards.length === 0) {
      this.popupNotificationsService.presentToast('Please link a debit/credit card!');
      return this.goToAddCard();
    }
  }

}
