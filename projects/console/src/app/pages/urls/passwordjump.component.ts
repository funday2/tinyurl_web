import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { AbstractControl, UntypedFormControl, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { PasswordLink } from "projects/console/src/core/models/url";

@Component({
  selector: 'url-passwordjump-form',
  templateUrl: './passwordjump.component.html',
  styleUrls: []
})
export class UrlPassowrdJumpFormComponent implements OnInit, OnDestroy {
  @Input() parentForm!: UntypedFormGroup;
  @Input() smart_links: PasswordLink = {} as PasswordLink;
  subLinkForm!: UntypedFormGroup;

  ngOnInit(): void {
    this.subLinkForm = new UntypedFormGroup({
      url:new UntypedFormControl(this.smart_links?.url,[Validators.required, this.urlValidator()]),
      tips: new UntypedFormControl(this.smart_links?.tips),
      password: new UntypedFormControl(this.smart_links?.password),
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