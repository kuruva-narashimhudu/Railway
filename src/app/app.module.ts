import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashbordComponent } from './componets/dashbord/dashbord.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { StatasComponent } from './componets/dashbord/statas/statas.component';

@NgModule({
  declarations: [
    AppComponent,
    DashbordComponent,
    StatasComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
