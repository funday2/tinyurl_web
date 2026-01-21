import { Component, OnInit, inject } from "@angular/core";
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { User } from "projects/admin/src/core/models/user";
import { UserService } from "projects/admin/src/core/services/user.service";
import { Response } from "projects/admin/src/core/models/response";
import { NzMessageService } from "ng-zorro-antd/message";

interface IModalData {
  user: User;
}

@Component({
  selector: 'user-password-form',
  templateUrl: './password.form.html',
  styleUrls: []
})
export class UserPasswordFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);

  user!: User;
  passwordForm!: UntypedFormGroup;

  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _user: UserService,
  ) {
  }

  confirmValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let passValue = control.value;
      if (!passValue) {
        return null;
      }
      let confirmPassValue = this.passwordForm.value['password'];
      if (passValue != confirmPassValue) {
        return { confirm: true };
      }
      return null;
    };
  }

  ngOnInit(): void {
    this.user = this.nzModalData.user;
    this.passwordForm = this._formBuilder.group({
      owner: [this.user.uid],
      password: ['', Validators.required],
      checkPassword: ['', [Validators.required, this.confirmValidator()]],
    });
  }

  save() {
    if (this.passwordForm.valid) {
      const { checkPassword: _, ...data } = this.passwordForm.value;
      this._user.updateUserPassword(data,(res: any) => {
        this._modal.destroy(res);
        this._messager.success('修改成功', { nzDuration: 2500 });
      }).catch((e:string) => {
        this._messager.error(e)
      });
    } else {
      Object.values(this.passwordForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}