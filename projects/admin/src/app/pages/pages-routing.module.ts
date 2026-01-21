import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';

import { PagesComponent } from './pages.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UrlsComponent } from './urls/urls.component';
import { DomainsComponent } from './domains/domains.component';
import { UsersComponent } from './users/users.component';
import { PackagesComponent } from './packages/packages.component';
import { ConfigurationsComponent } from './configurations/configurations.component';
import { TemplatesComponent } from './templates/templates.component';
import { OrdersComponent } from './orders/orders.component';
import { UrlClearTasksComponent } from './cleartask/cleartask.component';
import { DomainConfigurationFromComponent } from './domains/domain.configuration.form';

const routes: Routes = [{
  path: '',
  component: PagesComponent,
  children: [
    {
      path: 'dashboard',
      component: DashboardComponent,
    },
    {
      path: 'users',
      component: UsersComponent,
    },
    {
      path: 'domains',
      component: DomainConfigurationFromComponent,
    },
    {
      path: 'urls',
      component: UrlsComponent,
    },
    {
      path: 'templates',
      component: TemplatesComponent,
    },
    {
      path: 'packages',
      component: PackagesComponent,
    },
    {
      path: 'configurations',
      component: ConfigurationsComponent,
    },
    {
      path: 'orders',
      component: OrdersComponent,
    },
    {
      path: '',
      redirectTo: 'dashboard',
      pathMatch: 'full',
    },
    {
      path: '**',
      redirectTo: 'dashboard',
    },
  ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PagesRoutingModule {
}