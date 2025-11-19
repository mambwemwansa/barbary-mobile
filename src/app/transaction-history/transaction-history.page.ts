import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { TransactionService } from '../../providers/transaction.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';

@Component({
  selector: 'app-transaction-history',
  templateUrl: './transaction-history.page.html',
  styleUrls: ['./transaction-history.page.scss'],
})
export class TransactionHistoryPage implements OnInit {

  user_id: any;
  transactions: any = [];

  constructor(private popupNotificationsService: PopupNotificationsService, private transactionService: TransactionService, public location: Location) { }

  ngOnInit() {
    this.getDataFromLocalStorage();
    this.popupNotificationsService.startLoader();
  }

  ionViewWillEnter() {
    this.getTransactions();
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

  /* Routes & navigations ends */

  // Get transactions
  getTransactions() {
    this.transactionService.getUserTransactions(this.user_id)
    .then((res: any) => {
      this.transactions = res;
      console.log(res)
      this.popupNotificationsService.stopLoader();
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

}
