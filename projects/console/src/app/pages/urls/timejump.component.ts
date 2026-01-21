import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { AbstractControl, FormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { TimeLike } from "fs";
import { TimeLink } from "projects/console/src/core/models/url";

@Component({
  selector: 'url-timejump-form',
  templateUrl: './timejump.component.html',
  styleUrls: ['./timejump.component.less']
})
export class UrlTimeJumpFormComponent implements OnInit, OnDestroy {
  @Input() parentForm!: UntypedFormGroup;
  @Input() smart_links: TimeLink  = {} as TimeLink;
  subLinkForm!: UntypedFormGroup;

  constructor(
    private _formBuilder: UntypedFormBuilder,
  ) {
  }

  ngOnInit(): void {
    this.subLinkForm = new UntypedFormGroup({
      url:new UntypedFormControl(this.smart_links?.url,[Validators.required, this.urlValidator()]),
      links: this._formBuilder.array([])
    });
    this.parentForm.addControl('smart_links', this.subLinkForm);
    if (this.smart_links && this.smart_links.links){
      for(const item of this.smart_links.links){
        const timeLinkGroup = this._formBuilder.group({
          begin: [item.begin, Validators.required],
          end: [item.end, [Validators.required, this.validateEndTime]],
          url: [item.url, [Validators.required, this.urlValidator()]]
        });
        this.links.push(timeLinkGroup);
      }
    }else{
      this.addTimeLink()
    }
    
  }

  ngOnDestroy(): void {
    this.parentForm.removeControl('smart_links');
  }
  
  get links(): FormArray {
    return this.subLinkForm.get('links') as FormArray;
  }

  addTimeLink(): void {
    const timeLinkGroup = this._formBuilder.group({
      begin: ['06:00', Validators.required],
      end: ['11:00', [Validators.required, this.validateEndTime]],
      url: ['', [Validators.required, this.urlValidator()]]
    });
    this.links.push(timeLinkGroup);
  }

  removeTimeLink(index: number): void {
    this.links.removeAt(index);
  }

  validateEndTime(control: AbstractControl): { [key: string]: any } | null {
    const startTime = control?.parent?.get('begin')?.value;
    const endTime = control?.value;
    if (startTime && endTime) {
      if (startTime >= endTime) {
        return { endTimeInvalid: true };
      }
    }
    return null;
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