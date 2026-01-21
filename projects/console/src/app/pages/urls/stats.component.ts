import { Component, Input, OnInit } from "@angular/core";
import { EChartsOption } from "echarts";
import { UrlStatsResponse } from "projects/console/src/core/models/response";
import { Url } from "projects/console/src/core/models/url";
import { UrlService } from "projects/console/src/core/services/url.service";
import { NzMessageService } from "ng-zorro-antd/message";

@Component({
  selector: 'url-stats',
  templateUrl: './stats.component.html',
  styleUrls: []
})
export class UrlStatsComponent implements OnInit {
  @Input() url!: Url;

  daily: EChartsOption = {};
  hourly: EChartsOption = {};

  constructor(
    private _url: UrlService,
    private _messager:NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this.loadStats();
  }

  formatDateWithTime(timestamp: number): string {
    const date = new Date(timestamp*1000);
    const hours = date.getHours().toString().padStart(2, '0');
    return `${hours}:00`;
  }

  // 格式化只有日期的字符串
  formatDateOnlyDate(timestamp: number): string {
    const date = new Date(timestamp * 1000); // 注意要乘以1000
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2); 
    const day = ('0' + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  loadStats() {
    this._url.getStats(this.url,(resp : any) =>{
    // 处理 daily 数据
    const daily = resp.daily;
    const days = daily.map((item: any) => this.formatDateOnlyDate(item.ts));
    const dpv = daily.map((item: any) => item.pv);
    const duv = daily.map((item: any) => item.uv);
    const dip = daily.map((item: any) => item.ip);

    // 处理 hourly 数据
    const hourly = resp.hourly;
    const hours = hourly.map((item: any) => this.formatDateWithTime(item.ts));
    const hpv = hourly.map((item: any) => item.pv);

    this.daily = {
      title: {
        text: '访问曲线'
      },
      tooltip: {
        trigger: 'axis'
      },
      legend: {
        data: ['访问次数', '访问人数', 'IP数']
      },
      xAxis: {
        type: 'category',
        data: days,
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          data: dpv,
          name: '访问次数',
          type: 'line',
          smooth: true,
        },
        {
          data: duv,
          name: '访问人数',
          type: 'line',
          smooth: true,
        },
        {
          data: dip,
          name: 'IP数',
          type: 'line',
          smooth: true,
        },
      ],
    };

    this.hourly = {
      title: {
        text: '24小时分布',
      },
      tooltip: {
        trigger: 'axis'
      },
      xAxis: {
        type: 'category',
        data: hours,
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          data: hpv,
          name: '访问次数',
          type: 'bar',
        },
      ],
    }
    }).catch((e:string) => {
      this._messager.error(e)
    });;
  }
}

