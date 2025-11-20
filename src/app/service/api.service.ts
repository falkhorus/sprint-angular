import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'; // Importe o Observable
import { Veiculo, VeiculosAPI} from '../models/veiculo.model';
import { VeiculoInfo } from '../models/veiculoInfo.model';
import { Usuario } from '../models/usuario.model';


// (Importe seus modelos de dados, se os tiver)
// import { Vehicle } from './models/vehicle.model';
// import { VehicleData } from './models/vehicleData.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // URLs Corretas (baseadas no seu api.js)
  private API_VEICULOS:string = 'http://localhost:3001/vehicles';     // <- GET
  private API_DADOS_VIN:string = 'http://localhost:3001/vehicleData'; // <- POST

  private API_USUARIOS:string = 'http://localhost:3001/login'; // <- POST usado para viar dados de login

  constructor(private http: HttpClient) { }



logar(nome: string, senha: string): Observable<Usuario> {
    return this.http.post<Usuario>(this.API_USUARIOS, {nome, senha});
  }

  /**
   * (Passo 8) Busca a lista de veículos da API
   * (Chamado pelo DashboardComponent)
   */
  buscarVehicles(): Observable<VeiculosAPI> { // Você pode trocar 'any[]' por 'Vehicle[]'
    return this.http.get<VeiculosAPI>(this.API_VEICULOS);
  }

  /**
   * (Passo 11) Busca os dados da tabela usando o VIN
   * (Chamado pelo DashboardComponent)
   */
  buscarVehicleData(vin: string): Observable<VeiculoInfo> { // Você pode trocar 'any' por 'VehicleData'
    // A API espera um objeto { vin: "..." }
    const body = { vin: vin }; 

    return this.http.post<VeiculoInfo>(this.API_DADOS_VIN, body);
  }
}