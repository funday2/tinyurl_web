import { Component, Input, OnInit } from "@angular/core";
import { UrlMetricsResponse } from "projects/console/src/core/models/response";
import { Url, UrlMetric } from "projects/console/src/core/models/url";
import { UrlService } from "projects/console/src/core/services/url.service";
import { NzMessageService } from "ng-zorro-antd/message";
@Component({
  selector: 'url-metrics',
  templateUrl: './metrics.component.html',
  styleUrls: []
})
export class UrlMetricsComponent implements OnInit {
  @Input() url!: Url;

  loading: boolean = false;
  metrics: UrlMetric[] = [];
  total: number = 0;
  pageSize: number = 10;
  currentPage: number = 1;

  constructor(
    private _url: UrlService,
    private _messager:NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadMetrics();
  }

  loadMetrics() {
    this._url.getMetrics(this.url, {
      page: this.currentPage,
      limit: this.pageSize,
    },(res : any) =>{
      this.metrics = res.metrics
      this.total = res.total
    }).catch((e:string) => {
      this._messager.error(e)
    });
    // .subscribe((resp: UrlMetricsResponse) => {
    //   if (resp.error === 0) {
    //     this.metrics = resp.metrics;
    //     this.total = resp.total;
    //   }
    // });
  }

  pageIndexChanged(page: number) {
    this.currentPage = page;
    this.loadMetrics();
  }

  pageSizeChanged(pageSize:number){
    this.pageSize = pageSize
    this.loadMetrics();
  }
}