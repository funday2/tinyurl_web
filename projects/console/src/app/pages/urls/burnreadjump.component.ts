import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { AbstractControl, UntypedFormControl, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { BurnReadLink } from "projects/console/src/core/models/url";

@Component({
  selector: 'url-burnreadjump-form',
  templateUrl: './burnreadjump.component.html',
  styleUrls: []
})
export class UrlBurnReadJumpFormComponent implements OnInit, OnDestroy {
  @Input() parentForm!: UntypedFormGroup;
  @Input() smart_links: BurnReadLink = {} as BurnReadLink;
  timeFormat = 'yyyy-MM-dd HH:mm:ss';
  subLinkForm!: UntypedFormGroup;

  ngOnInit(): void {
    this.subLinkForm = new UntypedFormGroup({
      url:new UntypedFormControl(this.smart_links?.url,[Validators.required, this.urlValidator()]),
      limit: new UntypedFormControl(this.smart_links?.limit),
      end_at: new UntypedFormControl(this.smart_links?.end_at),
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