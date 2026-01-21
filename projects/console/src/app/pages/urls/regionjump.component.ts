import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import {  AbstractControl, FormArray, UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { RegionLink} from "projects/console/src/core/models/url";

@Component({
  selector: 'url-regionjump-form',
  templateUrl: './regionjump.component.html',
  styleUrls: ['./regionjump.component.less']
})
export class UrlRegionJumpFormComponent implements OnInit, OnDestroy {
  @Input() parentForm!: UntypedFormGroup;
  @Input() smart_links: RegionLink = {} as RegionLink;
  subLinkForm!: UntypedFormGroup;

  regs: string[] = [
    '北京市', '天津市', '河北', '山西', '内蒙古自治区', '辽宁', '吉林', '黑龙江', '上海市',
    '江苏', '浙江', '安徽', '福建', '江西', '山东', '河南', '湖北', '湖南', '广东',
    '广西壮族自治区', '海南', '重庆市', '四川', '贵州', '云南', '西藏自治区', '陕西', '甘肃',
    '青海', '宁夏回族自治区', '新疆维吾尔自治区', '台湾', '香港特别行政区', '澳门特别行政区'
  ];

  constructor(
    private _formBuilder: UntypedFormBuilder,
  ) {
    // this.subLinkForm = this._formBuilder.group({
    //   links: this._formBuilder.array([])
    // });
  }

  ngOnInit(): void {
    this.subLinkForm = new UntypedFormGroup({
      url:new UntypedFormControl(this.smart_links?.url,[Validators.required, this.urlValidator()]),
      links: this._formBuilder.array([])
    });
    this.parentForm.addControl('smart_links', this.subLinkForm);
    if (this.smart_links && this.smart_links.links){
      for(const item of this.smart_links.links){
        const regionLinkGroup = this._formBuilder.group({
          region: [item.region, Validators.required],
          url: [item.url, [Validators.required,this.urlValidator()]]
        });
        this.links.push(regionLinkGroup);
      }
    }else{
      this.addRegionLink()
    }
   
  }

  ngOnDestroy(): void {
    this.parentForm.removeControl('smart_links');
  }
  
  get links(): FormArray {
    return this.subLinkForm.get('links') as FormArray;
  }

  addRegionLink(): void {
    const regionLinkGroup = this._formBuilder.group({
      region: ['北京市', Validators.required],
      url: ['', [Validators.required,this.urlValidator()]]
    });
    this.links.push(regionLinkGroup);
  }

  removeRegionLink(index: number): void {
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
  // onSubmit() {
  //   if (this.subLinkForm.valid) {
  //     // 仅提交 regionLinks 数组的值，而不包含数组的名称
  //     const regionLinksArrayValues = this.subLinkForm.value.regionLinks.map((link: any) => link.url);
  //     this.subLinkForm.patchValue({ regionLinksArrayValues });
  //     console.log(regionLinksArrayValues)
  //     // 执行其他的表单提交操作
  //     // ...
  //   }
  // }
}