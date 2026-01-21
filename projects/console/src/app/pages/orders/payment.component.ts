import { Component, OnDestroy, OnInit, inject } from "@angular/core";
import { NzMessageService } from "ng-zorro-antd/message";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { UrlOrder } from "projects/console/src/core/models/order";
import { OrderService } from "projects/console/src/core/services/order.service";
import { Subscription } from "rxjs";

interface IModalData {
  order: UrlOrder;
}

@Component({
  selector: 'url-order-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['payment.component.less']
})
export class UrlOrderPaymentComponent implements OnInit,OnDestroy {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);

  order!: UrlOrder;
  timerId: any;
  
  constructor(
    private _order: OrderService,
    private _messager: NzMessageService,
    private _modalRef: NzModalRef,
  ) {
  }

  ngOnInit(): void {
    this.order = this.nzModalData.order;
    this.startTimer();
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  startTimer(): void {
    this.timerId = setInterval(() => {
      this.checkOrderStatus();
    }, 6000);
  }

  stopTimer(): void {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = 0
    }
  }

  checkOrderStatus(): void {
    this._order.queryUrlOrder(this.order.oid,(res : any) =>{
      const order = res as UrlOrder
      if (order){
        this.order = order
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      if (this.order.status >=2 ){
        this.closeModal()
      }
    });;
  }

  closeModal(): void {
    this._modalRef.close();
  }
}