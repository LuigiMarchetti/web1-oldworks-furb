import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cadastro2',
  templateUrl: './cadastro2.component.html',
  styleUrls: ['./cadastro2.component.css']

})
export class Cadastro2Component {
  id?: number;
  resultado: any;
  novoCadastro: any = {};

  constructor(private http: HttpClient) { }

  consultar() {
    const url = `https://bu.furb.br/mcardoso/progWeb/apiRestAval.php/cadastro/${this.id}`;
    this.http.get(url).subscribe((response: any) => {
      this.resultado = response;
    });
  }

  excluir() {
    const url = `https://bu.furb.br/mcardoso/progWeb/apiRestAval.php/cadastro`;
    this.http.delete(url).subscribe((response: any) => {
      this.resultado = response;
    });
  }

  inserir() {
    const url = `https://bu.furb.br/mcardoso/progWeb/apiRestAval.php/cadastro`;
    this.http.put(url, this.novoCadastro).subscribe((response: any) => {
      this.resultado = response;
    });
  }
}
