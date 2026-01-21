import { Component, OnInit, inject } from "@angular/core";
import { NZ_MODAL_DATA } from "ng-zorro-antd/modal";
import { Url } from "projects/console/src/core/models/url";

interface IModalData {
  url: Url;
}

@Component({
  selector: 'url-analyzer',
  templateUrl: './analyzer.component.html',
  styleUrls: []
})
export class UrlAnalyzerComponent implements OnInit {
  readonly nzModalData: IModalData = inject(NZ_MODAL_DATA);

  url!: Url;
  index: number = 0;

  ngOnInit(): void {
    this.url = this.nzModalData.url;
  }
}