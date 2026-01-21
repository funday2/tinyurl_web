import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { AbstractControl, FormArray, FormControl, FormGroup, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { WeightLink } from "projects/console/src/core/models/url";

@Component({
  selector: 'url-weightjump-form',
  templateUrl: './weightjump.component.html',
  styleUrls: ['./weightjump.component.less']
})
export class UrlWeightJumpFormComponent implements OnInit, OnDestroy {
  @Input() parentForm!: UntypedFormGroup;
  @Input() smart_links: WeightLink = {} as WeightLink;

  subLinkForm!: UntypedFormGroup;

  constructor(
    private _formBuilder: UntypedFormBuilder,
  ) {
  }

  ngOnInit(): void {
    this.subLinkForm = new UntypedFormGroup({
      links: this._formBuilder.array([])
    });
    this.parentForm.addControl('smart_links', this.subLinkForm);
    if (this.smart_links && this.smart_links.links){
      for(const item of this.smart_links.links){
        const weightLinkGroup = this._formBuilder.group({
          weight: [item.weight, [Validators.required]],
          url: [item.url, [Validators.required, this.urlValidator()]]
        });
        this.links.push(weightLinkGroup);
      }
    }else{
      this.addWeightLink()
      return
    }
    
  }

  ngOnDestroy(): void {
    this.parentForm.removeControl('smart_links');
  }

  get links(): FormArray {
    return this.subLinkForm.get('links') as FormArray;
  }

  addWeightLink(): void {
    const weightLinkGroup = this._formBuilder.group({
      weight: ['30', [Validators.required]],
      url: ['', [Validators.required, this.urlValidator()]]
    });
    this.links.push(weightLinkGroup);
  }

  removeWeightLink(index: number): void {
    this.links.removeAt(index);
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