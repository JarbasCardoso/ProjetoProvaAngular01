import { Component,OnInit,inject } from '@angular/core';
import { DepartamentoModel } from '../../models/departamento.model';
import { DepartamentoService } from '../../services/departamento.service';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-departamentos',
  imports: [CommonModule],
  templateUrl: './departamentos.html',
  styleUrl: './departamentos.css',
})
export class Departamentos implements OnInit {
  private service=inject(DepartamentoService);
  listaDepartamentos:DepartamentoModel[]=[];
  ngOnInit(): void {
    this.service.get().subscribe(dados=>{
      this.listaDepartamentos=dados;
    })
  }
}
