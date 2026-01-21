import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';

import { NgZorroAntdModule } from './ng-zorro-antd.module';
import { HttpInterceptorProvider } from '../core/providers/interceptors.provider';
import { RouterExternalLinkDirective } from '../core/directives/external-link.directive';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { AuthLayoutComponent } from './auth.layout';
import { SignInComponent } from './signin.component';
import { SignUpComponent } from './signup.component';

@NgModule({
  declarations: [
    RouterExternalLinkDirective,
    AppComponent,
    AuthLayoutComponent,
    SignInComponent,
    SignUpComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgZorroAntdModule,
    AppRoutingModule,
  ],
  providers: [
    HttpInterceptorProvider
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
