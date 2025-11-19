import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Router, NavigationExtras } from '@angular/router';
import { LoanService } from '../../providers/loan.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';

@Component({
  selector: 'app-loan-history',
  templateUrl: './loan-history.page.html',
  styleUrls: ['./loan-history.page.scss'],
})
export class LoanHistoryPage implements OnInit {

  loans: any = [];
  user_id: any;

  constructor(private router: Router, private popupNotificationsService: PopupNotificationsService, private loanService: LoanService, public location: Location) { }

  ngOnInit() {
    this.getDataFromLocalStorage();
    this.popupNotificationsService.startLoader();
  }

  ionViewWillEnter() {
    this.getLoans();
  }

  // Get stored data from local storage
  getDataFromLocalStorage() {
    this.user_id = localStorage.getItem('user_id');
    console.log(this.user_id)
  }

  /* Routes & navigations starts */

  // Go back
  goBack() {
    this.location.back();
  }

  // Go to loan details
  goToLoanDetails(item) {
    var navigationExtras: NavigationExtras = { state: { loan: item } };
    this.router.navigate(['/loan-details'], navigationExtras)
  }

  /* Routes & navigations ends */

  getLoans() {
    this.loanService.getAllLoans(this.user_id)
    .then((res: any) => {
      this.loans = res;
      console.log(res)
      this.popupNotificationsService.stopLoader();
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }
}
