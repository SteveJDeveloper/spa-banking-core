import { Routes } from '@angular/router';
import { ClientsComponent } from './pages/clients/clients.component';
import { AccountsComponent } from './pages/accounts/accounts.component';
import { DashboardComponent } from './layouts/dashboard/dashboard.component';
import { ClientFormComponent } from './pages/client-form/client-form.component';
import { AccountFormComponent } from './pages/account-form/account-form.component';
import { MovementsComponent } from './pages/movements/movements.component';
import { MovementFormComponent } from './pages/movement-form/movement-form.component';
import { ReportsComponent } from './pages/reports/reports.component';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  { 
    path: '', 
    component: DashboardComponent, 
    children: [
      { path: 'home', component: HomeComponent },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ] 
  },
  {
    path: 'clients',
    component: DashboardComponent,
    children: [
      { path: '', component: ClientsComponent },
      { path: 'create', component: ClientFormComponent },
      { path: 'edit', component: ClientFormComponent },
      { path: 'accounts/:id', component: AccountsComponent },
    ],
  },
  {
    path: 'accounts',
    component: DashboardComponent,
    children: [
      { path: '', component: AccountsComponent },
      { path: 'create', component: AccountFormComponent },
      { path: 'edit', component: AccountFormComponent },
      { path: 'movements/:id', component: MovementsComponent },
    ],
  },
  {
    path: 'movements',
    component: DashboardComponent,
    children: [
      { path: '', component: MovementsComponent },
      { path: 'create', component: MovementFormComponent },
      { path: 'edit', component: MovementFormComponent },
    ],
  },
  {
    path: 'reports',
    component: DashboardComponent,
    children: [{ path: ':id', component: ReportsComponent }],
  },
  { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
