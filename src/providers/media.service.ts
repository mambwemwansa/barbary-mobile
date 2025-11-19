import { Injectable } from '@angular/core';
import { LoadingController } from '@ionic/angular';
import { HttpService } from './http.service';
import { urls } from './system.constants';
import { File } from '@awesome-cordova-plugins/file';
 
@Injectable({
  providedIn: 'root'
})
export class MediaService {

	constructor(public loadingCtrl: LoadingController, private http: HttpService) { 

  }

  uploadImageToFirebase(postData) {
    // var options: FileUploadOptions = {
    //     fileKey: 'file',
    //     chunkedMode: false,
    //     httpMethod:'POST',
    //     mimeType: 'image/jpeg',
    //     params: { 'folder': postData.folder }
    // };
    // const fileTransfer: FileTransferObject = this.fileTransfer.create();
    // return fileTransfer.upload(postData.targetPath, urls.media + "/upload-image", options)
  }

}