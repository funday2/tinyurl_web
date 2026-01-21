import { Component, OnInit, ViewContainerRef } from "@angular/core";
import { NzModalRef, NzModalService } from "ng-zorro-antd/modal";
import { UrlPackage } from "projects/admin/src/core/models/package";
import { PackagesResponse, Response } from "projects/admin/src/core/models/response";
import { PackageFormComponent } from "./form.component";
import { PackageService } from "projects/admin/src/core/services/package.service";
import { OK_RES } from "projects/apis/request";
import { NzMessageService } from "ng-zorro-antd/message";

@Component({
  selector: 'app-packages',
  templateUrl: './packages.component.html',
  styleUrls: []
})
export class PackagesComponent implements OnInit {
  loading: boolean = false;
  pkgs: UrlPackage[] = [];
  total: number = 0;
  currentPage: number = 1;
  pageSize: number = 15;

  constructor(
    private _modal: NzModalService,
    private _messager: NzMessageService,
    private _viewContainerRef: ViewContainerRef,
    private _package: PackageService,
  ) {

  }

  ngOnInit(): void {
    this.loadPackages();
  }

  loadPackages() {
    this.loading = true;
    this._package.getPackages((res: PackagesResponse) => {
      if (res !== null && res !== undefined && Array.isArray(res)) {
        this.pkgs = res;
      }else{
        this.pkgs = []
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  pageIndexChanged(page: number) {
    this.currentPage = page;
    this.loadPackages();
  }

  newPackage(pkg: UrlPackage | null) {
    const action = pkg === null ? '新建' : '编辑';
    const modal: NzModalRef = this._modal.create({
      nzTitle: action + '套餐',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: PackageFormComponent,
      nzData: {
        package: pkg,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1024,
    });

    modal.afterClose.subscribe((resp: Response) => {
      if (resp && resp.errno === OK_RES) {
        this.loadPackages();
      }
    });
  }
}
