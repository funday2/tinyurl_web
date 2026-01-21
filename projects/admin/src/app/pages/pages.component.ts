import { Component, OnInit } from '@angular/core';
import { User } from '../../core/models/user';
import { UserService } from '../../core/services/user.service';
import { Response, UserResponse } from '../../core/models/response';
import { g_signin_href } from 'projects/apis/request';
import { NzMessageService } from 'ng-zorro-antd/message';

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
      this.loaded = true;
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  logout(): void {
    this._user.logout((res : any) =>{
      window.location.href = g_signin_href
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }
}