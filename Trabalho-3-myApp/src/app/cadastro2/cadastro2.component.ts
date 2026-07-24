import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cadastro2',
  templateUrl: './cadastro2.component.html',
  styleUrls: ['./cadastro2.component.css']
})
export class Cadastro2Component {
  id?: number;
  result: any;
  resultGet: any;
  novoCadastro: any = {};

  constructor(private http: HttpClient) { }

  public get():void {
    const url = `https://bu.furb.br/mcardoso/progWeb/apiRestAval.php/cadastro/${this.id}`;
    this.http.get(url).subscribe((resultGet: any) => {
      this.resultGet = resultGet;
      this.result = "zummm";
      console.log(this.resultGet);
    });
  }
  
  public put(): void {
    const url = `https://bu.furb.br/mcardoso/progWeb/apiRestAval.php/cadastro`;
    this.http.put(url, this.novoCadastro).subscribe((response: any) => {
      this.result = response;
      this.resultGet = null;
      console.log(this.result);
    });
  }

  public delete():void {
    const url = `https://bu.furb.br/mcardoso/progWeb/apiRestAval.php/cadastro`;
    this.http.delete(url).subscribe((response: any) => {
      this.result = response;
      console.log(this.result);
    });
  }

  
  
}
