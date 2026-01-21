import { ChangeDetectorRef, Component, OnInit, ViewContainerRef } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { Response, UsersResponse } from 'projects/admin/src/core/models/response';
import { User, UserFilter } from 'projects/admin/src/core/models/user';
import { UserService } from 'projects/admin/src/core/services/user.service';
import { UserPasswordFormComponent } from './password.form';
import { UserPackageFormComponent } from './package.form';
import { NzMessageService } from 'ng-zorro-antd/message';
import { OK_RES } from 'projects/apis/request';
import { SORT_ORDER_TYPE } from 'projects/admin/src/core/models/filter';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.less']
})
export class UsersComponent implements OnInit {
  readonly deleteUserTips = '删除后将删除用户关联的全部数据且不可恢复, 确定删除吗?';
  readonly LT_TIPS_DISABLE_USER = '封禁后用户将不能登录系统, 确定操作吗?'
  loading: boolean = false;
  users: User[] = [];
  total: number = 0;
  currentPage: number = 1;
  filter:UserFilter = new UserFilter({limit:20,offset:0,ignore_experience:false})

  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _messager: NzMessageService,
    private _user: UserService,
  ) {
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  sort(field: string) {
    this.currentPage = 1
    if(this.filter.sort_field == field) {
      this.filter.resetSortOrder()
    } else {
      this.filter.sort_field = field;
      this.filter.sort_order = SORT_ORDER_TYPE.DESC; 
    }
    this.loadUsers()
  }

  isSortBy(field:string):boolean{
    if (this.filter.sort_field == field){
      return true
    }
    return false
  }

  getSortClass():string{
    if (this.filter.sort_order == SORT_ORDER_TYPE.ASC){
      return 'fas fa-sort-amount-up';
    }
    return 'fas fa-sort-amount-down';
  }

  loadUsers() {
    this.loading = true;
    this.filter.offset = (this.currentPage-1)*this.filter.limit
    this._user.getUsers(this.filter,(res: any) => {
      if (res !== null && res !== undefined && Array.isArray(res.users)) {
        this.total = res.total
        this.users = res.users;
      }else{
        this.users = []
        this.total = 0
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  onIgnoreExperienceSelect(ignore:number){
    this.currentPage = 1;
    this.loadUsers();
  }

  pageIndexChanged(page: number) {
    this.currentPage = page;
    this.loadUsers();
  }

  pageSizeChanged(pageSize:number){
    this.currentPage = 1
    this.filter.limit = pageSize
    this.loadUsers();
  }

  disableUser(user: User) {
    this._user.disableUser(user.uid,(res: any) => {
      this.loadUsers()
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  enableUser(user: User) {
    this._user.activeUser(user.uid,(res: any) => {
      this.loadUsers()
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  deleteUser(user: User) {
    this._user.deleteUser(user,(res: any) => {
        this.loadUsers();
    }).catch((e:string) => {
      this._messager.error(e)
    })
  }

  setUserPurchase(user: User){
    const modal: NzModalRef = this._modal.create({
      nzTitle: '设置用户套餐',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: UserPackageFormComponent,
      nzData: {
        user: user,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1024,
    });

    modal.afterClose.subscribe((result: Response) => {
      // console.log(result)
      if (result && result.errno === OK_RES ) {
        // console.log("load users")
        this.loadUsers();
      }
    });
  }

  updateUserPassword(user: User) {
    const modal: NzModalRef = this._modal.create({
      nzTitle: '修改用户密码',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: UserPasswordFormComponent,
      nzData: {
        user: user,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1024,
    });

    modal.afterClose.subscribe((data: any) => {
      if (data) {
      }
    });
  }

  searchUser():void{
    this.currentPage = 1
    this.loadUsers()
  }

  getUserPackageName(user:User):string{
    if (user.package){
      return user.package.pname
    }else{
      return ""
    }
  }
  getUserPackageExpired(user:User):string{
    if (user.package){
      return user.package.expired
    }else{
      return ""
    }
  }

  getUserPackageWarnExpiredRawClass(user:User):string{
    if (user.package){
      if (user.package.expiration <0){
        return "expired"
      }else if (user.package.expiration > 0 && user.package.expiration <= 30){
        return "will_expired"
      }
    }
    return ""
  }

  showUserPackageWarnExpiredComment(user:User):string{
    if (user.package && user.package.expiration){
      if (user.package.expiration > 0){
        return '用户的套餐在"'+user.package.expiration+'"天后过期'
      }else {
        return '用户的套餐已经过期"'+-user.package.expiration+'"天'
      }
    }
    return ""
  }
  showEditUserComment(user:User):string{
    return "修改密码"
  }
  showEditUserPackageComment(user:User):string{
    return "套餐设置"
  }

  showDisableUserComment(user:User):string{
    return "封禁用户"
  }

  showEnableUserComment(user:User):string{
    return "解封用户"
  }

  refresh():void{
    this.total = 0
    this.currentPage = 1
    this.filter.reset()
    this.loadUsers()
  }
}
