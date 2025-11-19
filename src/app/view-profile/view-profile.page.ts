import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-profile',
  templateUrl: './view-profile.page.html',
  styleUrls: ['./view-profile.page.scss'],
})
export class ViewProfilePage implements OnInit {

  user: any = {
    user: {},
    profile: {}
  };

  constructor(private route: ActivatedRoute, public location: Location, public router: Router) { 
    // Get params from route
    this.route.queryParams.subscribe(params => {
      if (this.router.getCurrentNavigation().extras.state) {
        this.user = this.router.getCurrentNavigation().extras.state.user;
      } 
    });
  }

  ngOnInit() {
  }

  ionViewWillEnter() {
    if (!this.user.role) {
      return this.goBack();
    }
  }

  /* Routes & navigations starts */

  // Go back
  goBack() {
    this.location.back();
  }

  // Go to manage bank cards
  goToBankCards() {
    this.router.navigate(['/manage-bank-cards'])
  }

  /* Routes & navigations ends */

}
