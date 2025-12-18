import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Deputado {
  id: number;
  nome: string;
  siglaPartido: string;
  siglaUf: string;
  urlFoto: string;
}

interface DeputadosApiResponse {
  dados: Deputado[];
}

@Injectable({
  providedIn: 'root'
})
export class DeputadosService {
  // Base URL para a API de deputados (lista de deputados)
  private apiUrl = 'https://dadosabertos.camara.leg.br/api/v2/deputados';

  constructor(private http: HttpClient) { }

  /**
   * Método para buscar deputados por sigla de partido.
   * @param sigla A sigla do partido (ex: "PT", "PL", "PSDB").
   * @returns Um Observable com a resposta da API.
   */
  buscarDeputadosPorPartido(sigla: string): Observable<DeputadosApiResponse> {
    // Criando os parâmetros HTTP. A API usa 'siglaPartido' como nome do parâmetro.
    let params = new HttpParams();
    params = params.append('siglaPartido', sigla.toUpperCase()); 

    params = params.append('ordem', 'ASC');
    params = params.append('ordenarPor', 'nome');

    return this.http.get<DeputadosApiResponse>(this.apiUrl, { params: params });
  }
}