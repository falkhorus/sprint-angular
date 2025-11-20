import { Component } from '@angular/core';
import { HeaderComponent } from '../../layout/header/header.component';
import { Veiculo, Veiculos } from '../../models/veiculo.model';
import { ApiService } from '../../service/api.service';
import { CommonModule } from '@angular/common';
import { FormsModule} from '@angular/forms'; 
import { VeiculoInfo } from '../../models/veiculoInfo.model';


@Component({
  selector: 'app-dashboard',
  imports: [ HeaderComponent, CommonModule, FormsModule ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})


export class DashboardComponent {
  veiculos!: Veiculos;
  veiculoEncontrado?: VeiculoInfo;  
  veiculoSelecionado?: Veiculo;

   public constructor(private apiService: ApiService) { 

    this.buscaVeiculos()

   }

   buscaVeiculos(){
    this.apiService.buscarVehicles().subscribe({
       next: (retornoApi) => {
         this.veiculos = retornoApi.vehicles;
       },
       error: (erro) => {
         console.error('Erro ao buscar veículos:', erro);
       }
     })

   }

   buscaDadosVeiculos(vin:string) {
    this.apiService.buscarVehicleData(vin).subscribe({
      next: (retornoApi) => {
        this.veiculoEncontrado = retornoApi;
      },
      error: (erro) => {
        console.error('Erro ao buscar dados do veículo:', erro);
      }
    });
   }





}
