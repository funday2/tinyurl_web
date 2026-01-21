import { Component, ElementRef, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { NzModalRef, NzModalService } from "ng-zorro-antd/modal";
import { NzSegmentedOption } from 'ng-zorro-antd/segmented';
import { Response, UrlGroupsResponse } from 'projects/console/src/core/models/response';
import { Url } from 'projects/console/src/core/models/url';
import { UrlService } from 'projects/console/src/core/services/url.service';
import { UrlFormComponent } from './url.form';
import { Permission } from 'projects/console/src/core/models/package';
import { UserService } from 'projects/console/src/core/services/user.service';
import { UrlAnalyzerComponent } from './analyzer.component';
import { NzMessageService } from 'ng-zorro-antd/message';
import { UrlsFormComponent } from './urls.form';
import { OK_RES } from 'projects/apis/request';

@Component({
  selector: 'app-urls',
  templateUrl: './urls.component.html',
  styleUrls: ['./urls.component.less']
})
export class UrlsComponent implements OnInit {
  @ViewChild('download', { static: false }) download!: ElementRef;
  readonly deleteUrlTips = '删除链接后将不可恢复, 确定删除吗?';
  loading: boolean = false;
  permission!: Permission;
  deleting: boolean = false;
  allChecked: boolean = false;
  indeterminate: boolean = false;
  urls: Url[] = [];
  total: number = 0;
  pageSize: number = 10;
  currentPage: number = 1;
  groups: NzSegmentedOption[] = [];
  currentGroup: number = 0;
  selectedUrls = new Set<number>();
  currentStatus:number = 0;
  searchType:number = 0;
  searchKeyword:string = "";
  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _messager: NzMessageService,
    private _url: UrlService,
    private _user: UserService,
  ) {
  }

  ngOnInit(): void {
    this.loadPermission(()=>{
      this.loadUrlGroups(()=>{
        this.loadUrls()
      })
    });
  }

  loadPermission(callback:any) {
    this._user.getUrlPermission((res : any) =>{
      const p  = res as Permission
      if (p){
        this.permission = p
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(()=>{
      callback();
    })
    // .subscribe((resp: UrlPermissionResponse) => {
    //   if (resp.error === 0) {
    //     this.permission = resp.permission;
    //   }
    // });
  }

  loadUrlGroups(callback:any) {
    var _groups: NzSegmentedOption[] = [];
    _groups.push({ label: '全部', value: 0 });
    this._url.getUrlGroups((res : any) =>{
      const resp: UrlGroupsResponse = res as UrlGroupsResponse;
      if (resp && resp.groups) {
        resp.groups.map((group, _) => {
          _groups.push({ label: group.gname, value: group.gid });
        });
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      callback()
    });
    // .subscribe((resp: UrlGroupsResponse) => {
    //   if (resp.error === 0 && resp.groups) {
    //     resp.groups.map((group, _) => {
    //       _groups.push({ label: group.name, value: group.gid });
    //     });
    //     this.loading = false;
    //   }
    // });
    this.groups = _groups;
  }

  groupIndexChange() {
    this.loadUrls();
  }

  loadUrls() {
    this.loading = true;
    this._url.getUrls({
      page: this.currentPage,
      limit: this.pageSize,
      group: this.currentGroup,
      keyword:this.searchKeyword,
      keyword_type:this.searchType,
      status:this.currentStatus,
    },(res : any) =>{
      if (res){
        if (res.urls){
          this.urls = res.urls;
        }else{
          this.urls = [];
        }
        if (res.total){
          this.total = res.total;
        }else{
          this.total = 0;
        }
      }
      this.refreshCheckedStatus();
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }
  search():void{
    this.loadUrls()
  }

  refresh():void{
    this.total = 0
    this.currentStatus = 0
    this.currentPage = 1
    this.searchType = 0
    this.searchKeyword = ""
    this.loadUrls()
  }

  pageIndexChanged(page: number) {
    this.currentPage = page;
    this.loadUrls();
  }
  pageSizeChanged(pageSize:number){
    this.pageSize = pageSize
    this.loadUrls();
  }

  newUrl(url: Url | null) {
    const action = url === null ? '新建' : '编辑';
    const modal: NzModalRef = this._modal.create({
      nzTitle: action + '短链接',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: UrlFormComponent,
      nzData: {
        url: url,
        permission: this.permission,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1152,
    });

    modal.afterClose.subscribe((data:any) => {
      // console.log("4======component"+result.errno )
      if (data) {
        this.loadUrls();
      }
    });
  }

  bulkUrl() {
    const modal: NzModalRef = this._modal.create({
      nzTitle: '批量创建短链接',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: UrlsFormComponent,
      nzData: {
        permission: this.permission,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1152,
    });

    modal.afterClose.subscribe((data: any) => {
      if (data) {
        this.loadUrls();
      }
    });
  }

  deleteUrl(url: Url) {
    this._url.deleteUrl(url,(res : any) =>{
      this.loadUrls();
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  updateSelectedUrls(rid: number, checked: boolean) {
    if (checked) {
      this.selectedUrls.add(rid);
    } else {
      this.selectedUrls.delete(rid);
    }
  }
  exportURL(){
    this.loading = true;
    this._url.getUrls({
      page: 0,
      limit: 10000,
      group: 0,
    },(res : any) =>{
      if (res && res.urls){
        let str = 'no,id,status,group,path,description,type,analysis,url,origin_url,today_pv,today_uv,today_ip,total_pv,total_uv,total_ip,created\n';
      for (let i = 0 ; i < res.urls.length ; i++) {
          let item = res.urls[i] as Url;
          str += (i+1) + ",";
          str += item.rid + ",";
          if (item.status === 1){
            str += "enable" + ",";
          }else{
            str += "disable" + ",";
          }
          if (item.groupName){
            str += item.groupName + ",";
          }else{
            str += "" + ",";
          }
          str += item.path + ",";
          str += item.description + ",";
          str += item.type + ",";
          str += item.analysis + ",";
          str += item.url + ",";
          if (item.origin){
            str += item.origin.url + ",";
          }else{
            str += "" + ",";
          }
          if (item.stats && item.stats.today){
            str += item.stats.today.pv + ",";
            str += item.stats.today.uv + ",";
            str += item.stats.today.ip + ",";
          }else{
            str += "0" + ",";
            str += "0" + ",";
            str += "0" + ",";
          }
          if (item.stats && item.stats.total){
            str += item.stats.total.pv + ",";
            str += item.stats.total.uv + ",";
            str += item.stats.total.ip + ",";
          }else{
            str += "0" + ",";
            str += "0" + ",";
            str += "0" + ",";
          }
          str += `${item.created}`;
          str+='\n';
      }
        let uri = 'data:text/csv;charset=utf-8,\ufeff' + encodeURIComponent(str);
        var downloadElement = document.createElement('a');
        downloadElement.href = uri;
        downloadElement.download = 'tuilian_urls.csv'; //下载后文件名
        document.body.appendChild(downloadElement);
        downloadElement.click(); //点击下载
        document.body.removeChild(downloadElement); //下载完成移除元素
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }
  refreshCheckedStatus() {
    if (this.urls){
      this.allChecked = this.urls.length > 0 && this.urls.every(({ rid }) => this.selectedUrls.has(rid));
      this.indeterminate = this.urls.length > 0 && this.urls.some(({ rid }) => this.selectedUrls.has(rid)) && !this.allChecked;
    }
  }

  onItemChecked(rid: number, checked: boolean): void {
    this.updateSelectedUrls(rid, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean) {
    this.urls.forEach(({ rid }) => this.updateSelectedUrls(rid, checked));
    this.refreshCheckedStatus();
  }

  deleteUrls() {
    this._url.deleteUrls(this.selectedUrls,(res : any) =>{
      this.currentPage = 1;
      this.loadUrls();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  downloadQRcode(url: Url) {
    const canvas = document.getElementById('download')?.querySelector<HTMLCanvasElement>('canvas');
    if (canvas) {
      this.download.nativeElement.href = canvas.toDataURL('image/png');
      this.download.nativeElement.download = `hudao-${url.rid}`;
      const event = new MouseEvent('click');
      this.download.nativeElement.dispatchEvent(event);
    }
  }

  analyze(url: Url) {
    this._modal.create({
      nzTitle: '统计数据',
      nzStyle: { top: '20px' },
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: UrlAnalyzerComponent,
      nzData: {
        url: url,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1152,
    });
  }
  isNormalUrl(url: Url):boolean {
    if ( (url.type&1) === 1){
      return true
    }
    return false
  }

  urlType(type:number):number{
    let res = type & (~(0b1 << 13)) & (~(0b1 << 14));
    return res;
  }
  // setUrlSubType(item:Url):void{
  //   var urlType = this.urlType(item.type)
  //   switch (urlType){
  //     case TINY_URL_TYPE.DEVICE_LINK:
  //       item.subType = TINY_URL_SUB_TYPE.DEVICE_LINK;
  //       break;
  //     case TINY_URL_TYPE.WEIGHT_LINK:
  //       item.subType = TINY_URL_SUB_TYPE.WEIGHT_LINK;
  //       break;
  //     case TINY_URL_TYPE.TIME_LINK:
  //       item.subType = TINY_URL_SUB_TYPE.TIME_LINK;
  //       break;
  //     case TINY_URL_TYPE.REGION_LINK:
  //       item.subType = TINY_URL_SUB_TYPE.REGION_LINK;
  //       break;
  //     case TINY_URL_TYPE.BURN_READED_LINK:
  //       item.subType = TINY_URL_SUB_TYPE.BURN_READED_LINK;
  //       break;
  //     case TINY_URL_TYPE.PASSWORD_LINK:
  //       item.subType = TINY_URL_SUB_TYPE.PASSWORD_LINK;
  //       break;
  //     default:
  //       break;
  //   }
  // }
}