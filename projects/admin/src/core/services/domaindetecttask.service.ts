
import { Injectable } from "@angular/core";
import request from "projects/apis/request";
import { DomainDetectTask } from "../models/domaindetecttask";

@Injectable({
  providedIn: 'root',
})
export class DomainDetectTaskService {
  private readonly _configsUrl: string = '/api/v1.0/system/domaindetect/configs';
  private readonly _diableUrl: string = this._configsUrl + '.disable';
  private readonly _activeUrl: string = this._configsUrl + '.active';
  private readonly _bulkConfigsUrl: string = this._configsUrl + '.bulk';
  getRobots(filters: any,callback: any) {
    return request.get(this._configsUrl, filters,callback);
  }

  saveRobot(robot: DomainDetectTask,callback: any) {
    if (robot.id === 0) {
      return request.post(this._configsUrl, robot,callback);
    }
    return request.put(`${this._configsUrl}?id=${robot.id}`, robot,callback);
  }


  disableRobot(robot: DomainDetectTask,callback: any) {
    return request.get(`${this._diableUrl}?id=${robot.id}`,null,callback);
  }

  activeRobot(robot: DomainDetectTask,callback: any) {
    return request.get(`${this._activeUrl}?id=${robot.id}`,null,callback);
  }
  
  deleteRobot(robot: DomainDetectTask,callback: any) {
    return request.delete(`${this._configsUrl}?id=${robot.id}`,null,callback);
  }

  deleteRobots(robots: Set<number>,callback: any) {
    return request.delete(this._bulkConfigsUrl,  { data: Array.from(robots.values()) },callback);
  }
}
