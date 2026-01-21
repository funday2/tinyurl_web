import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.less']
})
export class AboutComponent implements OnInit {
  tabPosition: 'top' | 'right' | 'bottom' | 'left' = 'left';

  ngOnInit(): void {
    if (window.innerWidth < 595) {
      this.tabPosition = 'top';
    } else {
      this.tabPosition = 'left';
    }
  }

  @HostListener("window:resize", []) updateUI() {
    if (window.innerWidth < 595) {
      this.tabPosition = 'top';
    } else {
      this.tabPosition = 'left';
    }
  }
}