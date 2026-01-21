import { Component, OnInit } from '@angular/core';
import { UserService } from 'projects/console/src/core/services/user.service';
import { Credential } from 'projects/console/src/core/models/user';
// import { CredentialResponse, UrlPermissionResponse } from 'projects/console/src/core/models/response';
import { Permission } from 'projects/console/src/core/models/package';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-apis',
  templateUrl: './apis.component.html',
  styleUrls: ['./apis.component.less']
})
export class ApisComponent implements OnInit {
  loaded: boolean = false;
  credential: Credential = {
    apikey: '',
    apisecret: '',
  };
  urlHost: string = '';
  permission!: Permission;
  currentTimestamp: number;
  
  constructor(
    private _user: UserService,
    private _messager: NzMessageService,
  ) {
    this.currentTimestamp = Date.now()
  }

  ngOnInit(): void {
    this.loadPageData();
  }
  loadPageData(){
    this.loaded = false
    var isPermissionLoaded = false
    var isCredentialLoaded = false
    this._user.getUrlPermission((res : any) =>{
      this.permission = res;
      if (this.permission === null) {
        this._messager.error("没有权限")
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(()=>{
      isPermissionLoaded = true
      if (isCredentialLoaded){
        this.loaded = true
      }
    });
    this._user.getCredential((res : any) =>{
        this.credential = res;
        this.urlHost = window.location.host;
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(()=>{
      isCredentialLoaded = true
      if (isPermissionLoaded) {
        this.loaded = true
      }
    });
  }

  havePermision(property: keyof Permission):boolean{
    if (this.permission === null || this.permission === undefined){ 
      return false
    }
    if (!this.permission.hasOwnProperty(property)){
      return false
    }
    return this.permission[property];
  }
}