import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CadastroComponent } from './view/funcionarios/cadastro.component';
import { HomePageComponent } from './view/home-page/home-page.component';
import { Cadastro2Component } from './view/funcionarios/cadastro2.component';

const routes: Routes = [
  {
    path: '',
    component: HomePageComponent
  },
  {
    path: 'cadastro',
    component: CadastroComponent
  },

  { path: 'cadastro2', component: Cadastro2Component },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
  
})
export class AppRoutingModule { }
