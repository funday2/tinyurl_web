import { Component, Input, OnInit, inject } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { UrlPackage } from "projects/console/src/core/models/package";
import { OrderService } from "projects/console/src/core/services/order.service";
import { Response } from "projects/console/src/core/models/response";
import { NZ_MODAL_DATA, NzModalRef } from "ng-zorro-antd/modal";
import { NzMessageService } from "ng-zorro-antd/message";

interface IModalData {
  pkg: UrlPackage;
}

@Component({
  selector: 'order-form',
  templateUrl: './order.form.html',
  styleUrls: []
})
export class UrlOrderComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);

  pkg!: UrlPackage;
  loading: boolean = false;
  orderForm!: UntypedFormGroup;

  constructor(
    private _formBuilder: UntypedFormBuilder,
    private _modal: NzModalRef,
    private _messager: NzMessageService,
    private _order: OrderService,
  ) {

  }

  ngOnInit(): void {
    this.pkg = this.nzModalData.pkg;
    this.orderForm = this._formBuilder.group({
      oid: [0],
      package: [this.pkg.pid],
      duration: [this.pkg.prices.length > 0 ? this.pkg.prices[0].duration : null, Validators.required],
      method: [1],
    });
  }

  saveOrder() {
    if (this.orderForm.valid) {
      this.loading = true;
      this._order.saveUrlOrder(this.orderForm.value,(res : any) =>{
        this._modal.destroy(res);
      }).catch((e:string) => {
        this._messager.error(e)
      }).finally(() =>{
        this.loading = false;
      });
    } else {
      Object.values(this.orderForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}