import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { StorageService } from '../../providers/storage.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.page.html',
  styleUrls: ['./notifications.page.scss'],
})
export class NotificationsPage implements OnInit {

  notifications: any;

  constructor(private popupNotificationsService: PopupNotificationsService, private storageService: StorageService, public location: Location) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.getNotifications();
  }

  /* Routes and navigation starts */

  // Go back
  goBack() {
    this.location.back();
  }

  /* Routes and navigation ends */

  // Get notifications
  getNotifications() {
    this.storageService.get('notifications')
    .then((res: any) => {
      this.notifications = res;
      console.log(res)
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })   
  }

  // Clear all notifications
  clearNotifications() {
    this.storageService.remove('notifications');
    this.ionViewWillEnter();
  }
}
