import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home.component';
import { AboutComponent } from './about.component';
import { IntroductionComponent } from './introduction.component';
import { ContactComponent } from './contact.component';
import { HelpComponent } from './help.component';
import { ScenarioComponent } from './scenario.component';
import { StatisticComponent } from './statistic.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'about',
    component: AboutComponent,
  },
  {
    path: 'introduction',
    component: IntroductionComponent,
  },
  {
    path: 'scenario',
    component: ScenarioComponent,
  },
  {
    path: 'statistic',
    component: StatisticComponent,
  },
  {
    path: 'help',
    component: HelpComponent,
  },
  {
    path: 'contact',
    component: ContactComponent,
  },
  { path: '', redirectTo: '', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
