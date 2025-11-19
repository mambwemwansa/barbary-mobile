import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { AuthService } from '../../providers/auth.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';
import { NavController } from '@ionic/angular';
import { UserService } from '../../providers/user.service';
import { SystemService } from '../../providers/system.service';
import { VerifyOtpPage } from '../verify-otp/verify-otp.page';
import { ModalController } from '@ionic/angular';
import { SplashScreen } from '@capacitor/splash-screen';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  username: any;
  password: any;
  isActiveToggleTextPassword: Boolean = true;
  public toggleTextPassword(): void {
    this.isActiveToggleTextPassword = (this.isActiveToggleTextPassword === true) ? false : true;
  }
  public getType() {
    return this.isActiveToggleTextPassword ? 'password' : 'text';
  }

  constructor(private modalController: ModalController, private systemService: SystemService, private userService: UserService, private navController: NavController, private popupNotificationsService: PopupNotificationsService, private authService: AuthService, public router: Router, public location: Location) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    SplashScreen.hide();
    this.popupNotificationsService.stopLoader();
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

  // Go to home
  goToHome() {
    this.router.navigate(['/home'])
  }

  // Go to BVN validation
  goToBvnValidation() {
    this.navController.navigateRoot('/bvn-validation')
  }

  // Go to forgot password
  goToForgotPassword() {
    this.router.navigate(['/forgot-password'])
  }

  /* Routes and navigation ends */

  // Login user
  login() {
    if (!this.username || !this.password) {
      return this.popupNotificationsService.presentToast('All fields are required!');
    }
    if (this.password.length < 6) {
      return this.popupNotificationsService.presentToast('Password length must be more than 6 characters!');
    }

    // Post to LoanApp Users API
    const postData = {
      username: this.username,
      password: this.password,
      tenantId: 'default'
    };

    this.authService.login(postData)
      .then((res: any) => {
        console.log('Login response:', res);
        this.saveToLocalStorage(res);
        //this.completeLogin(res)
      
        // ✅ Fetch client details after successful login
        const clientId = res?.clients[0]; // make sure your backend returns clientId
        if (clientId) {
          this.authService.getClientDetails(clientId)
            .then((clientRes: any) => {
              console.log('Client details:', clientRes);

              // Save client details in storage if needed
              localStorage.setItem('clientDetails', JSON.stringify(clientRes));

              // Navigate to home once both login & client fetch succeed
              return this.goToHome();
            })
            .catch(err => {
              console.error('Error fetching client details:', err);
              this.popupNotificationsService.presentToast('Login successful but failed to load client details.');
              return this.goToHome(); // still allow navigation
            });
        } else {
          this.popupNotificationsService.presentToast('Login successful but clientId not found.');
          return this.goToHome();
        }
      })
      .catch(err => {
        this.popupNotificationsService.presentToast(err.error?.message || 'Connection error!');
      });
  }

  // Complete login and route
  completeLogin(data) {
    console.log(data)
    if (!data.profile.bvn || !data.user.phone) {
      return this.goToBvnValidation();
    }
    if (data.user.phone && data.user.phone_verified !== true) {
      return this.sendOTPVerification(data.user.user_id, data.user.country_code, data.user.phone);
    }
    return this.goToHome();
  }

  // Store profile to localStorage
  saveToLocalStorage(data) {
    localStorage.setItem('user_id', data.clients[0]);
    localStorage.setItem('basic_token', data.base64EncodedAuthenticationKey);
    localStorage.setItem('country_shortcode', '260');
  }

  // Send OTP verification
  sendOTPVerification(user_id, country_code, phone) {
    const postData = {
      CountryCode: country_code,
      From: 'LoanApp',
      To: phone,
    }
    this.popupNotificationsService.startLoader();
    this.systemService.requestVerificationCode(postData)
    .then((res: any) => {
      this.openVerifyOtp(user_id, country_code, phone, res.message);
      this.popupNotificationsService.stopLoader();
    })
    .catch(err => {
      console.log(err);
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    })
  }

  // Open verify OTP modal
  async openVerifyOtp(user_id, country_code, phone, otp_code) {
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
        return this.updateUserPhone(user_id, phone);
      }
    }
  }

  // Update user phone
  updateUserPhone(user_id, phone) {
    const postData = {
      phone: phone,
      phone_verified: true,
      last_verified_phone: phone,
    }
    this.popupNotificationsService.startLoader();
    this.userService.updateUserProfile(user_id, postData)
    .then((res: any) => {
      console.log(res)
      this.popupNotificationsService.stopLoader();
      this.goToHome();
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    })
  }

}
