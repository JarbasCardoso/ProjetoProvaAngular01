import { Component,OnInit,inject } from '@angular/core';
import { FuncionarioModel } from '../../models/funcionario.model';
import { FuncionarioService } from '../../services/funcionario.service';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-funcionarios',
  imports: [CommonModule],
  templateUrl: './funcionarios.html',
  styleUrl: './funcionarios.css',
})
export class Funcionarios implements OnInit {
  private service=inject(FuncionarioService);
  listaFuncionarios:FuncionarioModel[]=[];
  ngOnInit(): void {
    this.service.get().subscribe(dados=>{
      this.listaFuncionarios=dados;
    })
  }
}
