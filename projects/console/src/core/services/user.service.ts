import { Injectable } from '@angular/core';
import { UserData } from '../models/user';
import { Md5 } from 'ts-md5';
import request from 'projects/apis/request';
@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly _userInfoUrl: string = '/api/v1.0/users/me';
  private readonly _userStatsUrl: string = '/api/v1.0/users/me/stats';
  private readonly _userPurchaseUrl: string = '/api/v1.0/users/url.purchase';
  private readonly _userLogoutUrl: string = '/api/v1.0/logout';
  private readonly _credentialsUrl: string = '/api/v1.0/credentials';
  private readonly _userUrlPermissionUrl: string = '/api/v1.0/users/url.permission';
  private readonly _userDashboardUrl: string = '/api/v1.0/users/me/dashboard';

  getUser(callback:any) {
    return request.get(this._userInfoUrl,null,callback);
  }

  getUrlPurchase(callback:any) {
    return request.get(this._userPurchaseUrl,null,callback);
  }

  getCredential(callback:any) {
    return request.get(this._credentialsUrl,null,callback);
  }

  getUrlPermission(callback:any) {
    return request.get(this._userUrlPermissionUrl,null,callback);
  }

  updatePassword(data: UserData,callback:any) {
    data.originPassword =  Md5.hashStr(data.originPassword) 
    data.newPassword =  Md5.hashStr(data.newPassword) 
    return request.put(this._userInfoUrl, data,callback);
  }

  geUserStats(callback:any) {
    return request.get(this._userStatsUrl,null,callback);
  }

  getUserDashboard(callback:any) {
    return request.get(this._userDashboardUrl,null,callback);
  }

  logout(callback:any) {
    return request.post(this._userLogoutUrl,null,callback);
  }
}
