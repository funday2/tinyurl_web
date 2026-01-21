import { Component, OnInit, inject } from "@angular/core";
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { NzMessageService } from "ng-zorro-antd/message";
import {  DomainDetectTaskService } from "projects/admin/src/core/services/domaindetecttask.service";
import {  DomainDetectTask } from "projects/admin/src/core/models/domaindetecttask";
import { DomainDetectServiceProvider } from "projects/admin/src/core/models/domaindetectserviceprovider";

interface IModalData {
  Robot: DomainDetectTask | null;
  ServiceProviders:DomainDetectServiceProvider[];
}

@Component({
  selector: 'domaindetecttask-form',
  templateUrl: './detectdomaintask.form.html',
  styleUrls: ['./detectdomaintask.form.less']
})
export class DomainDetectTaskFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);

  robotForm!: UntypedFormGroup;
  robot!: DomainDetectTask | null;
  isForView: boolean = false;
  loading: boolean = false;
  loaded: boolean = false;
  searching: boolean = false;
  serviceProviders:DomainDetectServiceProvider[] = []
  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _robot: DomainDetectTaskService,
  ) {
  }

  ngOnInit(): void {
    this.robot = this.nzModalData.Robot;
    this.serviceProviders = this.nzModalData.ServiceProviders
    this.isForView = this.robot !== null && this.robot.status === 1;
    this.robotForm = this._formBuilder.group({
      id: [this.robot === null ? 0 : (this.robot.status === 4? 0:this.robot.id)],
      server_group: [{value: this.robot === null ? "main" : this.robot.server_group,disabled: this.isForView},[Validators.required]],
      service_provider: [{value:this.robot === null ? 1 : this.robot.service_provider,disabled: this.isForView},[Validators.required,this.serviceProviderValidator()]],
      scan_gap: [{value:this.robot === null ? 60*5 : this.robot.scan_gap,disabled: this.isForView},[Validators.required]],
      is_auto: [{value:this.robot === null ? true : this.robot.is_auto,disabled: this.isForView}],
      is_delete_backup: [{value:this.robot === null ? false : this.robot.is_delete_backup,disabled: this.isForView}],
      enable: [this.robot === null ? true : this.robot.status===1],
    });
    this.loaded = true
  }

  saveRobot() {
    if (this.robotForm.valid) {
      this.loading = true;
      let formValue = {...this.robotForm.value};
      if (formValue.enable == true){
        formValue.status = 1
      }else{
        formValue.status = 2
      }
      delete formValue.enable
      this._robot.saveRobot(formValue,(res: any) =>{
        // console.log("2======form"+res )
        this._modal.destroy(res);
      }).catch((e:string) => {
        this._messager.error(e)
      }).finally(() =>{
        this.loading = false;
      });
    } else {
      Object.values(this.robotForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  serviceProviderValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      try {
        const value = control.value;
  
        if (value !== null && value !== undefined) {
          const provider = Number(value);
  
          if (!isNaN(provider) && provider > 0) {
            return null; // No error, value is valid
          } else {
            return { invalid: true }; // Value is not a valid provider
          }
        }
        
        return null; // No error if value is null or undefined
      } catch (err) {
        return { invalid: true }; // Error occurred during validation
      }
    };
  }

  showAutoFieldDesc():string{
    return "当检测到域名被拦截后，是否自动替换备用域名"
  }
  showDeleteBackupFieldDesc():string{
    return "当检测到域名被拦截并完成自动替换备用域名后,是否将备用域名永久删除.如果不删除,系统会标记备用域名的使用量"
  }
}