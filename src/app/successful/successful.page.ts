import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-successful',
  templateUrl: './successful.page.html',
  styleUrls: ['./successful.page.scss'],
})
export class SuccessfulPage implements OnInit {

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

  constructor(public router: Router) { }

  ngOnInit() {
  }

  /* Routes and navigation starts */

  // Go back
  goHome() {
    this.router.navigate(['/home'], { replaceUrl: true })
  }

  /* Routes and navigation ends */

  // Call support
  callSupport() {
    // this.callNumber.callNumber('+2347062805203', true)
    // .then((res: any) => { 
    //   console.log('Launched dialer!')
    // })
    // .catch(err => {
    //   console.log('Error launching dialer')
    // })
  }

  // Go to whatsapp support
  goToWhatsappSupport() {
    // this.iab.create('https://wa.me/2348130308220', this.target, this.options);
  }

  // Rate on Google Play Store
  rateOnPlayStore() {
    //this.iab.create('https://play.google.com/store/apps/details?id=com.ethion.trovilo', this.target, this.options);
  }

}
