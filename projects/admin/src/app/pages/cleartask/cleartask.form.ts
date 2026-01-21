import { Component, OnInit, inject } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { NzMessageService } from "ng-zorro-antd/message";
import { UrlClearTask } from "projects/admin/src/core/models/cleartask";
import { ClearTaskService } from "projects/admin/src/core/services/cleartask.service";

interface IModalData {
  Robot: UrlClearTask | null;
}

@Component({
  selector: 'cleartask-form',
  templateUrl: './cleartask.form.html',
  styleUrls: ['./cleartask.form.less']
})
export class UrlClearTaskFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);

  robotForm!: UntypedFormGroup;
  robot!: UrlClearTask | null;
  editing: boolean = false;
  loading: boolean = false;
  loaded: boolean = false;
  searching: boolean = false;
  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _robot: ClearTaskService,
  ) {
  }

  ngOnInit(): void {
    this.robot = this.nzModalData.Robot;
    this.editing = this.robot !== null && this.robot.status === 1;

    this.robotForm = this._formBuilder.group({
      tid: [this.robot === null ? 0 : (this.robot.status === 4? 0:this.robot.tid)],
      server_group: [{value: this.robot === null ? "main" : this.robot.server_group,disabled: this.editing},[Validators.required]],
      begin_at: [{value:this.robot === null ? 2 : this.robot.begin_at,disabled: this.editing}],
      frequency: [{value:this.robot === null ? 24 : this.robot.frequency,disabled: this.editing},[Validators.required]],
      // exchange_name: [this.robot === null ? '' : this.robot.exchange_name],
      retention_time: [{value:this.robot === null ? 30*24 : this.robot.retention_time,disabled: this.editing},[Validators.required]],
      enable: [this.robot === null ? true : this.robot.status===1],
      clear_type: [{value:this.robot === null ? 1 : this.robot.clear_type,disabled: this.editing}],
      uid: [{value:this.robot === null ? 0 : this.robot.uid,disabled: this.editing}],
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
}