import { Component, OnInit, inject } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { NzMessageService } from "ng-zorro-antd/message";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { Response, UsersResponse } from "projects/admin/src/core/models/response";
import { UrlTemplate } from "projects/admin/src/core/models/url";
import { SEARCH_USER_KEYWORD_TYPE, User, UserFilter } from "projects/admin/src/core/models/user";
import { UrlService } from "projects/admin/src/core/services/url.service";
import { UserService } from "projects/admin/src/core/services/user.service";

interface IModalData {
  template: UrlTemplate | null;
}

@Component({
  selector: 'template-form',
  templateUrl: './template.form.html',
  styleUrls: []
})
export class TemplateFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);

  template: UrlTemplate | null = null;
  searching: boolean = false;
  loading: boolean = false;
  users: User[] = [];
  templateForm!: UntypedFormGroup;
  curTemplateType:number = 1;
  curTemplateOwner:number = 0;
  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _user: UserService,
    private _url: UrlService,
  ) {

  }

  ngOnInit(): void {
    this.template = this.nzModalData.template;
    this.initCurTemplateType()
    this.initCurTemplateOwner()
    this.templateForm = this._formBuilder.group({
      tid: [this.template === null ? 0 : this.template.tid],
      name: [this.template === null ? '' : this.template.name],
      owner: [this.template === null ? 0 : this.template.owner],
      ttype: [this.template === null ? 1 : this.template.ttype === 0?1:this.template.ttype],
      content: [this.template === null ? '' : this.template.content],
    });
  }

  searchUser(keyword: string) {
    if (keyword.length > 0) {
      this.searching = true;
      var filter = new UserFilter({limit:0,offset:0})
      filter.keyword_type = SEARCH_USER_KEYWORD_TYPE.USERNAME
      filter.keyword = keyword
      this._user.getUsers(filter,(res: any) => {
        if (res !== null && res !== undefined && Array.isArray(res.users)) {
          this.users = res.users;
        }else{
          this.users = []
        }
      }).catch((e:string) => {
        this._messager.error(e)
      }).finally(() =>{
        this.searching = false;
      });
    }
  }

  saveTemplate() {
    if (this.templateForm.valid) {
      this.loading = true;
      this._url.saveTemplate(this.templateForm.value,(res: any) => {
        this._modal.destroy(res);
      }).catch((e:string) => {
        this._messager.error(e)
      }).finally(() =>{
        this.loading = false;
      });
    } else {
      Object.values(this.templateForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  initCurTemplateType():void{
    if (this.template === null || this.template.ttype === undefined) {
      this.curTemplateType = 1
    }else{
      this.curTemplateType = this.template.ttype
    } 
  }

  initCurTemplateOwner():void{
    if (this.template === null || this.template.owner === undefined) {
      this.curTemplateOwner = 0
    }else{
      this.curTemplateOwner = this.template.owner
      const newUser: User = { 
        uid:this.template.owner, 
        username: this.template.ownerName,
        email:"",
        mobile:"",
        created_at: "",
        register_ip:"",
        status: 1,
        package_id:0,
        purchased:"",
        expired:"",
        duration:0,
        package: null };
      this.users.push(newUser);
    }
  }
}