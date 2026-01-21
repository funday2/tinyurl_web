import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { Domain, TINY_URL_DOMAIN_TYPE_CUSTOM, TINY_URL_DOMAIN_TYPE_SYSTEM, } from 'projects/admin/src/core/models/domain';
import { Response } from 'projects/admin/src/core/models/response';
import { DomainService } from 'projects/admin/src/core/services/domain.service';
import { DomainFormComponent } from './domain.form.component';
import { NzMessageService } from 'ng-zorro-antd/message';
import { OK_RES } from 'projects/apis/request';

@Component({
  selector: 'app-domains',
  templateUrl: './domains.component.html',
  styleUrls: ['./domains.component.less']
})
export class DomainsComponent implements OnInit {
  readonly deleteDomainTips = '删除域名后将删除全部关联的短链接, 确定删除吗?';
  readonly disableDomainTips = '域名禁用后导致跟域名关联的所有短链接不可访问, 确定禁用吗?';

  loading: boolean = false;
  domains: Domain[] = [];
  total: number = 0;
  currentPage: number = 1;
  pageSize: number = 20;
  currentStatus:number = 0;

  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _domain: DomainService,
    private _messager:NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadDomains();
  }

  loadDomains() {
    this.loading = true;
    this._domain.getDomains({
      page: this.currentPage,
      limit: this.pageSize,
      status:this.currentStatus},(res: any) => {
      if (res !== null && Array.isArray(res.domains)) {
        this.domains = res.domains;
        this.total = res.total;
      }else{
        this.domains = [];
        this.total = 0;
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  pageIndexChanged(page: number) {
    this.currentPage = page;
    this.loadDomains();
  }

  onStatusSelect(status:number):void{
    this.currentPage = 1
    this.currentStatus = status
    this.loadDomains();
  }

  newDomain(domain: Domain | null) {
    const action = domain === null ? '新建' : '编辑';
    const modal: NzModalRef = this._modal.create({
      nzTitle: action + '域名',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: DomainFormComponent,
      nzData: {
        domain: domain,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1024,
    });

    modal.afterClose.subscribe((result: Response) => {
      if (result && result.errno=== OK_RES) {
        this.loadDomains();
      }
    });
  }

  deleteDomain(domain: Domain) {
    this._domain.deleteDomain(domain,(resp: any) => {
        this.loadDomains();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  disableDomain(domain: Domain) {
    this._domain.disableDomain(domain,(resp: any) => {
        this.loadDomains();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }
  
  enableDomain(domain: Domain) {
    this._domain.enableDomain(domain,(resp: any) => {
        this.loadDomains();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  isSystemType(domain:Domain):boolean {
    if ((domain.dtype & TINY_URL_DOMAIN_TYPE_SYSTEM) === TINY_URL_DOMAIN_TYPE_SYSTEM) {
      return true;
    }
    return false;
  }

  isCustomType(domain:Domain):boolean {
    if ((domain.dtype & TINY_URL_DOMAIN_TYPE_CUSTOM) === TINY_URL_DOMAIN_TYPE_CUSTOM) {
      return true;
    }
    return false;
  }
  isNeedCheckDesc(domain:Domain):string{
    if(domain.is_need_check){
      return "是"
    }
    return "否"
  }
}