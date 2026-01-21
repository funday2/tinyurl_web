import { Injectable } from "@angular/core";
// import { Response, DomainsResponse } from "../models/response";
import { Domain } from "../models/domain";
import request from "projects/apis/request";

@Injectable({
  providedIn: 'root',
})
export class BackupDomainService {
  private readonly _domainsUrl: string = '/api/v1.0/system/url.backupdomains';
  private readonly _domainsCreateUrl: string = '/api/v1.0/system/url.backupdomains/create';
  private readonly _domainsDisableUrl: string = '/api/v1.0/system/url.backupdomains/disable';
  private readonly _domainsEnableUrl: string = '/api/v1.0/system/url.backupdomains/enable';

  getBackupDomains(filters: any,callback:any) {
    return request.post(this._domainsUrl, filters,callback);
  }

  saveBackupDomain(domain: Domain,callback:any) {
    if (domain.did === 0) {
      return request.post(this._domainsCreateUrl, domain,callback);
    }
    return request.put(`${this._domainsUrl}?did=${domain.did}`, domain,callback);
  }

  deleteBackupDomain(domain: Domain,callback:any) {
    return request.delete(`${this._domainsUrl}?did=${domain.did}`,null,callback);
  }

  disableBackupDomain(domain: Domain,callback:any) {
    return request.get(`${this._domainsDisableUrl}?did=${domain.did}`,null,callback);
  }

  enableBackupDomain(domain: Domain,callback:any) {
    return request.get(`${this._domainsEnableUrl}?did=${domain.did}`,null,callback);
  }
}