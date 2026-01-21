import { Component, OnInit, inject } from "@angular/core";
import { FormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { UrlPackage } from "projects/admin/src/core/models/package";
import { PackageService } from "projects/admin/src/core/services/package.service";
import { Response } from "projects/admin/src/core/models/response";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { NzMessageService } from "ng-zorro-antd/message";

interface IModalData {
  package: UrlPackage | null;
}

@Component({
  selector: 'app-package-from',
  templateUrl: './form.component.html',
  styleUrls: []
})
export class PackageFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);

  package!: UrlPackage | null;
  loading: boolean = false;
  packageForm!: UntypedFormGroup;
  permissionForm!: UntypedFormGroup;
  quotaForm!: UntypedFormGroup;

  constructor(
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _formBuilder: UntypedFormBuilder,
    private _package: PackageService,
  ) {

  }

  ngOnInit(): void {
    this.package = this.nzModalData.package;
    this.packageForm = this._formBuilder.group({
      pid: [this.package === null ? 0 : this.package.pid],
      pname: [this.package === null ? '' : this.package.pname],
      level: [this.package === null ? 0 : this.package.level],
    });
    this.permissionForm = new UntypedFormGroup({});
    this.quotaForm = new UntypedFormGroup({});
    this.packageForm.addControl('permission', this.permissionForm);
    this.packageForm.addControl('quota', this.quotaForm);
    this.packageForm.addControl('prices', this._formBuilder.array([]));

    if (this.package && this.package.prices){
      for(const item of this.package.prices){
        const priceGroup = this._formBuilder.group({
          duration: [item.duration, [Validators.required]],
          current: [item.current, [Validators.required]]
        });
        this.pricesControls.push(priceGroup);
      }
    }else{
      this.addPrice()
      return
    } 
  }

  get pricesControls(): FormArray {
    return this.packageForm.get('prices') as FormArray;
  }

  addPrice(): void {
    const priceGroup = this._formBuilder.group({
      duration: [1, [Validators.required]],
      current: [1, [Validators.required]]
    });
    this.pricesControls.push(priceGroup);
  }

  removePrice(index: number): void {
    this.pricesControls.removeAt(index);
  }
  
  savePackage() {
    if (this.packageForm.valid) {
      this.loading = true;
      this._package.savePackage(this.packageForm.value,(res: Response) => {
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
