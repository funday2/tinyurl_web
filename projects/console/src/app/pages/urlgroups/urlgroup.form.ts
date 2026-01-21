import { Component, OnInit, inject } from "@angular/core";
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { NzMessageService } from "ng-zorro-antd/message";
import { UrlGroup } from "projects/console/src/core/models/url";
import { UrlService } from "projects/console/src/core/services/url.service";
import { Response } from "projects/console/src/core/models/response";

interface IModalData {
  group: UrlGroup | null;
}

@Component({
  selector: 'urlgroup-form',
  templateUrl: './urlgroup.form.html',
  styleUrls: []
})
export class UrlGroupFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);
  readonly groupNameRegexTag = /^[A-Za-z0-9\u4e00-\u9fa5]+$/;

  group!: UrlGroup | null;
  loading: boolean = false;
  groupForm!: UntypedFormGroup;

  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _url: UrlService,
  ) {
  }

  ngOnInit(): void {
    this.group = this.nzModalData.group;
    this.groupForm = this._formBuilder.group({
      gid: [this.group === null ? 0 : this.group.gid],
      gname: [this.group === null ? '' : this.group.gname, [Validators.required, this.nameValidator()]],
    });
  }

  nameValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value) {
        if (this.groupNameRegexTag.test(control.value)) {
          return null;
        }

        return {invalid: true};
      }

      return null;
    };
  }

  saveGroup() {
    if (this.groupForm.valid) {
      this.loading = true;
      this._url.saveUrlGroup(this.groupForm.value,(res : any) =>{
        this._modal.destroy(res);
        // location.reload(); // 重新加载页面示例
      }).catch((e:string) => {
        this._messager.error(e)
      }).finally(() =>{
        this.loading = false;
      });
      this.loading = false;
    } else {
      Object.values(this.groupForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}