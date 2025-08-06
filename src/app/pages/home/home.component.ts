import { Component, OnInit } from '@angular/core';
import { sistema } from 'src/app/models/sistema';
import { SistemaService } from 'src/app/services/sistema.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit{

  sistemas: sistema[] = [];
  sistemasTodos: sistema[] =[];

  constructor(private sistemaService: SistemaService){}

  ngOnInit(): void {
      this.sistemaService.RecuperarSistemas().subscribe(data => {
        //console.log();
        const dados = data.dados;
        this.sistemas = data.dados;
        this.sistemasTodos = data.dados;
      })
  }

search(event: Event){
  const target = event.target as HTMLInputElement;
  const value = target.value.toLocaleLowerCase();
  this.sistemas = this.sistemasTodos.filter(sistema =>{
    return sistema.sistema?.toLowerCase().includes(value);
  })
}

}
