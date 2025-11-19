import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, NavigationExtras } from '@angular/router';
import { Location } from '@angular/common';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';
import { SystemService } from '../../providers/system.service';
import { ModalController } from '@ionic/angular';
import { VerifyOtpPage } from '../verify-otp/verify-otp.page';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
})
export class ForgotPasswordPage implements OnInit {

  email: any;

  constructor(private route: ActivatedRoute, private modalController: ModalController, private systemService: SystemService, public location: Location, private popupNotificationsService: PopupNotificationsService, public router: Router) { 
    // Get params from route
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.email = this.router.getCurrentNavigation().extras.state.email;
        if (this.email) {
          this.goBack();
          return this.reset();
        }
      } 
    });
  }

  ngOnInit() {
  }

  ionViewWillEnter() {

  }

  /* Routes and navigation starts */

  // Go back
  goBack() {
    this.location.back();
  }

  // Go to register
  goToRegister() {
    this.router.navigate(['/create-account'])
  }

  /* Routes and navigation ends */

  // Reset password
  reset() {
    var mailformat = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (mailformat.test(this.email) != true) {
       return this.popupNotificationsService.presentToast('Oops! You have entered an invalid email')
    }
    if (!this.email) {
       return this.popupNotificationsService.presentToast('Email is required!')
    } 
    const postData = {
      email: this.email,
    }
    this.verifyUserEmail(postData);
  }

  // Verify user email
  verifyUserEmail(postData) {
    this.popupNotificationsService.startLoader();
    this.systemService.verifyEmail(postData)
    .then((res: any) => {
      console.log(res);
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast('Verification code sent successfully!');
      this.openVerifyOtp(null, res.phone, res.message, res.email, res.user_id);
    })
    .catch(err => {
      console.log(err);
      this.tryVerificationViaEmail(postData)
    })
  }

  // Send Email verification code
  tryVerificationViaEmail(postData) {
    this.systemService.requestEmailVerificationCode(postData)
    .then((res: any) => {
      console.log(res);
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast('Verification code has been sent successfully to your email! Check your inbox');
      this.openVerifyOtp(null, null, res.message, res.email, res.user_id);
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!')
    })
  }

  // Open verify OTP modal
  async openVerifyOtp(country_code, phone, otp_code, email, user_id) {
    const modal = await this.modalController.create({
      component: VerifyOtpPage,
      componentProps: { 
        'country_code': country_code,
        'otp_code': otp_code,
        'phone': phone,
        'email': email,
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
        let navigationExtras: NavigationExtras = { state: { user_id: user_id,} }; 
        return this.router.navigate(['/change-password'], navigationExtras);    
      }
    }
  }

}
