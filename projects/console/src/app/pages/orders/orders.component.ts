import { Component, OnInit, ViewContainerRef } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { NzModalRef, NzModalService } from "ng-zorro-antd/modal";
import { UrlOrder } from "projects/console/src/core/models/order";
// import { UrlOrdersResponse } from "projects/console/src/core/models/response";
import { OrderService } from "projects/console/src/core/services/order.service";
import { UrlOrderPaymentComponent } from "./payment.component";
import { NzMessageService } from "ng-zorro-antd/message";

@Component({
  selector: 'url-orders',
  templateUrl: './orders.component.html',
  styleUrls: []
})
export class UrlOrdersComponent implements OnInit {
  loading: boolean = false;
  orders: UrlOrder[] = [];
  total: number = 0;
  pageSize: number = 15;
  currentPage: number = 1;

  constructor(
    private _route: ActivatedRoute,
    private _router: Router,
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _order: OrderService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.loading = true;
    this._order.getOrders({
      page: this.currentPage,
      limit: this.pageSize,
    },(res : any) =>{
      if (res && res.orders){
        this.orders = res.orders
      }else{
        this.orders = []
      }
      if (res.total){
        this.total = res.total
      }else{
        this.total = 0
      }
      if (this._route.snapshot.paramMap.get('oid')) {
        let oid = Number(this._route.snapshot.paramMap.get('oid'));
        let order = this.orders.filter((x: UrlOrder) => x.oid === oid)[0];
        if (order) {
          this.pay(order);
        }
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false;
    });;
  }

  pageIndexChanged(page: number) {
    this.currentPage = page;
    this.loadOrders();
  }

  pay(order: UrlOrder) {
    if (order.method === 1) {
      window.open(order.data.PayUrl, "_blank");
      this._router.navigate(['orders']);
    }

    if (order.method === 2) {
      const modal: NzModalRef = this._modal.create({
        nzTitle: '支付',
        nzMaskClosable: false,
        nzFooter: null,
        nzContent: UrlOrderPaymentComponent,
        nzData: {
          order: order,
        },
        nzViewContainerRef: this._viewContainerRef,
      });
      modal.afterClose.subscribe((res:any) => {
        this._router.navigate(['orders']);
      });
    }
  }
}