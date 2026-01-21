import { Component, OnInit } from '@angular/core';
import { EChartsOption } from 'echarts';
import { NzMessageService } from 'ng-zorro-antd/message';
// import { StatsResponse } from 'projects/admin/src/core/models/response';
import { Stats } from 'projects/admin/src/core/models/user';
import { UserService } from 'projects/admin/src/core/services/user.service';
import * as dayjs from 'dayjs';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: []
})
export class DashboardComponent implements OnInit {
  loaded: boolean = false;
  stats!: Stats;
  dailyUsers: EChartsOption = {};
  dailyUrls: EChartsOption = {};

  constructor(
    private _user: UserService,
    private _messager:NzMessageService,
  ) {
  }

  ngOnInit(): void {
    this._user.getStats((stats: any) => {
      if (stats !== null && stats !== undefined && stats.daily !== undefined) {
        this.stats = stats;
        let days = this.stats.daily.map((x: any) => dayjs(x.tday).format('YYYY-MM-DD'));
        let users = this.stats.daily.map((x: any) => x.users);
        this.dailyUsers = {
          title: {
            text: '每日链接访问用户数据'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['日增用户']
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
              data: users,
              name: '日增用户',
              type: 'line',
              smooth: true,
            },
          ],
        };

        ///// url
        let urls = this.stats.daily.map((x: any) => x.tinyurls);
        this.dailyUrls = {
          title: {
            text: '每日链接数据'
          },
          tooltip: {
            trigger: 'axis'
          },
          legend: {
            data: ['日增创建链接']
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
              data: urls,
              name: '日增链接',
              type: 'line',
              smooth: true,
            },
          ],
        };

        //// url
      }
    }).catch((e:string) => {
      this._messager.error(e)
    }).finally(()=>{
      this.loaded = true
    })
  }
}