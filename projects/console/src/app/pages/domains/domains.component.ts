import { Component, OnInit, ViewContainerRef } from '@angular/core';
import { NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { Domain, TINY_URL_DOMAIN_TYPE_CUSTOM, TINY_URL_DOMAIN_TYPE_SYSTEM } from 'projects/console/src/core/models/domain';
import { DomainService } from 'projects/console/src/core/services/domain.service';
import { Response, DomainsResponse, UrlPermissionResponse } from 'projects/console/src/core/models/response';
import { DomainFormComponent } from './domain.form';
import { Permission } from 'projects/console/src/core/models/package';
import { UserService } from 'projects/console/src/core/services/user.service';
import { NzMessageService } from "ng-zorro-antd/message";
import { OK_RES } from 'projects/apis/request';

@Component({
  selector: 'app-domains',
  templateUrl: './domains.component.html',
  styleUrls: []
})
export class DomainsComponent implements OnInit {
  readonly deleteDomainTips = '删除域名后将删除全部关联的短链接, 确定删除吗?';
  readonly disableDomainTips = '域名禁用后导致跟域名关联的所有短链接不可访问, 确定禁用吗?';
  loading: boolean = false;
  loaded: boolean = false;
  domains: Domain[] = [];
  permission!: Permission;

  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _user: UserService,
    private _domain: DomainService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadPermission();
    if (this.permission !== null){
      this.loadDomains();
    }
  }

  loadDomains() {
    this.loading = true;
    this._domain.getDomains((res : any) =>{
      if (res && Array.isArray(res)){
        this.domains = res;
      }else{
        this.domains = []
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
      this.loaded = true;
    });
  }

  loadPermission() {
    this._user.getUrlPermission((res : any) =>{
      const p  = res as Permission
      if (p){
        this.permission = p;
      }
      if (this.permission === null) {
        this._messager.error("没有权限")
      }
    }).catch((e:string) => {
      this._messager.error(e)
    });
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

    modal.afterClose.subscribe((data: any) => {
      if (data) {
        this.loadDomains();
      }
    });
  }

  checkDomain(domain: Domain) {
  }

  havePermision(property: keyof Permission):boolean{
    if (this.permission === null || this.permission === undefined){ 
      return false
    }
    if (!this.permission.hasOwnProperty(property)){
      return false
    }
    // this._messager.error("没有权限"+this.permission)
    return this.permission[property];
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
  }
