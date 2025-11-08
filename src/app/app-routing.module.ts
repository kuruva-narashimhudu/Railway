import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashbordComponent } from './componets/dashbord/dashbord.component';
import { TeketsComponent } from './componets/dashbord/tekets/tekets.component';
import { StatasComponent } from './componets/dashbord/statas/statas.component';

const routes: Routes = [
  {path:'',component:DashbordComponent,children:[
    {path:'tekets',component:TeketsComponent},
    {path:'statas', component:StatasComponent},
  ]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
