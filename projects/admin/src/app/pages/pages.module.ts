import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgZorroAntdModule } from '../ng-zorro-antd.module';
import { NgxEchartsModule } from 'ngx-echarts';

import { PagesRoutingModule } from './pages-routing.module';
import { PagesComponent } from './pages.component';

import { DashboardComponent } from './dashboard/dashboard.component';
import { UsersComponent } from './users/users.component';
import { DomainsComponent } from './domains/domains.component';
import { DomainFormComponent } from './domains/domain.form.component';
import { UrlsComponent } from './urls/urls.component';
import { UrlAnalyzerComponent } from './urls/analyzer.component';
import { UrlMetricsComponent } from './urls/metrics.component';
import { UrlStatsComponent } from './urls/stats.component';
import { PackagesComponent } from './packages/packages.component';
import { PackageFormComponent } from './packages/form.component';
import { PermissionFormComponent } from './packages/permission.component';
import { QuotaFormComponent } from './packages/quota.component';
import { ConfigurationsComponent } from './configurations/configurations.component';
import { UserPasswordFormComponent } from './users/password.form';
import { UserPackageFormComponent } from './users/package.form';
import { TemplatesComponent } from './templates/templates.component';
import { TemplateFormComponent } from './templates/template.form';
import { OrdersComponent } from './orders/orders.component';
import { AuthLayoutComponent } from 'projects/auth/src/app/auth.layout';
import { SignInComponent } from 'projects/auth/src/app/signin.component';
import { SignUpComponent } from 'projects/auth/src/app/signup.component';
import { TermsComponent } from 'projects/auth/src/app/terms.component';
import { UrlClearTasksComponent } from './cleartask/cleartask.component';
import { UrlClearTaskFormComponent } from './cleartask/cleartask.form';
import { DomainConfigurationFromComponent } from './domains/domain.configuration.form';
import { BackupDomainsComponent } from './domains/backupdomains.component';
import { BackupDomainFormComponent } from './domains/backupdomain.form.component';
import { DomainDetectTasksComponent } from './detectdomaintask/detectdomaintask.component';
import { DomainDetectTaskFormComponent } from './detectdomaintask/detectdomaintask.form';
import { DomainDetectResultsComponent } from './detectdomaintask/detectdomainresult.component';

@NgModule({
  declarations: [
    AuthLayoutComponent,
    SignInComponent,
    SignUpComponent,
    TermsComponent,
    DashboardComponent,
    PagesComponent,
    UsersComponent,
    DomainsComponent,
    DomainFormComponent,
    BackupDomainsComponent,
    BackupDomainFormComponent,
    DomainConfigurationFromComponent,
    UrlsComponent,
    PackagesComponent,
    PackageFormComponent,
    PermissionFormComponent,
    QuotaFormComponent,
    ConfigurationsComponent,
    UserPasswordFormComponent,
    UserPackageFormComponent,
    TemplatesComponent,
    TemplateFormComponent,
    UrlAnalyzerComponent,
    UrlMetricsComponent,
    UrlStatsComponent,
    OrdersComponent,
    UrlClearTasksComponent,
    UrlClearTaskFormComponent,
    DomainDetectTasksComponent,
    DomainDetectTaskFormComponent,
    DomainDetectResultsComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgZorroAntdModule,
    PagesRoutingModule,
    NgxEchartsModule.forRoot({
      echarts: () => import('echarts'),
    }),
  ],
})
export class PagesModule {
}