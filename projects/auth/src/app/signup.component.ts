import { Component } from '@angular/core';
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { UserService } from '../core/services/user.service';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.less']
})
export class SignUpComponent {
  readonly mobileRegexTag = /(^1(3[0-9]|5[0-3,5-9]|7[1-3,5-8]|8[0-9])\d{8}$)/;

  errorMsg: string = '';
  registerForm!: UntypedFormGroup;

  constructor(
    private _router: Router,
    private _formBuilder: UntypedFormBuilder,
    private _messager: NzMessageService,
    private _user: UserService,
  ) {
  }

  ngOnInit(): void {
    this.registerForm = this._formBuilder.group({
      username: [null, [Validators.required]],
      password: [null, [Validators.required]],
      email: [null, [Validators.email]],
      mobile: [null, [this.mobileValidator()]],
      agree: [null, [Validators.required]]
    });
  }

  mobileValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value) {
        if (this.mobileRegexTag.test(control.value)) {
          return null;
        }

        return {invalid: true};
      }

      return null;
    };
  }

  doRegister(): void {
    this.errorMsg = '';
    // console.log(this.registerForm.value.mobile)
    
    if (this.registerForm.valid) {
      if (this.registerForm.value.mobile === null || this.registerForm.value.mobile === "") {
        //  console.log("delete+"+this.registerForm.value.mobile)
         this.registerForm.removeControl('mobile');
       }
       if (this.registerForm.value.email === null || this.registerForm.value.email === "") {
        //  console.log("delete+"+this.registerForm.value.email)
         this.registerForm.removeControl('email');
       }
      this._user.register(this.registerForm.value,(res : any) => {
          this._messager.success('注册成功', { nzDuration: 2500 }).onClose.subscribe(() => {
            this._router.navigate(['/'], { replaceUrl: true });
          });
        }).catch((e:string) => {
          this._messager.error(e)
        });
    } else {
      Object.values(this.registerForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}