import { Injectable } from '@angular/core';
import { Response, UsersResponse, UserResponse, StatsResponse } from '../models/response';
import { User } from '../models/user';
import request from 'projects/apis/request';
import { Md5 } from 'ts-md5';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly _statsUrl: string = '/api/v1.0/system/stats';
  private readonly _usersUrl: string = '/api/v1.0/system/users';  
  private readonly _userDisableUrl: string = '/api/v1.0/system/users/disable'; 
  private readonly _userActiveUrl: string = '/api/v1.0/system/users/active'; 
  // private readonly _userSearchUrl: string = '/api/v1.0/system/users.search';
  // private readonly _userSearchWithTypeUrl: string = '/api/v1.0/system/users.type.search';
  private readonly _passwordsUrl: string = '/api/v1.0/system/passwords';
  private readonly _purchasesUrl: string = '/api/v1.0/system/url.purchases';

  private readonly _userInfoUrl: string = '/api/v1.0/users/me';
  private readonly _logoutUrl: string = `/api/v1.0/logout`

  getStats(callback:any) {
    return request.get(this._statsUrl,null,callback);
  }

  getUsers(filter: any,callback:any) {
    return request.post(this._usersUrl+".get",filter,callback);
  }

  disableUser(uid:number, callback:any) {
    return request.get(this._userDisableUrl,{uid:uid},callback);
  }

  activeUser(uid:number, callback:any) {
    return request.get(this._userActiveUrl,{uid:uid},callback);
  }

  // searchUsers(keyword: string,callback:any) {
  //   return request.get(this._userSearchUrl, {  keyword: keyword  },callback);
  // }

  getUser(callback:any) {
    return request.get(this._userInfoUrl,null,callback);
  }

  logout(callback:any) {
    return request.post(this._logoutUrl,null,callback);
  }

  deleteUser(user: User,callback:any) {
    return request.delete(`${this._usersUrl}?uid=${user.uid}`,null,callback)
  }

  updateUserPassword(input: { uid: number; password: string },callback:any) {
    var password =  Md5.hashStr(input.password) 
    input.password = password
    return request.post(this._passwordsUrl, input,callback);
  }

  setUserPurchase(input: { owner: number; package: number; duration: number },callback:any) {
    return request.post(this._purchasesUrl, input,callback);
  }

  // searchUsersWithType( keywordType:number, keyword:string,page:number,limit:number,callback:any) {
  //   return request.post(this._userSearchWithTypeUrl, {keyword_type:keywordType,keyword:keyword,page:page,limit:limit},callback);
  // }
}