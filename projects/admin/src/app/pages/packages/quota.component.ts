import { Component, Input, OnInit } from "@angular/core";
import { UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { Quota } from "projects/admin/src/core/models/package";

@Component({
  selector: 'package-quota-form',
  templateUrl: './quota.component.html',
  styleUrls: []
})
export class QuotaFormComponent implements OnInit {
  @Input() quotaForm!: UntypedFormGroup;
  @Input() quota: Quota | undefined = undefined;

  ngOnInit(): void {
    this.quotaForm.addControl('urlsTrackable', new UntypedFormControl(this.quota ? this.quota.urlsTrackable : -1));
    this.quotaForm.addControl('urlsTotal', new UntypedFormControl(this.quota ? this.quota.urlsTotal :-1));
    this.quotaForm.addControl('urlsDaily', new UntypedFormControl(this.quota ? this.quota.urlsDaily : -1));
    this.quotaForm.addControl('jumpsDaily', new UntypedFormControl(this.quota ? this.quota.jumpsDaily : -1));
  }
}