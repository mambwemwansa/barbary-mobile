import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { NavParams } from '@ionic/angular';
import { PaymentService } from '../../providers/payment.service';
import { baseUrl, version } from '../../providers/system.constants';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { PopupNotificationsService } from '../../providers/popup-notifications.service';

@Component({
  selector: 'app-payments',
  templateUrl: './payments.page.html',
  styleUrls: ['./payments.page.scss'],
})

export class PaymentsPage implements OnInit {

  type = 'payments';
  cards: any = [];

  cardSubSection: any;
  loading: any;
  paymentMethods: any = [];
  full_name: any;
  user_id: any;
  email: any;
  amount: any;
  event: any;
  action_type: any;
  available_balance: any = 0;
  available_coins: any = 0;
  country_currency_short: any;
  payment_method_name: any;
  cash: any;


  constructor(private popupNotificationsService: PopupNotificationsService, public router: Router, public alertController: AlertController, private paymentService: PaymentService, navParams: NavParams, public modalController: ModalController) { 
    // Get params
    this.full_name = navParams.get('full_name');
    this.user_id = navParams.get('user_id');
    this.email = navParams.get('email');
    this.amount = navParams.get('amount');
    this.action_type = navParams.get('action_type');
    this.country_currency_short = navParams.get('country_currency_short');
  }

  ngOnInit() {

  }

  ionViewWillEnter() {
    this.loading = true;
    // Get available payment methods
    this.getPaymentMethods();
  }

  // Dismiss modal
  dismissBtn() {
    this.modalController.dismiss();
  }

  // Add card
  addCard() {
    this.dismissBtn();
    this.router.navigate(['/add-card']);
  }

  // Close Modal
  closeModal(status, message) {
    this.modalController.dismiss({
      'status': status,
      'error': message,
      'amount_paid': this.amount,
      'reference': '',
      'currency': this.country_currency_short,
      'payment_method': this.payment_method_name
    });
  }

  // When checkbox is selected
  changeSelection(item) {
    var currency = this.country_currency_short
    item.isChecked = true;
    this.payUsingGateway(item, currency);
  }

  // Get available payment methods
  getPaymentMethods() {
    this.paymentService.getAvailablePaymentMethod(this.country_currency_short)
    .then((res: any) => {
      console.log(res)
      this.paymentMethods = res;
      this.getCards();
    })
    .catch(err => {
      this.loading = null;
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');  
    })
  }

  // Get all user cards
  getCards() {
    this.paymentService.getUserCards(this.user_id)
    .then((res: any) => {
      this.cards = res;
      this.loading = null;
      console.log(res)
    })
    .catch(err => {
      this.loading = null;
      console.log(err)
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');      
    })
  }

  // Select a payment gateway
  payUsingGateway(data, currency) {
    // Check if currency is supported
    var condition = data.payment_method_supported_currency.includes(currency)
    if (condition == false) {
      return this.presentPaymentDefaultCurrency(data)
    }
    // Load payment method
    this.loadPaymentMethod(data);
  }

  // Pay using card
  payWithCard() {
    this.loading = true;
    setTimeout(() => {
      this.loading = null;
      return this.popupNotificationsService.presentToast('Error! Unable to complete payment, Please try a different payment method');  
    }, 10000)
  }

  // Load payment method
  loadPaymentMethod(data) {
    this.payment_method_name = data.payment_method_name;
    var account_type = localStorage.getItem('account_type');
    var endpointUrl = data.payment_method_url;
    var callback = data.payment_method_callback;
    const postData = {
      user_id: this.user_id,
      full_name: this.full_name,
      amount_paid: Number(this.amount),
      transaction_name: this.action_type,
      email: this.email,
      account_type: account_type,
      country_currency_short: this.country_currency_short,
      amount: Number(this.amount)
    }
    this.paymentService.postPaymentsAPI(endpointUrl, postData)
    .then((res: any) => {
      var params;
      // const browser = this.iab.create(res.authorization_url, '_self', { location: 'no', fullscreen: 'no', toolbar: 'yes', toolbarcolor: '#E75615' } );
      // browser.on('exit').subscribe(event => {
      //   var URL = this.parseUrl(params);
      //   var reference = res.reference || URL;
      //   this.getResponse(callback, reference)
      // });
      // browser.on('loadstart').subscribe(event => {
      //   var URL = event.url;
      //   var n = URL.startsWith(baseUrl + version + callback);
      //   if (n == true){
      //     params = URL
      //     return browser.close();
      //   }
      // })
    })
    .catch(err => {
      this.popupNotificationsService.presentToast(err.error.message || 'Connection error!');  
    })
  }

  // Parse encoded url
  parseUrl(url_string) {
    var url = new URL(url_string);
    var result = url.searchParams.get('transaction_id');
    return result;
  }

  // Get webhook response for transaction
  getResponse(callback, reference) {
    var callbackUrl = callback + '?reference=' + reference;
    this.paymentService.getPaymentsAPIWithLoader(callbackUrl)
    .then((res: any) => {
      this.closeModal(true, null)
    })
    .catch(err => {
      this.closeModal(false, err.error.reason)
    })
  }

  // Present payment method default currency
  async presentPaymentDefaultCurrency(data) {
    const alert = await this.alertController.create({
      header: 'Checkout',
      message: 'The default currency for this payment method is <b>' + data.payment_method_primary_currency + '</b>. Which means payments would be converted to <b>' + data.payment_method_primary_currency + '</b>.',
      buttons: [
        {
          text: "Go Back",
          role: "cancel",
          handler: () => {
            this.ionViewWillEnter()
          }
        },
        {
          text: "Proceed",
          handler: () => {
           // Load payment method
           this.loadPaymentMethod(data);
          }
        }
      ]
    });
    await alert.present();
  }

}
