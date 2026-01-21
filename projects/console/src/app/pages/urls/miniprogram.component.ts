import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { UntypedFormControl, UntypedFormGroup, Validators } from "@angular/forms";

@Component({
  selector: 'url-miniprogram-form',
  templateUrl: './miniprogram.component.html',
  styleUrls: []
})
export class UrlMiniProgramFormComponent implements OnInit, OnDestroy {
  @Input() parentForm!: UntypedFormGroup;
  @Input() origin: { id: string; secret: string; path: string; query: string; } | null = null;

  linkForm!: UntypedFormGroup;

  ngOnInit(): void {
    this.linkForm = new UntypedFormGroup({
      id: new UntypedFormControl(this.origin?.id, [Validators.required]),
      secret: new UntypedFormControl(this.origin?.secret, [Validators.required]),
      path: new UntypedFormControl(this.origin?.path),
      query: new UntypedFormControl(this.origin?.query),
    });
    this.parentForm.addControl('origin', this.linkForm);
  }

  ngOnDestroy(): void {
    this.parentForm.removeControl('origin');
  }
}