import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CarteraInversionService } from '../../shared/services/recogerInformacion/carteraInversion.service';
import { respuestaSector } from '../../shared/modells/respuestaSector-interface';
import { TablaConsultaComponent } from '../../shared/components/tablaConsulta/tablaConsulta.component';
@Component({
  selector: 'app-cartera',
  standalone: true,
  imports: [CommonModule, TablaConsultaComponent],
  templateUrl: './cartera.component.html',
  styleUrls: ['./cartera.component.scss']
})
export class CarteraComponent implements OnInit {

  constructor(private carteraService: CarteraInversionService) { }

  listaCartera: respuestaSector[] = []

  indice: number = 1;
  pagina: number = 0;

  numeroResultados: number = 0;
  resultadosPorPagina: number = 10;
  tieneMasPaginas: boolean = true;


  ngOnInit() {
    this.cargarCartera();
  }

  cargarCartera() {
    this.carteraService.recogerListaCartera(this.pagina).subscribe({
      next: (data) => (this.listaCartera = data),
      error: (err) => console.error('Error al cargar cartera:', err),
    });

    this.carteraService.contarResultados().subscribe({
      next: (data) => {
        this.numeroResultados = data

        // Actualiza si hay más páginas disponibles
        const maxPagina = Math.ceil(this.numeroResultados / this.resultadosPorPagina) - 1;
        this.tieneMasPaginas = this.pagina < maxPagina;
      },
      error: (err) => { console.error('Error al contar resultados', err) }
    })
  }


  siguientePagina() {
    const maxPagina = Math.ceil(this.numeroResultados / this.resultadosPorPagina) - 1;
    if (this.pagina < maxPagina) {
      this.pagina++;
      this.cargarCartera();
    }
  }

  paginaAnterior() {
    if (this.pagina > 0) this.pagina--;
    this.cargarCartera();
  }

}
