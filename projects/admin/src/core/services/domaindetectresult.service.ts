import { Injectable } from "@angular/core";
import request from "projects/apis/request";
import { DomainDetectResult } from "../models/domaindetecttask";

@Injectable({
  providedIn: 'root',
})
export class DomainDetectResultService {
  private readonly _resultsUrl: string = '/api/v1.0/system/domaindetect/results';
  private readonly _bulkUrl: string = this._resultsUrl+'.bulk';

  getDetectResults(filters: any,callback:any) {
    return request.post(this._resultsUrl, filters,callback);
  }

  deleteDetectResult(result: DomainDetectResult,callback:any) {
    return request.delete(`${this._resultsUrl}?id=${result.id}`,null,callback);
  }

  deleteDetectResults(results: Set<number>,callback: any) {
    return request.delete(this._bulkUrl,  { data: Array.from(results.values()) },callback);
  }
}