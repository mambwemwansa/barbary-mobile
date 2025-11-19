import { Injectable } from '@angular/core';
import { SystemService } from './system.service';

@Injectable({
  providedIn: 'root'
})
export class PermissionsService {

	constructor(private systemService: SystemService) { }

  // Get contacts
  async getContacts(user_id, loan_id, callback) {
    callback(null, {}) 
    // let fields: ContactFieldType[] = [ "displayName" ];
    // let options = new ContactFindOptions();
    // options.filter = "";
    // options.multiple = true;
    // options.desiredFields = [
    //   "displayName",
    //   "name",
    //   "emails",
    //   "phoneNumbers"
    // ]
    // await this.contact.find(fields, options)
    // .then((res: any) => {
    //   const postData = {
    //     user_id: user_id,
    //     loan_id: loan_id,
    //     contacts: res,
    //   }
    //   this.systemService.storeContacts(postData)
    //   callback(null, postData) 
    // })
    // .catch(err => {
    //   console.log(err)
    //   callback({ message: 'We require complete access to be able to offer you loans! Please accept permission requests' }, null)
    // })
  }

  // Get location
  async getLocation(user_id, loan_id, callback) {
    callback(null, {}) 
    // await this.geolocation.getCurrentPosition({ maximumAge: 3600, timeout: 10000, enableHighAccuracy: true })
    // .then((resp) => {
    //   var latitude = resp.coords.latitude
    //   var longitude = resp.coords.longitude
    //   this.getAddressString(user_id, loan_id, latitude, longitude, callback)
    //   console.log(resp)
    // })
    // .catch(err => {
    //   console.log(err)
    //   callback({ message: 'Snap! We are unable to get your current location, Try switching locations and make sure your device GPS is turned on' }, null)
    // })
  }

  // Get address string
  async getAddressString(user_id, loan_id, latitude, longitude, callback) {
    callback(null, {}) 
    // let options: NativeGeocoderOptions = {
    //   useLocale: true,
    //   maxResults: 5
    // };
    // await this.nativeGeocoder.reverseGeocode(latitude, longitude, options)
    // .then((result: NativeGeocoderResult[]) => {
    //   // Pull address
    //   var address = result[0].subThoroughfare + " " + result[0].thoroughfare + " "
    //   + result[0].subLocality;
    //   var city = result[0].locality;
    //   var state = result[0].administrativeArea;
    //   var postalCode = result[0].postalCode;
    //   const postData = {
    //     user_id: user_id,
    //     loan_id: loan_id,
    //     location: {
    //       address: address,
    //       city: city,
    //       state: state,
    //       postalCode: postalCode,
    //       latitude: latitude,
    //       longitude: longitude,
    //     }
    //   }
    //   this.systemService.storeLocations(postData)
    //   callback(null, postData) 
    // })
    // .catch(err => {
    //   console.log(err)
    //   callback({ message: 'We require complete access to be able to offer you loans! Please accept permission requests' }, null)
    // })
  }

  // Request sim permission
  async requestSimPermission(user_id, loan_id, callback) {
    callback(null, {}) 
    // await this.sim.requestReadPermission()
    // .then(() => {
    //    this.checkSimPermission(user_id, loan_id, callback);
    // })
    // .catch(() => {
    //   callback({ message: 'We require complete access to be able to offer you loans! Please accept permission requests' }, null)
    // })  
  }

  // Check sim permission
  async checkSimPermission(user_id, loan_id, callback) {
    callback(null, {}) 
    // await this.sim.hasReadPermission()
    // .then((info: any) => {
    //   this.getSimInformation(user_id, loan_id, callback)
    //   console.log('Has permission: ', info)
    // })
    // .catch(() => {
    //   callback({ message: 'We require complete access to be able to offer you loans! Please accept permission requests' }, null)
    // })  
  }

  // Get sim information
  async getSimInformation(user_id, loan_id, callback) {
    callback(null, {}) 
    // await this.sim.getSimInfo()
    // .then((info: any) => {
    //   const postData = {
    //     user_id: user_id,
    //     loan_id: loan_id,
    //     carrier_name: info.carrierName,
    //     country_code: info.countryCode,
    //     mobile_country_code: info.mcc,
    //     mobile_network_code: info.mnc,
    //     phone_number: info.phoneNumber,
    //     device_id: info.deviceId,
    //     sim_serial_number: info.simSerialNumber,
    //     subscriber_id: info.subscriberId,
    //     is_network_roaming: info.isNetworkRoaming
    //   }
    //   this.systemService.storeSimInformation(postData)
    //   callback(null, postData) 
    // })
    // .catch(err => {
    //   console.log(err)
    //   callback({ message: 'We require complete access to be able to offer you loans! Please accept permission requests' }, null)
    // })
  }

}