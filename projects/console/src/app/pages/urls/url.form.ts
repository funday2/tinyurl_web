import { Component, OnInit, inject } from "@angular/core";
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, ValidatorFn } from "@angular/forms";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { NzMessageService } from "ng-zorro-antd/message";
import { TINY_URL_TYPE, Url, UrlGroup } from "projects/console/src/core/models/url";
import { UrlService } from "projects/console/src/core/services/url.service";
import { DomainService } from "projects/console/src/core/services/domain.service";
import { Domain } from "projects/console/src/core/models/domain";
import { Permission } from "projects/console/src/core/models/package";

interface IModalData {
  url: Url | null;
  permission: Permission;
}

@Component({
  selector: 'url-form',
  templateUrl: './url.form.html',
  styleUrls: ['./url.form.less']
})
export class UrlFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);
  readonly urlPathRegexTag = /^[a-zA-Z0-9]{1,16}$/;

  url!: Url | null;
  editing: boolean = false;
  permission!: Permission;
  loading: boolean = false;
  loaded: boolean = false;
  urlForm!: UntypedFormGroup;
  linkForm!: UntypedFormGroup;
  types: any = [
    {label: '普通类型', value: 1, enable:true, tips:""},
  ];
  groups: any = [];
  domains: Domain[] = [];

  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _domain: DomainService,
    private _url: UrlService,
  ) {
  }

  ngOnInit(): void {
    this.url = this.nzModalData.url;
    this.permission = this.nzModalData.permission;
    this.editing = this.url !== null;
    if (this.permission && this.permission.miniProgram) {
      this.types.push({label: '微信小程序', value: 2, enable:true, tips:""});
    }else{
      this.types.push({label: '微信小程序', value: 2, enable:false, tips:"套餐权限不够"});
    }
    if (this.permission && this.permission.advanceLink){
      this.types.push({label: '智能跳转', value: 4, enable:true, tips:""});
    }else{
      this.types.push({label: '智能跳转', value: 4, enable:false, tips:"套餐权限不够"});
    }
    this.urlForm = this._formBuilder.group({
      rid: [this.url === null ? 0 : this.url.rid],
      domain: [{value: this.url === null ? 0 : this.url.domain, disabled: this.editing}],
      path: [{value: this.url === null ? '' : this.url.path, disabled: this.editing}, [this.urlPathValidator()]],
      rgroup: [this.url === null ? 0 : this.url.rgroup],
      type: [this.url === null ? 1 : this.urlType(this.url.type)],
      description: [this.url === null ? '' : this.url.description],
      analysis:[this.url === null ? false : this.url.analysis],
      wechat_prompt_browser_enable:[this.url === null ? false : this.url.wechat_prompt_browser_enable],
      qq_prompt_browser_enable:[this.url === null ? false : this.url.qq_prompt_browser_enable],
      status:  [this.url === null ? 2 : this.url.status],
    });
    this.loadGroups(()=>{
      this.loadDemains(()=>{
        this.loaded = true
      })
    })
  }

  loadGroups(callback:any):void{
    var groups: any = [];
    groups.push({label: '默认', value: 0});
    this._url.getUrlGroups((res : any) =>{
      if (!res || !Array.isArray(res)){
        return
      }
      const gs: UrlGroup[] = res as UrlGroup[];
      if (gs) {
        gs.map((group, _) => {
          groups.push({label: group.gname, value: group.gid});
        });
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(()=>{
      this.groups = groups;
      if (null !== callback) {
        callback()
      }
    })
  }

  loadDemains(callback:any):void{
    this._domain.getDomains((res : any) =>{
      if (res && Array.isArray(res)) {
        this.domains = res;
      }else{
        this.domains = [];
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      if (null !== callback) {
        callback()
      }
    });
  }

  saveUrl() {
    if (this.urlForm.valid) {
      this.loading = true;
      if (this.isCustomPathType()){
        if (this.urlForm.value.type !== undefined) {
          this.urlForm.value.type = this.urlForm.value.type | TINY_URL_TYPE.CUSTOM_PATH
        }
      }
      this._url.saveUrl(this.urlForm.value,(res: any) =>{
        // console.log("2======form"+res )
        this._modal.destroy(res);
      }).catch((e:string) => {
        this._messager.error(e)
      }).finally(() =>{
        this.loading = false;
      });
    } else {
      Object.values(this.urlForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  urlPathValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value) {
        if (this.urlPathRegexTag.test(control.value)) {
          return null;
        }

        return {invalid: true};
      }

      return null;
    };
  }

  urlType(type:number):number{
    let res = type & (~(0b1 << 13)) & (~(0b1 << 14));
    return res;
  }
  isCustomPathType():boolean{
    if (this.url){
      if ( (this.url.type & TINY_URL_TYPE.CUSTOM_PATH) === TINY_URL_TYPE.CUSTOM_PATH){
        return true
      }
    }
    return false
  }
}