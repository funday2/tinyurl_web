
import { Injectable } from "@angular/core";
import { UrlOrder } from "../models/order";
import request from "projects/apis/request";

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly _urlOrdersUrl: string = '/api/v1.0/url.orders';

  getOrders(filters: any,callback:any) {
    return request.get(this._urlOrdersUrl, filters,callback);
  }

  saveUrlOrder(order: UrlOrder,callback:any) {
    if (order.oid === 0) {
      return request.post(this._urlOrdersUrl, order,callback);
    }
    return request.put(`${this._urlOrdersUrl}?oid=${order.oid}`, order,callback);
  }

  queryUrlOrder(oid:any,callback:any) {
    return request.get(`${this._urlOrdersUrl}.query`,{oid:oid},callback);
  }
}