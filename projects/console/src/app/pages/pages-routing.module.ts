import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';

import { PagesComponent } from './pages.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserProfileComponent } from './profile/profile.component';
import { UrlsComponent } from './urls/urls.component';
import { DomainsComponent } from './domains/domains.component';
import { UrlGroupsComponent } from './urlgroups/urlgroups.component';
import { ApisComponent } from './apis/apis.component';
import { PackagesComponent } from './packages/packages.component';
import { UrlOrdersComponent } from './orders/orders.component';

const routes: Routes = [{
  path: '',
  component: PagesComponent,
  children: [
    {
      path: 'dashboard',
      component: DashboardComponent,
    },
    {
      path: 'profile',
      component: UserProfileComponent,
    },
    {
      path: 'packages',
      component: PackagesComponent,
    },
    {
      path: 'domains',
      component: DomainsComponent,
    },
    {
      path: 'urlgroups',
      component: UrlGroupsComponent,
    },
    {
      path: 'urls',
      component: UrlsComponent,
    },
    {
      path: 'apis',
      component: ApisComponent,
    },
    {
      path: 'orders',
      component: UrlOrdersComponent,
    },
    {
      path: 'orders/:oid',
      component: UrlOrdersComponent,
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