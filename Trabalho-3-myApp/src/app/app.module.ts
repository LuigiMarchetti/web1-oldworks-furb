import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AppHeaderComponent } from './view/app-header/app-header.component';
import { FooterComponent } from './view/footer/footer.component';
import { NavbarComponent } from './view/navbar/navbar.component';
import { MainComponent } from './view/main/main.component';
import { HomePageComponent } from './view/home-page/home-page.component';
import { FuncionariosComponent } from './view/funcionarios/funcionarios.component';
import { EmployeeModule } from './components/employee/employee.module';
import { Cadastro2Component } from './cadastro2/cadastro2.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    AppHeaderComponent,
    FooterComponent,
    NavbarComponent,
    MainComponent,
    HomePageComponent,
    FuncionariosComponent,
    Cadastro2Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    EmployeeModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
