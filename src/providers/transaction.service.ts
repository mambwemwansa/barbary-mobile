import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { urls } from './system.constants';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

	constructor(private http: HttpService) { 

  }

  // Get user transactions
  getUserTransactions(user_id: string) {
  	return new Promise((resolve, reject) => {
      this.http.get(urls.transactions + '/' + user_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        }, err => {
         reject(err);
      })
    })
  }

}