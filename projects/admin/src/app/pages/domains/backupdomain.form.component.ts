import { Component, OnInit, inject } from "@angular/core";
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { NzMessageService } from "ng-zorro-antd/message";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { BackupDomain,  TINY_URL_DOMAIN_TYPE_SYSTEM } from "projects/admin/src/core/models/domain";
import { SEARCH_USER_KEYWORD_TYPE, User, UserFilter } from "projects/admin/src/core/models/user";
import { UserService } from "projects/admin/src/core/services/user.service";
import { BackupDomainService } from "projects/admin/src/core/services/backupdomain.service";

interface IModalData {
  domain: BackupDomain | null;
}
@Component({
  selector: 'backupdomain-form',
  templateUrl: './backupdomain.form.component.html',
  styleUrls: []
})
export class BackupDomainFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);
  readonly fqdnRegexTag = /(?=^.{4,253}$)(^(?!.*-\.)(?:(?!-)[a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,63}$)/;
  readonly domainAddTip = `请将您的域名cname到 cname.tuilian.com`;
  domain!: BackupDomain | null;
  loading: boolean = false;
  searching: boolean = false;
  users: User[] = [];
  domainForm!: UntypedFormGroup;

  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _domain: BackupDomainService,
    private _user: UserService,
  ) {
  }

  ngOnInit(): void {
    this.domain = this.nzModalData.domain;
    this.domainForm = this._formBuilder.group({
      did: [this.domain === null ? 0 : this.domain.did],
      domain: [this.domain === null ? '' : this.domain.domain, this.initValidators()],
      is_need_check:[this.domain === null ? true : this.domain.is_need_check],
      owner: [{value:this.domain === null ? 0 : this.domain.owner,disabled:this.domain === null ? false:true}],
    });
  }

  hostValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value) {
        if (this.fqdnRegexTag.test(control.value)) {
          return null;
        }

        return {invalid: true};
      }

      return null;
    };
  }

  private initValidators(): ValidatorFn[] {
    let validators: ValidatorFn[] = [];

    validators.push(Validators.required);
    validators.push(this.hostValidator());

    return validators;
  }

  saveDomain() {
    if (this.domainForm.valid) {
      this.loading = true;
      this._domain.saveBackupDomain(this.domainForm.value,(res: any) => {
          this._modal.destroy(res);
      }).catch((e:string) => {
        this._messager.error(e)
      }).finally(() =>{
        this.loading = false;
      });
    } else {
      Object.values(this.domainForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
  
  isSystemType(domain:BackupDomain):boolean {
    if ((domain.dtype & TINY_URL_DOMAIN_TYPE_SYSTEM) === TINY_URL_DOMAIN_TYPE_SYSTEM) {
      return true;
    }
    return false;
  }

  searchUser(keyword: string) {
    if (keyword.length > 0) {
      this.searching = true;
      var filter = new UserFilter({limit:0,offset:0})
      filter.keyword_type = SEARCH_USER_KEYWORD_TYPE.USERNAME
      filter.keyword = keyword
      this._user.getUsers(filter,(res: any) => {
        if (res !== null && res !== undefined && (Array.isArray(res.users))){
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
  showIsNeedCheckFieldDesc():string{
    return "是否需要对该域名检测封禁状态"
  }
}