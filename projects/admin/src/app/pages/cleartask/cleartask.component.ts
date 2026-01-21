import { Component, ElementRef, OnInit, ViewChild, ViewContainerRef } from "@angular/core";
import { NzModalRef, NzModalService } from "ng-zorro-antd/modal";
import { UrlClearTaskFormComponent } from "./cleartask.form";
import { NzMessageService } from "ng-zorro-antd/message";
import { TINY_URL_CLEAR_TYPE, UrlClearTask } from "projects/admin/src/core/models/cleartask";
import { ClearTaskService } from "projects/admin/src/core/services/cleartask.service";

@Component({
  selector: 'app-cleartask',
  templateUrl: './cleartask.component.html',
  styleUrls: ['./cleartask.component.less']
})
export class UrlClearTasksComponent implements OnInit {
  @ViewChild('download', { static: false }) download!: ElementRef;
  readonly disableRobotTips = '确定停止策略吗?'
  readonly deleteRobotTips = '确定要弃用策略吗?';
  loading: boolean = false;
  loaded:boolean = false;
  deleting: boolean = false;
  allChecked: boolean = false;
  indeterminate: boolean = false;
  robots: UrlClearTask[] = [];
  pageSize: number = 20;
  currentPage: number = 1;
  selectedRobots = new Set<number>();
  total:number = 0;
  currentStatus:number = 0;
  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _robot: ClearTaskService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {   
      this.loadRobots()
  }

  loadRobots() {
    this.loaded = false
    this.loading = true;
    var offset = (this.currentPage-1)*this.pageSize
    this._robot.getRobots({
      offset: offset,
      limit: this.pageSize,
      status:this.currentStatus},
      (res : any) =>{
      if (res === null || res === undefined){
        return
      }
      if (Array.isArray(res.configs)){
        this.robots = res.configs;
        this.total = res.total;
      }else{
        this.robots = []
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loading = false
      this.loaded = true
    });
  }
  
  pageIndexChanged(page: number) {
    this.currentPage = page;
    this.loadRobots();
  }

  onStatusSelect(status:number):void{
    this.currentStatus = status
    this.loadRobots();
  }

  newRobot(item: UrlClearTask | null) {
    const action = item === null ? '新建' : '编辑';
    const modal: NzModalRef = this._modal.create({
      nzTitle: action + '策略',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: UrlClearTaskFormComponent,
      nzData: {
        Robot: item,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1152,
    });

    modal.afterClose.subscribe((result: any) => {
      // console.log("4======component"+result.errno )
      if (result) {
        this.loadRobots();
      }
    });
  }
  
  disableRobot(item:UrlClearTask){
    this._robot.disableRobot(item,(resp: any) => {
        this.loadRobots();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  activeRobot(item:UrlClearTask){
    this._robot.activeRobot(item,(resp: any) => {
        this.loadRobots();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  deleteRobot(item: UrlClearTask) {
    this._robot.deleteRobot(item,(res : any) =>{
      this.loadRobots();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }


  deleteRobots() {
    this._robot.deleteRobots(this.selectedRobots,(res : any) =>{
      this.loadRobots();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }


  updateSelectedRobots(tid: number, checked: boolean) {
    if (checked) {
      this.selectedRobots.add(tid);
    } else {
      this.selectedRobots.delete(tid);
    }
  }

  refreshCheckedStatus() {
    if (this.robots){
      this.allChecked = this.robots.length > 0 && this.robots.every(({ tid }) => this.selectedRobots.has(tid));
      this.indeterminate = this.robots.length > 0 && this.robots.some(({ tid }) => this.selectedRobots.has(tid)) && !this.allChecked;
    }
  }

  onItemChecked(tid: number, checked: boolean): void {
    this.updateSelectedRobots(tid, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean) {
    this.robots.forEach(({ tid }) => this.updateSelectedRobots(tid, checked));
    this.refreshCheckedStatus();
  }

  showClearType(robot:UrlClearTask):string{
    if (robot.clear_type == TINY_URL_CLEAR_TYPE.UNVIEW){
      return "只删除未访问"
    }else if (robot.clear_type == TINY_URL_CLEAR_TYPE.VIEWED){
      return "只删除已访问"
    }else if (robot.clear_type == TINY_URL_CLEAR_TYPE.ALL){
      return "不论是否访问"
    }
    return ""
  }
  showUser(robot:UrlClearTask):string{
    if (robot.uid > 0){
      return robot.uid.toString()
    }
    return "全部用户"
  }
}