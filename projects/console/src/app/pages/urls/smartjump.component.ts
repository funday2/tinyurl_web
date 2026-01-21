import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { AbstractControl, FormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from "@angular/forms";
import { TimeLike } from "fs";
import { TINY_URL_SUB_TYPE, UrlOrigin } from "projects/console/src/core/models/url";

@Component({
  selector: 'url-smartjump-form',
  templateUrl: './smartjump.component.html',
  styleUrls: []
})
export class UrlSmartJumpFormComponent implements OnInit, OnDestroy {
  @Input() parentForm!: UntypedFormGroup;
  @Input() origin: UrlOrigin | null = null;

  linkForm!: UntypedFormGroup;
  sub_types: any = [
    {label: '设备跳转', value: 1},
    {label: '比例跳转', value: 2},
    {label: '时间跳转', value: 4},
    {label: '区域跳转', value: 8},
    {label: '阅后即焚', value: 16},
    {label: '密码短链', value: 32},
  ];

  constructor(
    private _formBuilder: UntypedFormBuilder,
  ) {
    
  }

  ngOnInit(): void {
    this.linkForm = new UntypedFormGroup({
      sub_type : new UntypedFormControl(this.origin === null? 1: this.origin.sub_type, [Validators.required])
    });
    this.parentForm.addControl('origin', this.linkForm);
  }

  ngOnDestroy(): void {
    this.parentForm.removeControl('origin');
  }

  isDeviceJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.DEVICE_LINK)){
        return true
    }
    return false
  }

  isWeightJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.WEIGHT_LINK)){
        return true
    }
    return false
  }

  isTimeJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.TIME_LINK)){
        return true
    }
    return false
  }

  isRegionJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.REGION_LINK)){
        return true
    }
    return false
  }

  isBurnReadJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.BURN_READED_LINK)){
        return true
    }
    return false
  }

  isPasswordJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.PASSWORD_LINK)){
        return true
    }
    return false
  }
}