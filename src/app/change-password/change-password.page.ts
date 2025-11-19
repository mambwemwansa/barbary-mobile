import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { Location } from '@angular/common';
import { UserService } from '../../providers/user.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.page.html',
  styleUrls: ['./change-password.page.scss'],
})
export class ChangePasswordPage implements OnInit {

  user_id: any;
  password: any;
  confirm_password: any;
  isActiveToggleTextPassword: Boolean = true;
  public toggleTextPassword(): void {
    this.isActiveToggleTextPassword = (this.isActiveToggleTextPassword === true) ? false : true;
  }
  public getType() {
    return this.isActiveToggleTextPassword ? 'password' : 'text';
  }

  constructor(private popupNotificationsService: PopupNotificationsService, private userService: UserService, public location: Location, public alertCtrl: AlertController, public router: Router, private route: ActivatedRoute) { 
    // Get params from route
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.user_id = this.router.getCurrentNavigation().extras.state.user_id;
      } 
    });
  }

  ngOnInit() {

  }

  // Go back
  async goBack() {
    const alert = await this.alertCtrl.create({
      header: 'Are you sure you want to leave?',
      message: 'You have unsaved changes that will be lost if you decide to continue',
      buttons: [
        {
          text: "Cancel",
          role: "cancel",
        },
        {
          text: "Continue",
          handler: () => {
            this.alertCtrl.dismiss();
            this.location.back();
          }
        }
      ]
    });
    await alert.present();
  }

  // Change Password
  changePassword() {
    if (!this.password || !this.confirm_password) {
  		return this.popupNotificationsService.presentToast('All fields are required!');
  	}
  	if (this.password !== this.confirm_password) {
  		return this.popupNotificationsService.presentToast(`Error! Inputs don't match!`);
  	}
    if (+this.password.length < 6) {
       return this.popupNotificationsService.presentToast('Password length must be more that 6 characters!')
    }
  	const postData = {
  			password: this.password
    }
    this.popupNotificationsService.startLoader();
  	this.userService.changePassword(this.user_id, postData)
  	.then((res: any) => {
      this.confirm(res);
  	})
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!')
    })
  }

  // Confirm result
  confirm(result) {
    if (result.role !== 'customer') {
      this.popupNotificationsService.stopLoader();
      return this.popupNotificationsService.presentToast('Unauthorized! Please change account role')
    }
    if (!result.user.basic_token) {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast('Password changed successfully! You can now login with new password');
      return this.router.navigate(['/login'], { replaceUrl: true });
    }
    this.popupNotificationsService.stopLoader();
    this.popupNotificationsService.presentToast('Password changed successfully!');
    return this.router.navigate(['/home'], { replaceUrl: true });  
  }

}
