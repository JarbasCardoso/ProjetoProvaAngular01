import { Component,OnInit,inject } from '@angular/core';
import { CargoModel } from '../../models/cargo.model';
import { CargoService } from '../../services/cargo.service';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-cargos',
  imports: [CommonModule],
  templateUrl: './cargos.html',
  styleUrl: './cargos.css',
})
export class Cargos implements OnInit {
  private service=inject(CargoService);
  listaCargos:CargoModel[]=[];
  ngOnInit(): void {
    this.service.get().subscribe(dados=>{
      this.listaCargos=dados;
    })
  }
}
