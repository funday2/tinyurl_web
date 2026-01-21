import { Component, OnInit } from '@angular/core';
import { User } from '../../core/models/user';
import { UserService } from '../../core/services/user.service';
import { NzMessageService } from "ng-zorro-antd/message";
import { g_signin_href } from 'projects/apis/request';
@Component({
  selector: 'app-pages',
  templateUrl: './pages.component.html',
  styleUrls: ['./pages.component.less']
})
export class PagesComponent implements OnInit {
  user!: User;
  loaded: boolean = false;

  constructor(
    private _user: UserService,
    private _messager:NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this._user.getUser((res : any) =>{
      this.user = res;
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loaded = true;
    });
  }

  logout(): void {
    this._user.logout((res : any) =>{
      window.location.href = g_signin_href
      // window.location.reload();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }
}