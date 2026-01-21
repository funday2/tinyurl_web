import { Component, OnInit, ViewContainerRef } from "@angular/core";
import { NzModalRef, NzModalService } from "ng-zorro-antd/modal";
import { UrlTemplate } from "projects/admin/src/core/models/url";
import { TemplateFormComponent } from "./template.form";
import { Response, UrlTemplatesResponse } from "projects/admin/src/core/models/response";
import { UrlService } from "projects/admin/src/core/services/url.service";
import { NzMessageService } from "ng-zorro-antd/message";
import { OK_RES } from "projects/apis/request";

@Component({
  selector: 'app-templates',
  templateUrl: './templates.component.html',
  styleUrls: []
})
export class TemplatesComponent implements OnInit {
  readonly deleteTemplateTips: string = '删除后将不可恢复, 确定删除吗?';

  loading: boolean = false;
  templates: UrlTemplate[] = [];
  total: number = 0;
  pageSize: number = 15;
  currentPage: number = 1;

  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _messager: NzMessageService,
    private _url: UrlService,
  ) {
  }

  ngOnInit(): void {
    this.loadTemplates();
  }

  loadTemplates() {
    this.loading = true;
    this._url.getTemplates({},(res: any) => {
      if (res !== null && res !== undefined && Array.isArray(res.templates)) {
        this.templates = res.templates;
      }else{
        this.templates = []
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  pageIndexChanged(page: number) {
    this.currentPage = page;
    this.loadTemplates();
  }

  newTemplate(template: UrlTemplate | null) {
    const action = template === null ? '新建' : '编辑';
    const modal: NzModalRef = this._modal.create({
      nzTitle: action + '模板',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: TemplateFormComponent,
      nzData: {
        template: template,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1024,
    });

    modal.afterClose.subscribe((data: any) => {
      if (data) {
        this.loadTemplates();
      }
    });
  }

  deleteTemplate(template: UrlTemplate) {
    this._url.deleteTemplate(template,(res: any) => {
        this.loadTemplates();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }
}