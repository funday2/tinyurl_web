import { Component, OnInit, inject } from "@angular/core";
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { Domain } from "projects/console/src/core/models/domain";
import { DomainService } from "projects/console/src/core/services/domain.service";
// import { Response } from 'projects/console/src/core/models/response';
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { NzMessageService } from "ng-zorro-antd/message";

interface IModalData {
  domain: Domain | null;
}

@Component({
  selector: 'domain-form',
  templateUrl: './domain.form.html',
  styleUrls: []
})
export class DomainFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);
  readonly fqdnRegexTag = /(?=^.{4,253}$)(^(?!.*-\.)(?:(?!-)[a-zA-Z0-9-]{1,63}\.)+[a-zA-Z]{2,63}$)/;
  readonly domainAddTip = `请将您的域名cname到 cname.tuilian.com`;

  domain: Domain | null = null;
  loading: boolean = false;
  domainForm!: UntypedFormGroup;

  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _domain: DomainService,
  ) {
  }

  ngOnInit(): void {
    this.domain = this.nzModalData.domain;
    this.domainForm = this._formBuilder.group({
      did: [this.domain === null ? 0 : this.domain.did],
      domain: [this.domain === null ? '' : this.domain.domain, this.initValidators()],
      redirection: [this.domain === null ? '' : this.domain.redirection],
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
      this._domain.saveDomain(this.domainForm.value,(res : any) =>{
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
}