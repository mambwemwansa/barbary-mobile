import { Injectable } from '@angular/core';
import { LoadingController } from '@ionic/angular';
import { PopoverController } from '@ionic/angular';
import { HttpService } from './http.service';
import { urls, version, baseUrl } from './system.constants';

@Injectable({
  providedIn: 'root'
})

export class PaymentService {


	constructor(public popoverController: PopoverController, public loadingCtrl: LoadingController, private http: HttpService) {

  }

	// Get Paystack Banks List from API
	getBanksUsingPaystack() {
  	  return new Promise((resolve, reject) => {
      this.http.get(urls.paystack + "/" + "banks", '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })
  }
  
	// Get Flutterwave Banks List from API
	getBanksUsingFlutterwave(country_code: string) {
    return new Promise((resolve, reject) => {
    this.http.get(urls.flutterwave + "/" + "banks" + "/" + country_code, '1.0.0')
      .then((res: any) => {
      resolve(res);
      },err => {
       reject(err);
      })
    })
  }

	// Resolve bank account number using paystack
	getBankAccountDetailsWithPaystack(account_number: string, bank_code: string) {
  	  return new Promise((resolve, reject) => {
      this.http.get(urls.paystack + "/" + "banks" + "/" + account_number + "/" + bank_code, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })
	}

	// Resolve bank account number using flutterwave
	getBankAccountDetailsWithFlutterwave(account_number: string, bank_code: string) {
  	  return new Promise((resolve, reject) => {
      this.http.get(urls.flutterwave + "/" + "banks" + "/" + account_number + "/" + bank_code, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })
  }
    
  // Get transaction status via webhook
	getPaymentStatusWithPaystack(reference: string) {
	  return new Promise((resolve, reject) => {
      this.http.get(urls.paystack + "/" + "webhook" + "/" + reference, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })		
  }
  
  // Resolve card bin
	checkCardBinWithPaystack(bin: string) {
	  return new Promise((resolve, reject) => {
      this.http.get(urls.paystack + "/" + "cards" + "/" + bin, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })		
  } 

  // Add new bank account
	addBankAccount(postData) {
	  return new Promise((resolve, reject) => {
      this.http.post(urls.bank_accounts + "/" + "add", '1.0.0', postData)
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })		
  } 

  // Add new card
  addCard(postData) {
	  return new Promise((resolve, reject) => {
      this.http.post(urls.cards + "/" + "add", '1.0.0', postData)
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })		
  } 

  // Get default card
  getDefaultCard(user_id: string) {
	  return new Promise((resolve, reject) => {
      this.http.get(urls.cards + "/" + "default" + "/" + user_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })		
  } 

  // Set default bank account
  setDefaultBankAccount(user_id: string, bank_id: string) {
	  return new Promise((resolve, reject) => {
      this.http.get(urls.bank_accounts + "/" + "default" + "/" + user_id + "/" + bank_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })	    
  }

  // Get default bank account
  getDefaultBankAccount(user_id: string) {
	  return new Promise((resolve, reject) => {
      this.http.get(urls.bank_accounts + "/" + "default" + "/" + user_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })	    
  }

  // Set default card
  setDefaultCard(user_id: string, card_id: string) {
	  return new Promise((resolve, reject) => {
      this.http.get(urls.cards + "/" + "default" + "/" + user_id + "/" + card_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })	    
  }

  // Get user bank accounts
  getUserBankAccounts(user_id: string) {
	  return new Promise((resolve, reject) => {
      this.http.get(urls.bank_accounts + "/" + user_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })	    
  }

  // Get user cards
  getUserCards(user_id: string) {
	  return new Promise((resolve, reject) => {
      this.http.get(urls.cards + "/" + user_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })	    
  }

  // Get available payment methods
  getAvailablePaymentMethod(currency: string) {
    return new Promise((resolve, reject) => {
      this.http.get(urls.settings + "/" + "payment-methods" + "/" + currency, '1.0.0')
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
      })
    }) 
  }

  // update payment API using POST method
  async postPaymentsAPI(endpointUrl: string, postData) {
    const loading  = await this.loadingCtrl.create({ 
            cssClass: 'loader',
            spinner: null
      });
    await loading.present();
    return new Promise((resolve, reject) => {
      this.http.post(baseUrl + version + endpointUrl, '1.0.0', postData)
        .then((res: any) => {
        resolve(res);
        loading.dismiss();
        },err => {
         reject(err);
         loading.dismiss();
      })
    })     
  }
  
  // Load payment API using GET method with Loader
  async getPaymentsAPIWithLoader(endpointUrl: string) {
    const loading  = await this.loadingCtrl.create({ 
            cssClass: 'loader',
            spinner: null
      });
    await loading.present();
    return new Promise((resolve, reject) => {
      this.http.get(baseUrl + version + endpointUrl, '1.0.0')
        .then((res: any) => {
        resolve(res);
        loading.dismiss();
        },err => {
         reject(err);
         loading.dismiss();
      })
    })     
  }

  // Resolve bvn
  resolveBvn(postData) {
	  return new Promise((resolve, reject) => {
      this.http.post(urls.paystack + "/" + 'bvn', '1.0.0', postData)
        .then((res: any) => {
        resolve(res);
        },err => {
         reject(err);
        })
      })    
  }

}
