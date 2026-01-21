import { Component, OnInit } from '@angular/core';
import { UserService } from 'projects/console/src/core/services/user.service';
import { NzMessageService } from 'ng-zorro-antd/message';
import * as echarts from 'echarts';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.less']
})
export class DashboardComponent implements OnInit {
  loaded: boolean = false;
  dashboard!: any;
  daily: echarts.EChartsOption = {};
  region: echarts.EChartsOption = {};

  constructor(
    private _user: UserService,
    private _messager: NzMessageService,
    private _http: HttpClient,
  ) {
  }

  ngOnInit(): void {
    this.loaded = false
    this.loadUrlPurchase();
  }

  formatDateWithTime(timestamp: number): string {
    const date = new Date(timestamp*1000);
    const hours = date.getHours().toString().padStart(2, '0');
    return `${hours}:00`;
  }

  loadUrlPurchase() {
    this._user.getUserDashboard((res: any) => {
      this.dashboard = res;

      const hours = Array.from(Array(24).keys());
      let ypv = Array(24).fill(0);
      this.dashboard.yesterday_view_line.map((x: any) => {
        const date = new Date(x.ts * 1000);
        const hour = date.getHours();
        ypv[hour] = x.pv;
      });
      let tpv = Array(24).fill(0);
      this.dashboard.today_view_line.map((x: any) => {
        const date = new Date(x.ts * 1000);
        const hour = date.getHours();
        tpv[hour] = x.pv;
      });

      this.daily = {
        title: {
          text: '访问量'
        },
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: hours
        },
        yAxis: {
          type: 'value',
        },
        series: [
          {
            name: '昨日浏览量',
            type: 'line',
            smooth: true,
            data: ypv,
          },
          {
            name: '今日浏览量',
            type: 'line',
            smooth: true,
            data: tpv,
          }
        ],
      };
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(() =>{
      this.loaded = true

      this._http.get('assets/china.json?v=1.0').subscribe((geoJson: any) => {
        echarts.registerMap('china', geoJson);

        const data = this.dashboard.view_ip_region.map((x: any) => {return {name: x.city, value: x.ip}});
        this.region = {
          title: {
            text: '区域访问分布'
          },
          tooltip: {
            show: true,
            triggerOn: 'click'
          },
          grid: {
            left: 0,
            right: 0,
          },
          visualMap: {
            min: 0,
            max: 10000,
          },
          geo: {
            map: 'china',
            zoom: 1,
          },
          series: [
            {
              name: '访问量',
              type: 'map',
              map: 'china',
              roam: false,
              data: data
            }
          ]
        };
      });
    });
  }
}