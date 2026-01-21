import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { UrlGroupFormComponent } from '../urlgroups/urlgroup.form';
import { UrlGroup } from 'projects/console/src/core/models/url';
import { Response, UrlGroupsResponse } from 'projects/console/src/core/models/response';
import { UrlService } from 'projects/console/src/core/services/url.service';
import { NzMessageService } from "ng-zorro-antd/message";
import { OK_RES } from 'projects/apis/request';

@Component({
  selector: 'app-urlgroups',
  templateUrl: './urlgroups.component.html',
  styleUrls: []
})
export class UrlGroupsComponent implements OnInit {
  readonly deleteGroupTips = '删除链接组后将不可恢复, 确定删除吗?';
  loading: boolean = false;
  groups: UrlGroup[] = [];

  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _url: UrlService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadUrlGroups();
  }

  loadUrlGroups() {
    this.loading = true;
    this._url.getUrlGroups((res : any) =>{
      if (res && Array.isArray(res)){
        this.groups = res
      }else{
        this.groups = []
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
    // .subscribe((resp: UrlGroupsResponse) => {
    //   if (resp.error === 0) {
    //     this.groups = resp.groups;
    //   }
    //   this.loading = false;
    // });
  }

  newUrlGroup(group: UrlGroup | null) {
    const action = group === null ? '新建' : '编辑';
    const modal: NzModalRef = this._modal.create({
      nzTitle: action + '分组',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: UrlGroupFormComponent,
      nzData: {
        group: group,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1024,
    });

    modal.afterClose.subscribe((resp: Response) => {
      if (resp && resp.errno === OK_RES ) {
        this.loadUrlGroups();
      }
    });
  }

  deleteUrlGroup(group: UrlGroup) {
    this._url.deleteUrlGroup(group,(res : any) =>{
      this.loadUrlGroups();
    }).catch((e:string) => {
      this._messager.error(e)
    });
    // .subscribe((resp: Response) => {
    //   if (resp && resp.error === 0) {
    //     this.loadUrlGroups();
    //   }
    // });
  }
}