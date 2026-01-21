import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { NzMessageService } from 'ng-zorro-antd/message';
import { TINY_URL_SUB_TYPE, Url, UrlOrigin } from 'projects/admin/src/core/models/url';
import { UrlService } from 'projects/admin/src/core/services/url.service';
import { UrlAnalyzerComponent } from './analyzer.component';
import { NzModalService } from 'ng-zorro-antd/modal';

@Component({
  selector: 'app-urls',
  templateUrl: './urls.component.html',
  styleUrls: ['./urls.component.less']
})
export class UrlsComponent implements OnInit {
  readonly deleteUrlTips = '删除链接后将不可恢复, 确定删除吗?';
  readonly disableUrlTips = '禁用链接后将导致访问不可用, 确定禁用吗?';

  loading: boolean = false;
  urls: Url[] = [];
  total: number = 0;
  currentPage: number = 1;
  pageSize: number = 10;
  currentStatus:number = 0;
  searchType:number = 0;
  searchKeyword:string = "";

  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _url: UrlService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadUrls();
  }

  loadUrls() {
    this.loading = true;
    this._url.getUrls({
      page: this.currentPage,
      limit: this.pageSize,
      keyword:this.searchKeyword,
      keyword_type:this.searchType,
      status:this.currentStatus,
    },(res: any) => {
      if (res !== null && res !== undefined && Array.isArray(res.urls)) {
        this.urls = res.urls;
        this.total = res.total;
      }else{
        this.urls = []
        this.total = 0
      }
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

  deleteUrl(url: Url) {
    this._url.deleteUrl(url,(res: any) => {
        this.loadUrls();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  disableUrl(url: Url) {
    this._url.disableUrl(url,(res: any) => {
        this.loadUrls();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }
  
  enableUrl(url: Url) {
    this._url.enableUrl(url,(res: any) => {
        this.loadUrls();
    }).catch((e:string) => {
      this._messager.error(e)
    });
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

  truncateString(str:string):string {
    if (str.length <= 16) {
      return str;
    } else {
      var  start = str.slice(0, 8);
      var end = str.slice(-8);
      var middle = '***';
      return start + middle + end;
      }
  }

  isDeviceJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.DEVICE_LINK)){
        return true
    }
    return false
  }

  isWeightJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.WEIGHT_LINK)){
        return true
    }
    return false
  }

  isTimeJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.TIME_LINK)){
        return true
    }
    return false
  }

  isRegionJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.REGION_LINK)){
        return true
    }
    return false
  }

  isBurnReadJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.BURN_READED_LINK)){
        return true
    }
    return false
  }

  isPasswordJump(origin:UrlOrigin|null):boolean{
    if ((origin) && (origin.sub_type === TINY_URL_SUB_TYPE.PASSWORD_LINK)){
        return true
    }
    return false
  }
}
