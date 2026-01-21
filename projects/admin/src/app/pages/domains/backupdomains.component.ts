import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { BackupDomain, Domain, TINY_URL_DOMAIN_TYPE_CUSTOM, TINY_URL_DOMAIN_TYPE_SYSTEM, } from 'projects/admin/src/core/models/domain';
import { Response } from 'projects/admin/src/core/models/response';
import { NzMessageService } from 'ng-zorro-antd/message';
import { OK_RES } from 'projects/apis/request';
import { BackupDomainService } from 'projects/admin/src/core/services/backupdomain.service';
import { BackupDomainFormComponent } from './backupdomain.form.component';

@Component({
  selector: 'app-backupdomains',
  templateUrl: './backupdomains.component.html',
  styleUrls: ['./backupdomains.component.less']
})
export class BackupDomainsComponent implements OnInit {
  readonly deleteDomainTips = '删除域名后将删除全部关联的短链接, 确定删除吗?';
  readonly disableDomainTips = '域名禁用后导致跟域名关联的所有短链接不可访问, 确定禁用吗?';

  loading: boolean = false;
  domains: BackupDomain[] = [];
  total: number = 0;
  currentPage: number = 1;
  pageSize: number = 20;
  currentStatus:number = 0;
  sortBy:string = "using_count"
  sortOrderAsc:boolean = false;
  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _domain: BackupDomainService,
    private _messager:NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadDomains();
  }

  loadDomains() {
    this.loading = true;
    var sort_order = 2
    if (this.sortOrderAsc){
      sort_order = 1
    }
    var offset = (this.currentPage-1)*this.pageSize
    this._domain.getBackupDomains({
      offset: offset,
      limit: this.pageSize,
      status:this.currentStatus,
      sort_field:this.sortBy,
      sort_order:sort_order},(res: any) => {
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

  sort(field: string) {
    this.currentPage = 1
    if(this.sortBy == field) {
      this.sortOrderAsc = !this.sortOrderAsc;
    } else {
      this.sortBy = field;
      this.sortOrderAsc = false; 
    }
    this.loadDomains()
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
      nzTitle: action + '备用域名',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: BackupDomainFormComponent,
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
    this._domain.deleteBackupDomain(domain,(resp: any) => {
        this.loadDomains();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  disableDomain(domain: Domain) {
    this._domain.disableBackupDomain(domain,(resp: any) => {
        this.loadDomains();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }
  
  enableDomain(domain: Domain) {
    this._domain.enableBackupDomain(domain,(resp: any) => {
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