import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';

import { AppLayoutComponent } from './app.layout';
import { NgZorroAntdModule } from './ng-zorro-antd.module';

import { AppComponent } from './app.component';
import { HomeComponent } from './home.component';

import { RouterExternalLinkDirective } from '../core/directives/external-link.directive';
import { AboutComponent } from './about.component';
import { IntroductionComponent } from './introduction.component';
import { ContactComponent } from './contact.component';
import { HelpComponent } from './help.component';
import { ScenarioComponent } from './scenario.component';
import { StatisticComponent } from './statistic.component';

@NgModule({
  declarations: [
    AppLayoutComponent,
    AppComponent,
    HomeComponent,
    AboutComponent,
    IntroductionComponent,
    HelpComponent,
    ContactComponent,
    ScenarioComponent,
    StatisticComponent,
    RouterExternalLinkDirective,
  ],
  imports: [
    NgZorroAntdModule,
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
  ],
  providers: [
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
