import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { AbstractControl, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { UrlOrigin } from "projects/console/src/core/models/url";

@Component({
  selector: 'url-directlink-form',
  templateUrl: './directlink.component.html',
  styleUrls: []
})
export class UrlDirectLinkFormComponent implements OnInit, OnDestroy {
  @Input() parentForm!: UntypedFormGroup;
  @Input() origin: any| null = null;

  linkForm!: UntypedFormGroup;

  constructor(
    private _formBuilder: UntypedFormBuilder,
  ) {
  }

  ngOnInit(): void {
    this.linkForm = this._formBuilder.group({
      url : new UntypedFormControl(this.origin?.url, [Validators.required, this.urlValidator()]),
    });
    this.parentForm.addControl('origin', this.linkForm);
  }

  ngOnDestroy(): void {
    this.parentForm.removeControl('origin');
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