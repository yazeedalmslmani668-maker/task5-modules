import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatTabsModule } from '@angular/material/tabs';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Main } from './main/main';

@NgModule({
  declarations: [App, Main],
  imports: [BrowserModule, AppRoutingModule, BrowserAnimationsModule, MatTabsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule { }