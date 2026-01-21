import { Injectable } from "@angular/core";
// import { Response, DomainsResponse } from "../models/response";
import { Domain } from "../models/domain";
import request from "projects/apis/request";

@Injectable({
  providedIn: 'root',
})
export class DomainService {
  private readonly _domainsUrl: string = '/api/v1.0/system/url.domains';
  private readonly _domainsDisableUrl: string = '/api/v1.0/system/url.domains/disable';
  private readonly _domainsEnableUrl: string = '/api/v1.0/system/url.domains/enable';

  getDomains(filters: any,callback:any) {
    return request.get(this._domainsUrl, filters,callback);
  }

  saveDomain(domain: Domain,callback:any) {
    if (domain.did === 0) {
      return request.post(this._domainsUrl, domain,callback);
    }
    return request.put(`${this._domainsUrl}?did=${domain.did}`, domain,callback);
  }

  deleteDomain(domain: Domain,callback:any) {
    return request.delete(`${this._domainsUrl}?did=${domain.did}`,null,callback);
  }

  disableDomain(domain: Domain,callback:any) {
    return request.get(`${this._domainsDisableUrl}?did=${domain.did}`,null,callback);
  }

  enableDomain(domain: Domain,callback:any) {
    return request.get(`${this._domainsEnableUrl}?did=${domain.did}`,null,callback);
  }
}