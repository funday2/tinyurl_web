import { Component, OnInit, ViewContainerRef } from "@angular/core";
import { NzModalService } from "ng-zorro-antd/modal";
import { NzMessageService } from "ng-zorro-antd/message";
import { DomainDetectResult, DomainDetectTask, TINY_URL_DOMAIN_DETECT_RESULT } from "projects/admin/src/core/models/domaindetecttask";
import { DomainDetectResultService } from "projects/admin/src/core/services/domaindetectresult.service";

interface IModalData {
  Robot: DomainDetectTask | null;
}

@Component({
  selector: 'app-detectdomainresult',
  templateUrl: './detectdomainresult.component.html',
  styleUrls: ['./detectdomainresult.component.less']
})
export class DomainDetectResultsComponent implements OnInit {
  readonly deleteResultTips = '永久删除后无法恢复,确定要删除吗?';
  loading: boolean = false;
  loaded:boolean = false;
  deleting: boolean = false;
  allChecked: boolean = false;
  indeterminate: boolean = false;
  selectedResults = new Set<number>();
  results:DomainDetectResult[] = [];
  pageSize: number = 20;
  currentPage: number = 1;
  currentResultType:number = 0;
  resultTypes:any[] = [];
  total:number = 0;
  sortBy:string = "id"
  sortOrderAsc:boolean = false;
  constructor(
    private _modal: NzModalService,
    private _viewContainerRef: ViewContainerRef,
    private _robot: DomainDetectResultService,
    private _messager: NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadDomainDetectResults()
  }

  loadDomainDetectResults() {
    this.loading = true;
    var sort_order = 2
    if (this.sortOrderAsc){
      sort_order = 1
    }
    var offset = (this.currentPage-1)*this.pageSize
    this._robot.getDetectResults({
      offset: offset,
      limit: this.pageSize,
      result:this.currentResultType,
      sort_field:this.sortBy,
      sort_order:sort_order},
      (res : any) =>{
      if (!res){
        return
      }
      if (Array.isArray(res.results)){
        this.results = res.results;
        this.total = res.total;
      }else{
        this.results = []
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
    this.loadDomainDetectResults();
  }

  deleteResults() {
    this._robot.deleteDetectResults(this.selectedResults,(res : any) =>{
      this.loadDomainDetectResults();
      this.selectedResults.clear();
    }).catch((e:string) => {
      this._messager.error(e)
      this.selectedResults.clear();
    });
  }
  deleteResult(rst:DomainDetectResult){
    this._robot.deleteDetectResult(rst,(res : any) =>{
      this.loadDomainDetectResults();
      this.selectedResults.clear();
    }).catch((e:string) => {
      this._messager.error(e)
      this.selectedResults.clear();
    });
  }
  onResultTypeSelect(resultType:number):void{
    this.currentResultType = resultType
    this.currentPage = 1
    this.loadDomainDetectResults();
  }

  sort(field: string) {
    this.currentPage = 1
    if(this.sortBy == field) {
      this.sortOrderAsc = !this.sortOrderAsc;
    } else {
      this.sortBy = field;
      this.sortOrderAsc = false; 
    }
    this.loadDomainDetectResults()
  }

  updateSelectedRobots(id: number, checked: boolean) {
    if (checked) {
      this.selectedResults.add(id);
    } else {
      this.selectedResults.delete(id);
    }
  }

  refreshCheckedStatus() {
    if (this.results){
      this.allChecked = this.results.length > 0 && this.results.every(({ id }) => this.selectedResults.has(id));
      this.indeterminate = this.results.length > 0 && this.results.some(({ id }) => this.selectedResults.has(id)) && !this.allChecked;
    }
  }
  onItemChecked(id: number, checked: boolean): void {
    this.updateSelectedRobots(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(checked: boolean) {
    this.results.forEach(({ id }) => this.updateSelectedRobots(id, checked));
    this.refreshCheckedStatus();
  }
  showDetectResultDesc(result:number):string{
    if (result === TINY_URL_DOMAIN_DETECT_RESULT.SAFE) {
      return "安全";
  }

  let desc = "";
  if ((result & TINY_URL_DOMAIN_DETECT_RESULT.UNSAFE_WX) === TINY_URL_DOMAIN_DETECT_RESULT.UNSAFE_WX) {
      desc = "微信";
  }

  if ((result & TINY_URL_DOMAIN_DETECT_RESULT.UNSAFE_QQ) === TINY_URL_DOMAIN_DETECT_RESULT.UNSAFE_QQ) {
      if (desc.length > 0) {
          desc += ", ";
      }
      desc += "QQ";
  }

  if ((result & TINY_URL_DOMAIN_DETECT_RESULT.UNSAFE_ICP) === TINY_URL_DOMAIN_DETECT_RESULT.UNSAFE_ICP) {
      if (desc.length > 0) {
          desc += ", ";
      }
      desc += "备案";
  }

  if ((result & TINY_URL_DOMAIN_DETECT_RESULT.UNSAFE_WALLED) === TINY_URL_DOMAIN_DETECT_RESULT.UNSAFE_WALLED) {
      if (desc.length > 0) {
          desc += ", ";
      }
      desc += "被墙";
  }

  return desc.length > 0 ? desc : "未知";
  }

  truncateString(str:string):string {
    if (str.length <= 6) {
      return str;
    } else {
      var  start = str.slice(0, 3);
      var end = str.slice(-3);
      var middle = '***';
      return start + middle + end;
      }
  }
}