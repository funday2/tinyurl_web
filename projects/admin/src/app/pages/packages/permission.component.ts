import { Component, Input, OnInit } from "@angular/core";
import { UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { Permission } from "projects/admin/src/core/models/package";

@Component({
  selector: 'package-permission-form',
  templateUrl: './permission.component.html',
  styleUrls: []
})
export class PermissionFormComponent implements OnInit {
  @Input() permissionForm!: UntypedFormGroup;
  @Input() permission: Permission | undefined = undefined;

  ngOnInit(): void {
    this.permissionForm.addControl('bulkCreate', new UntypedFormControl(this.permission? this.permission.bulkCreate : false));
    this.permissionForm.addControl('apiAccess', new UntypedFormControl(this.permission? this.permission.apiAccess : false));
    this.permissionForm.addControl('editLink', new UntypedFormControl(this.permission? this.permission.editLink : false));
    this.permissionForm.addControl('advanceLink', new UntypedFormControl(this.permission? this.permission.advanceLink : false));
    this.permissionForm.addControl('customLink', new UntypedFormControl(this.permission? this.permission.customLink : false));
    this.permissionForm.addControl('miniProgram', new UntypedFormControl(this.permission? this.permission.miniProgram : false));
    this.permissionForm.addControl('privateDomain', new UntypedFormControl(this.permission? this.permission.privateDomain : false));
  }
}