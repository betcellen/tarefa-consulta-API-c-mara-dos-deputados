  // Importações necessárias
  import { Component, OnInit } from '@angular/core';
  import { CommonModule } from '@angular/common';
  import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
  import { DeputadosService } from '../../services/deputados.service'; 
  import { catchError } from 'rxjs/operators';
  import { of } from 'rxjs'; 


  interface Deputado {
    id: number;
    nome: string;
    siglaPartido: string;
    siglaUf: string;
    urlFoto: string;
  }


  @Component({
    selector: 'app-deputados',
    templateUrl: './deputados.html', 
    styleUrls: ['./deputados.css'],
    imports: [CommonModule, ReactiveFormsModule]
  })
  export class DeputadosComponent implements OnInit {
    
    //Variáveis de Estado
    buscaForm!: FormGroup; 
    deputados: Deputado[] = []; 
    errorMessage: string = '';   
    isLoading: boolean = false; 

    //Injeção de Dependências
    constructor(
      private fb: FormBuilder, 
      private deputadosService: DeputadosService 
    ) { }

    ngOnInit(): void {
      this.buscaForm = this.fb.group({
        // Campo de input com validações (Obrigatório e Mínimo 2 caracteres)
        siglaPartido: ['', [
          Validators.required,              
          Validators.minLength(2),          
        ]]
      });
    }

    // Getter para facilitar o acesso e validação no template
    get siglaPartidoControl() {
      return this.buscaForm.get('siglaPartido');
    }

    // Método de Submissão do Formulário
    onSubmit(): void {
      if (this.buscaForm.valid) {
        const sigla = this.buscaForm.get('siglaPartido')?.value;
        this.buscarDeputados(sigla);
      } else {
        this.errorMessage = 'Por favor, insira uma sigla de partido válida (mínimo 2 caracteres).';
        this.deputados = [];
        this.buscaForm.markAllAsTouched(); 
      }
    }

    // Método de Busca (Comunicação com o Serviço)
    buscarDeputados(sigla: string): void {
      this.errorMessage = '';
      this.deputados = [];
      this.isLoading = true;

      this.deputadosService.buscarDeputadosPorPartido(sigla)
        .pipe(
          catchError(error => {
            console.error('Erro na consulta da API:', error);
            this.errorMessage = 'Ocorreu um erro ao buscar os deputados. Verifique a sigla ou a conexão.';
            this.isLoading = false;
            return of({ dados: [] }); 
          })
        )
        .subscribe({
          next: (response) => {
            this.deputados = response.dados;
            this.isLoading = false; 

            if (this.deputados.length === 0) {
                this.errorMessage = `Nenhum deputado encontrado para o partido "${sigla}".`;
            }
          },
          error: (err) => {
              this.isLoading = false;
          }
        });
    }
  }