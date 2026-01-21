
import { Injectable } from "@angular/core";
import request from "projects/apis/request";
import { UrlClearTask } from "../models/cleartask";

@Injectable({
  providedIn: 'root',
})
export class ClearTaskService {
  private readonly _configsUrl: string = '/api/v1.0/system/urlclear/configs';
  private readonly _diableUrl: string = this._configsUrl + '.disable';
  private readonly _activeUrl: string = this._configsUrl + '.active';
  private readonly _bulkConfigsUrl: string = this._configsUrl + '.bulk';
  getRobots(filters: any,callback: any) {
    return request.get(this._configsUrl, filters,callback);
  }

  saveRobot(robot: UrlClearTask,callback: any) {
    if (robot.tid === 0) {
      return request.post(this._configsUrl, robot,callback);
    }
    return request.put(`${this._configsUrl}?tid=${robot.tid}`, robot,callback);
  }


  disableRobot(robot: UrlClearTask,callback: any) {
    return request.get(`${this._diableUrl}?tid=${robot.tid}`,null,callback);
  }

  activeRobot(robot: UrlClearTask,callback: any) {
    return request.get(`${this._activeUrl}?tid=${robot.tid}`,null,callback);
  }
  
  deleteRobot(robot: UrlClearTask,callback: any) {
    return request.delete(`${this._configsUrl}?tid=${robot.tid}`,null,callback);
  }

  deleteRobots(robots: Set<number>,callback: any) {
    return request.delete(this._bulkConfigsUrl,  { data: Array.from(robots.values()) },callback);
  }
}
