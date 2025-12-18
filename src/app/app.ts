import { Component } from '@angular/core';
import { DeputadosComponent } from './deputados/deputados/deputados';

@Component({
  selector: 'app-root',
  imports: [DeputadosComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'consulta a camera de deputados'; 
}