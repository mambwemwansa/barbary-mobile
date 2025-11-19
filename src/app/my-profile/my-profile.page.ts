import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { Location } from '@angular/common';
import { UserService } from '../../providers/user.service';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';
import { LoanService } from '../../providers/loan.service';
import { AuthService } from '../../providers/auth.service';
@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.page.html',
  styleUrls: ['./my-profile.page.scss'],
})
export class MyProfilePage implements OnInit {

  user_id: any;
  user: any = {
    user: {},
    profile: {}
  };
  bvn: any;
  pending_loans: any = [];
  target = "_system";
  options = {
    location: 'yes',
    hidden: 'no',
    clearcache: 'yes',
    clearsessioncache: 'yes',
    zoom: 'yes',
    hardwareback: 'yes',
    mediaPlaybackRequiresUserAction: 'no',
    shouldPauseOnSuspend: 'no',
    closebuttoncaption: 'Close',
    disallowoverscroll: 'no',
    toolbar: 'yes',
    enableViewportScale: 'no',
    allowInlineMediaPlayback: 'no',
    presentationstyle: 'pagesheet',
    fullscreen: 'yes', 
  };

  constructor(private authService: AuthService, private loanService: LoanService, private popupNotificationsService: PopupNotificationsService, private userService: UserService, private location: Location, private router: Router) { }

  ngOnInit() {
    this.getDataFromLocalStorage();
    this.popupNotificationsService.startLoader();
  }

  ionViewWillEnter() {
    this.getCompleteProfile();
  }

  // Get stored data from local storage
  getDataFromLocalStorage() {
    this.user_id = localStorage.getItem('user_id');
    console.log(this.user_id)
  }

  /* Routes and navigation starts */

  // Go back
  goBack() {
    this.location.back()
  }

  // Go to home
  goToHome() {
    this.router.navigate(['/home'], { replaceUrl: true })
  }

  // Go to view profile
  goToViewProfile() {
    let navigationExtras: NavigationExtras = { state: { user: this.user } }; 
    this.router.navigate(['/view-profile'], navigationExtras)
  }

  // Go to forgot password
  goToForgotPassword() {
    this.popupNotificationsService.startLoader();
    var navigationExtras: NavigationExtras = { state: { email: this.user.user.email } };
    this.router.navigate(['/forgot-password'], navigationExtras)
  }

  // Go to notifications
  goToNotifications() {
    this.router.navigate(['/notifications'], { skipLocationChange: true })
  }

  // Go to loan details
  goToLoanDetails(item) {
    var navigationExtras: NavigationExtras = { state: { loan: item } };
    this.router.navigate(['/loan-details'], navigationExtras)
  }

  // Go to loan history
  goToLoanHistory() {
    this.router.navigate(['/loan-history'], { skipLocationChange: true })
  }

  // Go to transaction history
  goToTransactionHistory() {
    this.router.navigate(['/transaction-history'], { skipLocationChange: true })
  }

  // Logout
  logout() {
    this.authService.logout();
  }

  /* Routes and navigation starts */

  // Get complete profile
  getCompleteProfile() {
    this.userService.getUserProfile(this.user_id)
    .then((res: any) => {
      this.user = res;
      this.bvn = res.profile.bvn.replace(/.(?=.{4})/g, 'x');
      this.getPendingLoans();
      console.log(res)
    })
    .catch(err => {
      this.popupNotificationsService.stopLoader();
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Get pending loans
  getPendingLoans() {
    this.loanService.getPendingLoans(this.user_id)
    .then((res: any) => {
      this.pending_loans = res;
      console.log(res)
      this.popupNotificationsService.stopLoader();
    })
    .catch(err => {
      console.log(err)
      this.popupNotificationsService.stopLoader();
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');
    }) 
  }

  // Call support
  callSupport() {
    // this.callNumber.callNumber('+2349053448854', true)
    // .then((res: any) => { 
    //   console.log('Launched dialer!')
    // })
    // .catch(err => {
    //   console.log('Error launching dialer')
    // })
  }

  // Go to whatsapp support
  goToWhatsappSupport() {
    // this.iab.create('https://wa.me/2349053448854', this.target, this.options);
  }
  
}
