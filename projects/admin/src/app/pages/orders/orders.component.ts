import { Component, OnInit } from "@angular/core";
import { NzMessageService } from "ng-zorro-antd/message";
import { UrlOrdersResponse } from "projects/admin/src/core/models/response";
import { UrlOrder } from "projects/admin/src/core/models/url";
import { UrlService } from "projects/admin/src/core/services/url.service";

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: []
})
export class OrdersComponent implements OnInit {
  loading: boolean = false;
  orders: UrlOrder[] = [];
  total: number = 0;
  pageSize: number = 15;
  currentPage: number = 1;

  constructor(
    private _url: UrlService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.loading = true;
    this._url.getOrders({
      page: this.currentPage,
      limit: this.pageSize,
    },(res: any) => {
      if (res !== null && res !== undefined && Array.isArray(res.orders)) {
        this.orders = res.orders;
        this.total = res.total;
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });
  }

  pageIndexChanged(page: number) {
    this.currentPage = page;
    this.loadOrders();
  }
}