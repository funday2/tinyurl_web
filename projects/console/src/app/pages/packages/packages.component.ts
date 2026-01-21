import { Component, OnInit, ViewContainerRef } from "@angular/core";
import { NzModalRef, NzModalService } from "ng-zorro-antd/modal";
import { UrlPackage } from "projects/console/src/core/models/package";
import { UrlOrderResponse } from "projects/console/src/core/models/response";
import { PackageService } from "projects/console/src/core/services/package.service";
import { UrlOrderComponent } from "./order.form";
import { Router } from "@angular/router";
import { NzMessageService } from "ng-zorro-antd/message";
import { OK_RES } from "projects/apis/request";

@Component({
  selector: 'app-packages',
  templateUrl: './packages.component.html',
  styleUrls: ['./packages.component.less']
})
export class PackagesComponent implements OnInit {
  loading: boolean = false;
  packages: UrlPackage[] = [];

  constructor(
    private _router: Router,
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _package: PackageService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadPackages();
  }

  loadPackages() {
    this.loading = true;
    this._package.getPackages((res : any) =>{
      if (res && Array.isArray(res)){
        this.packages = res;
      }else{
        this.packages = []
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  buy(pkg: UrlPackage) {
    const modal: NzModalRef = this._modal.create({
      nzTitle: '确认订单',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: UrlOrderComponent,
      nzData: {
        pkg: pkg,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1024,
    });

    modal.afterClose.subscribe((res: any) => {
      if (res && res.oid !== null && res.oid !== undefined) {
        this._router.navigate(['orders', res.oid]);
      }
    });
  }
}