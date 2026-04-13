import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ProductListComponent } from './inventory/product-list/product-list.component';
import { ProductFormComponent } from './inventory/product-form/product-form.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'inventory', component: ProductListComponent, canActivate: [AuthGuard] },
  { path: 'inventory/add', component: ProductFormComponent, canActivate: [AuthGuard] },
  { path: 'inventory/edit/:id', component: ProductFormComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: '/inventory', pathMatch: 'full' },
  { path: '**', redirectTo: '/inventory' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
