import { Component, OnInit, inject } from "@angular/core";
import { AbstractControl, UntypedFormBuilder, UntypedFormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { NzMessageService } from "ng-zorro-antd/message";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { NzUploadFile } from "ng-zorro-antd/upload";
import { Domain } from "projects/console/src/core/models/domain";
import { Permission } from "projects/console/src/core/models/package";
import { Response, DomainsResponse, UrlGroupsResponse } from "projects/console/src/core/models/response";
import { UrlGroup } from "projects/console/src/core/models/url";
import { DomainService } from "projects/console/src/core/services/domain.service";
import { UrlService } from "projects/console/src/core/services/url.service";

interface IModalData {
  permission: Permission;
}

@Component({
  selector: 'urls-form',
  templateUrl: './urls.form.html',
  styleUrls: ['./urls.form.less']
})
export class UrlsFormComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);
  readonly fileExtensions: string = '.txt,.csv';
  readonly fileTypes: string = 'text/plain,text/csv';

  permission!: Permission;
  urlsForm!: UntypedFormGroup;
  groups: any = [];
  domains: Domain[] = [];
  loaded: boolean = false;
  loading: boolean = false;

  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _domain: DomainService,
    private _url: UrlService,
  ) {
  }

  ngOnInit(): void {
    this.permission = this.nzModalData.permission;
     
    this.urlsForm = this._formBuilder.group({
      group: [0],
      domain: [0],
      analysis:[false],
      wechat_prompt_browser_enable:[false],
      qq_prompt_browser_enable:[false],
      urls: ['', [Validators.required, this.urlsValidator()]]
    });
    this.loaded = false
    this.loading = true
    this.loadGroups(()=>{
      this.loadDemains(()=>{
        this.loading = false
        this.loaded = true
      })
    });
  }

  loadGroups(callback:any):void{
    var groups: any = [];
    groups.push({ label: '默认', value: 0 });
    this._url.getUrlGroups((res : any) =>{
      if (res !== null && Array.isArray(res)){
        const gs: UrlGroup[] = res as UrlGroup[];
        if (gs) {
          gs.map((group, _) => {
            groups.push({ label: group.gname, value: group.gid });
          });
        }
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(()=>{
      this.groups = groups;
      if (null !== callback) {
        callback()
      }
    })
  }

  loadDemains(callback:any):void{
    this._domain.getDomains((res : any) =>{
      // const resp: DomainsResponse = res as DomainsResponse;
      if (res !== null && Array.isArray(res)) {
        this.domains = res;
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      if (null !== callback) {
        callback()
      }
    });
  }
  urlsValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value) {
        let invalid = false;
        control.value.split(/\r?\n|\r|\n/g).map((url: string) => {
          if (url.length > 0) {
            try {
              new URL(url);
            } catch (err) {
              invalid = true;
            }
          }
        });
        return invalid ? { invalid: true } : null;
      }

      return null;
    };
  }

  extractFileContent = (file: NzUploadFile): boolean => {
    const reader = new FileReader();
    if (file.type === 'text/plain' || file.type === 'text/csv') {
      reader.readAsText(file as any);
    } else {
      this._messager.error('请使用txt或者csv文件');
    }
    reader.onload = () => {
      this.urlsForm.get('urls')?.setValue(reader.result);
      return false;
    };
    return false;
  };

  saveUrls() {
    if (this.urlsForm.valid) {
      this.loading = true;
      const data = {
        ...this.urlsForm.value,
        urls: this.urlsForm.value['urls'].split(/\r?\n|\r|\n/g).filter((u: string) => u.length > 0),
      };
      this._url.saveUrls(data,(res : any) =>{
        this._modal.destroy(res);
      }).catch((e:string) => {
        this._messager.error(e)
      }).finally(() =>{
        this.loading = false;
      });
      // .subscribe((resp: Response) => {
      //   if (resp.error === 0) {
      //     this._modal.destroy(resp);
      //   } else {
      //     this._messager.error(resp.message);
      //   }
      //   this.loading = false;
      // });
    } else {
      Object.values(this.urlsForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}