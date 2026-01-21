
import { Injectable } from "@angular/core";
import { Response, UrlGroupsResponse, UrlMetricsResponse, UrlStatsResponse, UrlsResponse } from "../models/response";
import { Url, UrlGroup } from "../models/url";
import request from "projects/apis/request";

@Injectable({
  providedIn: 'root',
})
export class UrlService {
  private readonly _urlsUrl: string = '/api/v1.0/urls';
  private readonly _builUrlsUrl: string = '/api/v1.0/urls.bulk';
  private readonly _urlGroupsUrl: string = '/api/v1.0/url.groups';

  getUrlGroups(callback: any) {
    return request.get(this._urlGroupsUrl,null,callback);
  }

  saveUrlGroup(group: UrlGroup,callback: any) {
    if (group.gid === 0) {
      return request.post(this._urlGroupsUrl, group,callback);
    }
    return request.put(`${this._urlGroupsUrl}?gid=${group.gid}`, group,callback);
  }

  deleteUrlGroup(group: UrlGroup,callback: any) {
    return request.delete(`${this._urlGroupsUrl}?gid=${group.gid}`,null,callback);
  }

  getUrls(filters: any,callback: any) {
    return request.get(this._urlsUrl, filters,callback);
  }

  saveUrl(url: Url,callback: any) {
    if (url.rid === 0) {
      return request.post(this._urlsUrl, url,callback);
    }
    return request.put(`${this._urlsUrl}?rid=${url.rid}`, url,callback);
  }

  deleteUrl(url: Url,callback: any) {
    return request.delete(`${this._urlsUrl}?rid=${url.rid}`,null,callback);
  }

  deleteUrls(urls: Set<number>,callback: any) {
    return request.delete(this._builUrlsUrl,  { data: Array.from(urls.values()) },callback);
  }

  getMetrics(url: Url, filters: any,callback: any) {
    return request.get(`${this._urlsUrl}/metrics?rid=${url.rid}`,filters,callback);
  }

  getStats(url: Url,callback: any) {
    return request.get(`${this._urlsUrl}/stats?rid=${url.rid}`,null,callback);
  }

  saveUrls(data: { domain: number; group: number; urls: string },callback: any) {
    return request.post(this._builUrlsUrl, data,callback);
  }
}