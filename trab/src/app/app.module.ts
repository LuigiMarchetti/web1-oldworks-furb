import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AppHeaderComponent } from './view/app-header/app-header.component';
import { FooterComponent } from './view/footer/footer.component';
import { NavbarComponent } from './view/navbar/navbar.component';
import { MainComponent } from './view/main/main.component';
import { HomePageComponent } from './view/home-page/home-page.component';
import { CadastroComponent } from './view/funcionarios/cadastro.component';
import { Cadastro2Component } from './view/funcionarios/cadastro2.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';



@NgModule({
  declarations: [
    AppComponent,
    AppHeaderComponent,
    FooterComponent,
    NavbarComponent,
    MainComponent,
    HomePageComponent,
    CadastroComponent,
    Cadastro2Component
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
