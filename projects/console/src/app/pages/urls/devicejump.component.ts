import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { AbstractControl, UntypedFormControl, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { DevceLink } from "projects/console/src/core/models/url";

@Component({
  selector: 'url-devicejump-form',
  templateUrl: './devicejump.component.html',
  styleUrls: []
})
export class UrlDeviceJumpFormComponent implements OnInit, OnDestroy {
  @Input() parentForm!: UntypedFormGroup;
  @Input() smart_links: DevceLink | null = null;

  subLinkForm!: UntypedFormGroup;

  ngOnInit(): void {
    this.subLinkForm = new UntypedFormGroup({
      url:new UntypedFormControl(this.smart_links?.url,[Validators.required, this.urlValidator()]),
      pc: new UntypedFormControl(this.smart_links?.pc,[this.urlValidator()]),
      android: new UntypedFormControl(this.smart_links?.android,[this.urlValidator()]),
      iphone: new UntypedFormControl(this.smart_links?.iphone,[this.urlValidator()]),
      mac: new UntypedFormControl(this.smart_links?.mac,[this.urlValidator()]),
      ipad: new UntypedFormControl(this.smart_links?.ipad,[this.urlValidator()]),
    });
    this.parentForm.addControl('smart_links', this.subLinkForm);
  }

  ngOnDestroy(): void {
    this.parentForm.removeControl('smart_links');
  }

  urlValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value) {
        try {
          new URL(control.value);
          return null;
        } catch (err) {
          return {invalid: true};
        }
      }

      return null;
    };
  }
}