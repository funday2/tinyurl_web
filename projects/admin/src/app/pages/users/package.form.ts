import { Component, OnInit, inject } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { NzMessageService } from "ng-zorro-antd/message";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { UrlPackage } from "projects/admin/src/core/models/package";
import { Response, PackagesResponse } from "projects/admin/src/core/models/response";
import { User } from "projects/admin/src/core/models/user";
import { PackageService } from "projects/admin/src/core/services/package.service";
import { UserService } from "projects/admin/src/core/services/user.service";

interface IModalData {
  user: User;
}

@Component({
  selector: 'user-package-form',
  templateUrl: './package.form.html',
  styleUrls: []
})
export class UserPackageFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);

  user!: User;
  loading: boolean = false;
  packages: UrlPackage[] = [];
  packageForm!: UntypedFormGroup;

  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _package: PackageService,
    private _user: UserService,
  ) {
  }

  ngOnInit(): void {
    this.user = this.nzModalData.user;
    this.packageForm = this._formBuilder.group({
      owner: [this.user.uid],
      package: [0],
      duration: [1],
    });
    this.loadPackages()
  }
  
  loadPackages() {
    this.loading = true;
    this._package.getPackages((res: any) => {
      if (res !== null && res !== undefined && Array.isArray(res)) {
        this.packages = res;
      }else{
        this.packages = []
      }
      this.packageForm = this._formBuilder.group({
        owner: [this.user.uid],
        package: [this.packages.length > 0 ? this.packages[0].pid : null],
        duration: [1],
      });
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  save() {
    if (this.packageForm.valid) {
      this.loading = true;
      this._user.setUserPurchase(this.packageForm.value,(res: any) => {
        this._modal.destroy(res);
      }).catch((e:string) => {
        this._messager.error(e)
      }).finally(() =>{
        this.loading = false;
      });
    } else {
      Object.values(this.packageForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}