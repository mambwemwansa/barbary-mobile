import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SplashScreen } from '@capacitor/splash-screen';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';

@Component({
  selector: 'app-intro',
  templateUrl: './intro.page.html',
  styleUrls: ['./intro.page.scss'],
})
export class IntroPage implements OnInit {

  introSlideOpts = {
    initialSlide: 0,
    autoplay: true,
  }

  slide1 = 'assets/slides/wallet.svg';
  slide2 = 'assets/slides/mobile.svg';
  slide3 = 'assets/slides/business.svg';
  slide4 = 'assets/slides/home.svg';
  slide5 = 'assets/slides/card.svg';
  slide6 = 'assets/slides/bank.svg';

  constructor(private popupNotificationsService: PopupNotificationsService, public router: Router) { }

  ngOnInit() {
  }

  ionViewWillEnter() {
    SplashScreen.hide();
    this.popupNotificationsService.stopLoader();
  }

  /* Routes and navigation starts */

  // Go to register
  goToRegister() {
    this.router.navigate(['/create-account'])
  }

  // Login
  goToLogin() {
    this.router.navigate(['/login'])
  }

  /* Routes and navigation ends */


}
