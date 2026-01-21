import { Component, OnInit, ViewContainerRef } from "@angular/core";
import { UserService } from "projects/console/src/core/services/user.service";
import { User } from "projects/console/src/core/models/user";
import { NzModalService } from "ng-zorro-antd/modal";
import { UserPasswordFormComponent } from "./password.form";
import { NzMessageService } from "ng-zorro-antd/message";


@Component({
  selector: 'app-user-profile',
  templateUrl: './profile.component.html',
  styleUrls: []
})
export class UserProfileComponent implements OnInit {
  user!: User;
  loaded: boolean = false;

  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _user: UserService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this._user.getUser((res : any) =>{
      this.user = res
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loaded = true;
    });
  }

  updatePassword() {
    this._modal.create({
      nzTitle: '修改密码',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: UserPasswordFormComponent,
      nzData: {
        user: this.user,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1024,
    });
  }
}