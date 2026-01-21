import { Component, ElementRef, OnInit, ViewChild, ViewContainerRef } from "@angular/core";
import { NzModalRef, NzModalService } from "ng-zorro-antd/modal";
import { DomainDetectTaskFormComponent } from "./detectdomaintask.form";
import { NzMessageService } from "ng-zorro-antd/message";
import { DomainDetectServiceProvider } from "projects/admin/src/core/models/domaindetectserviceprovider";
import { DomainDetectTask } from "projects/admin/src/core/models/domaindetecttask";
import { DomainDetectTaskService } from "projects/admin/src/core/services/domaindetecttask.service";
import { DomainDetectResultsComponent } from "./detectdomainresult.component";

@Component({
  selector: 'app-domaindetecttask',
  templateUrl: './detectdomaintask.component.html',
  styleUrls: ['./detectdomaintask.component.less']
})
export class DomainDetectTasksComponent implements OnInit {
  @ViewChild('download', { static: false }) download!: ElementRef;
  readonly disableRobotTips = '确定停止策略吗?'
  readonly deleteRobotTips = '确定要弃用策略吗?';
  loading: boolean = false;
  loaded:boolean = false;
  deleting: boolean = false;
  allChecked: boolean = false;
  indeterminate: boolean = false;
  robots: DomainDetectTask[] = [];
  serviceProviders:DomainDetectServiceProvider[] = [];
  pageSize: number = 20;
  currentPage: number = 1;
  selectedRobots = new Set<number>();
  total:number = 0;
  currentStatus:number = 0;
  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _robot: DomainDetectTaskService,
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
      if (Array.isArray(res.service_providers)){
        this.serviceProviders = res.service_providers
      }else{
        this.serviceProviders = []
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
    this.currentPage = 1
    this.loadRobots();
  }

  newRobot(item: DomainDetectTask | null) {
    const action = item === null ? '新建' : '编辑';
    const modal: NzModalRef = this._modal.create({
      nzTitle: action + '策略',
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: DomainDetectTaskFormComponent,
      nzData: {
        Robot: item,
        ServiceProviders:this.serviceProviders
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
  
  disableRobot(item:DomainDetectTask){
    this._robot.disableRobot(item,(resp: any) => {
        this.loadRobots();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  activeRobot(item:DomainDetectTask){
    this._robot.activeRobot(item,(resp: any) => {
        this.loadRobots();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }

  deleteRobot(item: DomainDetectTask) {
    this._robot.deleteRobot(item,(res : any) =>{
      this.loadRobots();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }
  listDetectResult(item: DomainDetectTask){
    const modal: NzModalRef = this._modal.create({
      nzTitle: "",
      nzMaskClosable: false,
      nzFooter: null,
      nzContent: DomainDetectResultsComponent,
      nzData: {
        Robot: item,
      },
      nzViewContainerRef: this._viewContainerRef,
      nzWidth: 1152,
    });

    modal.afterClose.subscribe((result: any) => {
    });
  }

  deleteRobots() {
    this._robot.deleteRobots(this.selectedRobots,(res : any) =>{
      this.loadRobots();
    }).catch((e:string) => {
      this._messager.error(e)
    });
  }


  updateSelectedRobots(id: number, checked: boolean) {
    if (checked) {
      this.selectedRobots.add(id);
    } else {
      this.selectedRobots.delete(id);
    }
  }

  refreshCheckedStatus() {
    if (this.robots){
      this.allChecked = this.robots.length > 0 && this.robots.every(({ id }) => this.selectedRobots.has(id));
      this.indeterminate = this.robots.length > 0 && this.robots.some(({ id }) => this.selectedRobots.has(id)) && !this.allChecked;
    }
  }

  onItemChecked(id: number, checked: boolean): void {
    this.updateSelectedRobots(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean) {
    this.robots.forEach(({ id }) => this.updateSelectedRobots(id, checked));
    this.refreshCheckedStatus();
  }

  showSwapType(item: DomainDetectTask):string{
    if(item.is_auto){
      return "YES";
    }else{
      return "NO"
    }
  }

  showDeleteBackupType(item: DomainDetectTask):string{
    if(item.is_delete_backup){
      return "YES";
    }else{
      return "NO"
    }
  }
}