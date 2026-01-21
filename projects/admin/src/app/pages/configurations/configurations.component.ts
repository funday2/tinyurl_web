import { Component, OnInit, inject } from "@angular/core";
import {  UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";

@Component({
  selector: 'app-configurations',
  templateUrl: './configurations.component.html',
  styleUrls: ['./configurations.component.less']
})
export class ConfigurationsComponent implements OnInit {
  loading: boolean = false;
  loaded: boolean = false;
  configurationForm!: UntypedFormGroup;
  types: any = [
    {label: '数据清理配置', value: 1,enable:true, tips:""},
    {label: '域名检测配置', value: 2,enable:true, tips:""},
  ];
  constructor(
    private _formBuilder: UntypedFormBuilder,
  ) {
  }

  ngOnInit(): void {
    this.configurationForm = this._formBuilder.group({
      type: [1],
    });
    this.loading = false
    this.loaded = true
  }
}