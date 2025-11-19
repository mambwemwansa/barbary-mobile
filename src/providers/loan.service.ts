import { Injectable } from '@angular/core';
import { HttpService } from './http.service';
import { urls } from './system.constants';

@Injectable({
  providedIn: 'root'
})
export class LoanService {

	constructor(private http: HttpService) { 

  }

  // Get loan limits
  getLoanLimits(user_id: string) {
  	return new Promise((resolve, reject) => {
      this.http.get(urls.loan_limits + '/' + user_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        }, err => {
         reject(err);
      })
    })
  }

  // Get loan rates
  getLoanRates() {
  	return new Promise((resolve, reject) => {
      this.http.get(urls.loan_rates, '1.0.0')
        .then((res: any) => {
        resolve(res);
        }, err => {
         reject(err);
      })
    })
  }

  // Create loan request
  createLoanRequest(postData) {
  	return new Promise((resolve, reject) => {
      this.http.post(urls.loans, '1.0.0', postData)
        .then((res: any) => {
        resolve(res);
        }, err => {
         reject(err);
      })
    })
  }

  // Get pending loans
  getPendingLoans(user_id: string) {
  	return new Promise((resolve, reject) => {
      this.http.get(urls.loans + '/' + 'pending' + '/' + user_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        }, err => {
         reject(err);
      })
    })
  }

  // Get all loans
  getAllLoans(user_id: string) {
  	return new Promise((resolve, reject) => {
      this.http.get(urls.loans + '/' + user_id, '1.0.0')
        .then((res: any) => {
        resolve(res);
        }, err => {
         reject(err);
      })
    })
  }

  // Update loan
  updateLoan(postData) {
  	return new Promise((resolve, reject) => {
      this.http.put(urls.loans, '1.0.0', postData)
        .then((res: any) => {
        resolve(res);
        }, err => {
         reject(err);
      })
    })
  }

  // Extend loan
  extendLoan(postData) {
  	return new Promise((resolve, reject) => {
      this.http.put(urls.loans + '/' + 'extend', '1.0.0', postData)
        .then((res: any) => {
        resolve(res);
        }, err => {
         reject(err);
      })
    })
  }

  // Clear loan
  clearLoan(postData) {
  	return new Promise((resolve, reject) => {
      this.http.put(urls.loans + '/' + 'completed', '1.0.0', postData)
        .then((res: any) => {
        resolve(res);
        }, err => {
         reject(err);
      })
    })
  }

}