import { Injectable } from "@angular/core";
// import { Response, UrlOrdersResponse, UrlTemplatesResponse, UrlsResponse } from "../models/response";
import { Url, UrlTemplate } from "../models/url";
import request from "projects/apis/request";

@Injectable({
  providedIn: 'root',
})
export class UrlService {
  private readonly _urlsUrl: string = '/api/v1.0/system/urls';
  private readonly _urlsDisableUrl: string = '/api/v1.0/system/urls/disable';
  private readonly _urlsEnableUrl: string = '/api/v1.0/system/urls/enable';
  private readonly _urlTemplatesUrl: string = '/api/v1.0/system/url.templates';
  private readonly _urlOrdersUrl: string = '/api/v1.0/system/url.orders';

  getUrls(filters: any,callback:any) {
    return request.get(this._urlsUrl, filters,callback);
  }

  deleteUrl(url: Url,callback:any) {
    return request.delete(`${this._urlsUrl}?rid=${url.rid}`,null,callback);
  }

  disableUrl(url: Url,callback:any) {
    return request.get(`${this._urlsDisableUrl}?rid=${url.rid}`,null,callback);
  }

  enableUrl(url: Url,callback:any) {
    return request.get(`${this._urlsEnableUrl}?rid=${url.rid}`,null,callback);
  }

  getTemplates(filters: any,callback:any) {
    return request.get(this._urlTemplatesUrl, filters,callback);
  }

  saveTemplate(template: UrlTemplate,callback:any) {
    if (template.tid === 0) {
      return request.post(this._urlTemplatesUrl, template,callback);
    }
    return request.put(`${this._urlTemplatesUrl}?tid=${template.tid}`, template,callback);
  }

  deleteTemplate(template: UrlTemplate,callback:any) {
    return request.delete(`${this._urlTemplatesUrl}?tid=${template.tid}`,null,callback);
  }

  getOrders(filters: any,callback:any) {
    return request.get(this._urlOrdersUrl, filters,callback);
  }

  getMetrics(url: Url, filters: any,callback: any) {
    return request.get(`${this._urlsUrl}/metrics?rid=${url.rid}&owner=${url.owner}`,filters,callback);
  }

  getStats(url: Url,callback: any) {
    return request.get(`${this._urlsUrl}/stats?rid=${url.rid}&owner=${url.owner}`,null,callback);
  }
}