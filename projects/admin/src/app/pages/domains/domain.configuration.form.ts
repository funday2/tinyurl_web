import { Component, OnInit, inject } from "@angular/core";
import {  UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";

@Component({
  selector: 'domain-configuration',
  templateUrl: './domain.configuration.form.html',
  styleUrls: ['./domain.configuration.form.less']
})
export class DomainConfigurationFromComponent implements OnInit {
  loading: boolean = false;
  loaded: boolean = false;
  domainConfigForm!: UntypedFormGroup;
  types: any = [
    {label: '当前域名', value: 1,enable:true, tips:""},
    {label: '备用域名', value: 2,enable:true, tips:""},
    {label: '域名检测结果', value: 3,enable:true, tips:""},
  ];
  constructor(
    private _formBuilder: UntypedFormBuilder,
  ) {
  }

  ngOnInit(): void {
    this.domainConfigForm = this._formBuilder.group({
      type: [1],
    });
    this.loading = false
    this.loaded = true
  }
}