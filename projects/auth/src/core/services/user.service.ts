import { Injectable } from '@angular/core';
import { Credential } from '../models/user';
import { Md5 } from 'ts-md5';
import request from 'projects/apis/request';
@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly _userRegisterUrl: string = '/api/v1.0/users';
  private readonly _userLogUrl: string = '/api/v1.0/login';
  private readonly _userLogoutUrl: string = '/api/v1.0/logout';
  private readonly _userInfoUrl: string = '/api/v1.0/users/me';

  getUser(callback:any) {
    return request.get(this._userInfoUrl,null,callback);
  }

  login(credential: Credential,callback:any) {
    credential.nonce = Date.now();
    var pd =  Md5.hashStr(credential.password) 
    var epd =  Md5.hashStr(pd + credential.nonce);
    credential.password = epd
    return request.post(this._userLogUrl, credential,callback);
  }

  register(credential: Credential,callback:any){
    credential.password =  Md5.hashStr(credential.password) 
    if (credential.mobile != null && credential.mobile.length > 0) {
      credential.mobile = "+86 "+credential.mobile
    }
    return request.post(this._userRegisterUrl, credential,callback);
  }

  logout(callback:any) {
    return request.post(this._userLogoutUrl,null,callback);
  }
}