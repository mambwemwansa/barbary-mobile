import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class NotificationsService {
  
  storage: Storage | null = null;

	constructor(private storageService: StorageService) { }

  // Store loan request notification
  storeLoanRequestNotification(loan) {
    const data = {
      avatar: '',
      title: 'Your loan request was successful',
      body: 'Your loan request of ' + loan.country_currency_symbol + loan.amount + ' has been sent to ' + loan.transfer[0].bank_name + ' (' + loan.transfer[0].account_number.substr(-4) + '). Repay on time to increase your credit limit.'
    }
    this.storageService.get('notifications')
    .then((notifications: any[]) => {
      console.log(notifications)
      if (notifications === null) {
        var notifications = [];
        notifications.push(data);
        this.sendNotification(data);
        this.storageService.set('notifications', notifications);
      } else {
        notifications.push(data);
        this.sendNotification(data);
        this.storageService.set('notifications', notifications);
      }
    })
  }

  // Send notification
  sendNotification(data) {
    // this.localNotifications.schedule({
    //   id: 1,
    //   sound: null,
    //   title: data.title,
    //   text: data.body,
    //   icon: 'https://firebasestorage.googleapis.com/v0/b/trovilo-c8606.appspot.com/o/assets%2Ficon.png?alt=media&token=d4270857-0540-4525-8bc0-9fbecf6d040c'
    // });
  }

}