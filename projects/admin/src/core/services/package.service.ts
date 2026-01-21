//import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { UrlPackage } from "../models/package";
import request from "projects/apis/request";

@Injectable({
  providedIn: 'root',
})
export class PackageService {
  private readonly _packagesUrl: string = '/api/v1.0/system/url.packages';

  getPackages(callback:any) {
    return request.get(this._packagesUrl,null,callback);
  }

  savePackage(pkg: UrlPackage,callback:any) {
    if (pkg.pid === 0) {
      return request.post(this._packagesUrl, pkg,callback);
    }
    return request.put(`${this._packagesUrl}?pid=${pkg.pid}`,pkg,callback);
  }
}