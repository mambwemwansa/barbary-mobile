import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { AuthService } from '../../providers/auth.service';
import { SystemService } from '../../providers/system.service';
import { NavController } from '@ionic/angular';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';

@Component({
  selector: 'app-create-account',
  templateUrl: './create-account.page.html',
  styleUrls: ['./create-account.page.scss'],
})
export class CreateAccountPage implements OnInit {

  email: any;
  password: any;
  country_id = '8458G86PHS';
  isActiveToggleTextPassword: Boolean = true;
  public toggleTextPassword(): void {
    this.isActiveToggleTextPassword = (this.isActiveToggleTextPassword === true) ? false : true;
  }
  public getType() {
    return this.isActiveToggleTextPassword ? 'password' : 'text';
  }

  constructor(private popupNotificationsService: PopupNotificationsService, private systemService: SystemService, private navController: NavController, private authService: AuthService, public router: Router, public location: Location) { }

  ngOnInit() {
  }

  /* Routes and navigation starts */

  // Go back
  goBack() {
    this.location.back();
  }

  // Go to login
  goToLogin() {
    this.router.navigate(['/login'])
  }

  // Go to BVN validation
  goToBvnValidation() {
    this.navController.navigateRoot('/bvn-validation')
  }

  /* Routes and navigation ends */

  // Create account
  createAccount() {
    var mailformat = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (mailformat.test(this.email) != true) {
       return this.popupNotificationsService.presentToast('Oops! You have entered an invalid email')
    }
    if (!this.email || !this.password) {
       return this.popupNotificationsService.presentToast('All fields are required!')
    } 
    if (+this.password.length < 6) {
       return this.popupNotificationsService.presentToast('Password length must be more that 6 characters!')
    }  
    // Get country  
    this.getCountry();
  }

  // Get country data
  getCountry() {
    this.popupNotificationsService.startLoader();
    this.systemService.getCountryById(this.country_id)
    .then((country: any) => {
      // Register user
      this.register(country);
      this.popupNotificationsService.stopLoader();
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    })
  }

  // Register user
  register(country) {
    // Post to LoanApp Users API
    const postData = {
      email: this.email,
      password: this.password,
      avatar: 'https://firebasestorage.googleapis.com/v0/b/LoanApp-c8606.appspot.com/o/assets%2Favatar.svg?alt=media&token=4daad7df-a8ce-44a1-8cd5-34986b86a39a',
      reg_platform: "LoanApp",
      reg_platform_id: "ETHTRV01",
      platform_name: "LoanApp",
      platform_id: "ETHTRV01",
      country: country.country_name,
      country_code: country.country_call_code,
      country_shortcode: country.country_iso_code_2,
      country_currency_short: country.country_currency_short,
      country_currency_symbol: country.country_currency_symbol,
      country_currency_full: country.country_currency_full,
    }
    this.authService.register(postData)
    .then((res: any) => {
      this.saveToLocalStorage(res);
      this.goToBvnValidation();
    })
    .catch(err => {
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    })
  }

  // Store profile to localStorage
  saveToLocalStorage(data) {
    localStorage.setItem('user_id', data.user.user_id);
    localStorage.setItem('basic_token', data.user.basic_token);
    localStorage.setItem('country_shortcode', data.user.country_shortcode);
  }

}
