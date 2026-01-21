import { NgModule } from '@angular/core';
import { PagesRoutingModule } from './pages-routing.module';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

import { NgZorroAntdModule } from '../ng-zorro-antd.module';
import { NgxEchartsModule } from 'ngx-echarts';
import { MarkdownModule } from 'ngx-markdown';

import { DashboardComponent } from './dashboard/dashboard.component';
import { UserProfileComponent } from './profile/profile.component';
import { UserPasswordFormComponent } from './profile/password.form';
import { DomainsComponent } from './domains/domains.component';
import { DomainFormComponent } from './domains/domain.form';
import { PagesComponent } from './pages.component';
import { UrlsComponent } from './urls/urls.component';
import { UrlFormComponent } from './urls/url.form';
import { UrlGroupsComponent } from './urlgroups/urlgroups.component';
import { UrlGroupFormComponent } from './urlgroups/urlgroup.form';
import { UrlDirectLinkFormComponent } from './urls/directlink.component';
import { ApisComponent } from './apis/apis.component';
import { PackagesComponent } from './packages/packages.component';
import { UrlOrderComponent } from './packages/order.form';
import { UrlOrdersComponent } from './orders/orders.component';
import { UrlOrderPaymentComponent } from './orders/payment.component';
import { UrlAnalyzerComponent } from './urls/analyzer.component';
import { UrlMetricsComponent } from './urls/metrics.component';
import { UrlStatsComponent } from './urls/stats.component';
import { UrlMiniProgramFormComponent } from './urls/miniprogram.component';
import { UrlsFormComponent } from './urls/urls.form';
import { SignInComponent } from 'projects/auth/src/app/signin.component';
import { SignUpComponent } from 'projects/auth/src/app/signup.component';
import { TermsComponent } from 'projects/auth/src/app/terms.component';
import { AuthLayoutComponent } from 'projects/auth/src/app/auth.layout';
import { UrlSmartJumpFormComponent } from './urls/smartjump.component';
import { UrlDeviceJumpFormComponent } from './urls/devicejump.component';
import { UrlWeightJumpFormComponent } from './urls/weightjump.component';
import { UrlTimeJumpFormComponent } from './urls/timejump.component';
import { UrlRegionJumpFormComponent } from './urls/regionjump.component';
import { UrlBurnReadJumpFormComponent } from './urls/burnreadjump.component';
import { UrlPassowrdJumpFormComponent } from './urls/passwordjump.component';

@NgModule({
  declarations: [
    AuthLayoutComponent,
    SignInComponent,
    SignUpComponent,
    TermsComponent,
    DashboardComponent,
    UserProfileComponent,
    UserPasswordFormComponent,
    PagesComponent,
    DomainsComponent,
    DomainFormComponent,
    UrlsComponent,
    UrlFormComponent,
    UrlsFormComponent,
    UrlGroupsComponent,
    UrlGroupFormComponent,
    UrlDirectLinkFormComponent,
    UrlMiniProgramFormComponent,
    UrlSmartJumpFormComponent,
    UrlDeviceJumpFormComponent,
    UrlWeightJumpFormComponent,
    UrlTimeJumpFormComponent,
    UrlRegionJumpFormComponent,
    UrlBurnReadJumpFormComponent,
    UrlPassowrdJumpFormComponent,
    ApisComponent,
    PackagesComponent,
    UrlOrderComponent,
    UrlOrdersComponent,
    UrlOrderPaymentComponent,
    UrlAnalyzerComponent,
    UrlMetricsComponent,
    UrlStatsComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgZorroAntdModule,
    NgxEchartsModule.forRoot({
      echarts: () => import('echarts'),
    }),
    MarkdownModule.forRoot({ loader: HttpClient }),
    PagesRoutingModule,
  ],
  providers: [
  ],
})
export class PagesModule {
}