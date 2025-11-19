import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { PaymentsPage } from '../payments/payments.page';
import { UserService } from '../../providers/user.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';
import { LoanService } from '../../providers/loan.service';

@Component({
  selector: 'app-loan-details',
  templateUrl: './loan-details.page.html',
  styleUrls: ['./loan-details.page.scss'],
})
export class LoanDetailsPage implements OnInit {

  status = 'pending';
  loan: any = {};
  user: any = {};

  constructor(private loanService: LoanService, private modalController: ModalController, private popupNotificationsService: PopupNotificationsService, private userService: UserService, private route: ActivatedRoute, public router: Router, public location: Location) {
      // Get params from route
      this.route.queryParams.subscribe(params => {
        if (this.router.getCurrentNavigation().extras.state) {
          this.loan = this.router.getCurrentNavigation().extras.state.loan;
        } 
      });
   }

  ngOnInit() {
    console.log(this.loan)
  }

  ionViewWillEnter() {
    
  }

  /* Routes & navigations starts */

  // Go back
  goBack() {
    this.location.back();
  }

  // Go home
  goHome() {
    this.router.navigate(['/home'], { replaceUrl: true })
  }

  /* Routes & navigations ends */

  // Make payments
  payNow(amount) {
    return this.getCompleteProfile('Loan Repayment', amount)
  }

  // Get complete profile
  getCompleteProfile(action, amount) {
    this.popupNotificationsService.startLoader();
    this.userService.getUserProfile(this.loan.user_id)
    .then((res: any) => {
      this.user = res;
      this.proceedToPayment(action, amount);
      this.popupNotificationsService.stopLoader();
      console.log(res)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Proceed to payment
  async proceedToPayment(action, amount) {
    const modal = await this.modalController.create({
      component: PaymentsPage,
      componentProps: {
        'full_name': this.user.user.first_name + ' ' + this.user.user.last_name,
        'user_id': this.loan.user_id,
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
      return this.updateLoan();
    }
    if (data.status === false) {
        return this.popupNotificationsService.showPopupNotification(null, 'FAILED', data.error, 'assets/svg/cancel.svg');
    }
  }

  // Clear loan
  updateLoan() {
    const postData = {
      loan_id: this.loan.loan_id,
    }
    this.loanService.clearLoan(postData)
    .then((res: any) => {
      this.popupNotificationsService.showPopupNotification(null, 'SUCCESSFUL', 'Transaction was successful', 'assets/svg/success.svg');
      return this.goHome();
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

}
