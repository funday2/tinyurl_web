
import { Injectable } from "@angular/core";
import { PackagesResponse } from "../models/response";
import request from "projects/apis/request";

@Injectable({
  providedIn: 'root',
})
export class PackageService {
  private readonly _packagesUrl: string = '/api/v1.0/users/url.packages';

  getPackages(callback:any) {
    return request.get(this._packagesUrl,null,callback);
  }
}
