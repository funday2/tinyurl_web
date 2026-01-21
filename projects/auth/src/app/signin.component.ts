import { Component } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { UserService } from '../core/services/user.service';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.less']
})
export class SignInComponent {
  errorMsg: string = '';
  loginForm!: UntypedFormGroup;

  constructor(
    private _router: Router,
    private _formBuilder: UntypedFormBuilder,
    private _user: UserService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loginForm = this._formBuilder.group({
      username: [null, [Validators.required]],
      password: [null, [Validators.required]],
    });
  }

  doLogin(): void {
    if (this.loginForm.valid) {
      this._user.login(this.loginForm.value,(res : any) =>{
        this._router.navigate(['/']);
      }).catch((e:string) => {
        this._messager.error(e)
      });
    } else {
      Object.values(this.loginForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}