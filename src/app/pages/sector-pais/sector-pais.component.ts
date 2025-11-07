import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { SectorMercadoService } from '../../shared/services/recogerInformacion/sector-mercado.service';
import { respuestaSector } from '../../shared/modells/respuestaSector-interface';
import { TablaConsultaComponent } from '../../shared/components/tablaConsulta/tablaConsulta.component';

@Component({
  selector: 'app-sector-pais',
  standalone: true,
  imports: [TablaConsultaComponent, CommonModule],
  templateUrl: './sector-pais.component.html',
  styleUrls: ['./sector-pais.component.scss']
})
export class SectorPaisComponent implements OnInit {

  pais: string | null = null;
  empresasSector: respuestaSector[] = [];
  indice: number = 1;
  pagina: number = 1;

  numeroResultados: number = 0;
  resultadosPorPagina: number = 10;
  tieneMasPaginas: boolean = true;

  constructor(private route: ActivatedRoute, private sectorService: SectorMercadoService) { }

  ngOnInit() {
    this.pagina=0;
    this.pais = this.route.snapshot.paramMap.get('name');
    this.cargarEmpresas();
    this.contarResultados();

  }
  cargarEmpresas() {
    if (!this.pais) return;
    this.sectorService.recogerEmpresasPorPais(this.pais, this.pagina)
      .subscribe({
        next: (data) => {
          this.empresasSector = data
        },
        error: (error) => {
          console.error(`Error al cargar la tabla de empresas`, error)
        }
      });

    // Actualiza si hay más páginas disponibles
    const maxPagina = Math.ceil(this.numeroResultados / this.resultadosPorPagina) - 1;
    this.tieneMasPaginas = this.pagina < maxPagina;

  }

  /**
   * Ir a la página siguiente
   */
  siguientePagina() {
    const maxPagina = Math.ceil(this.numeroResultados / this.resultadosPorPagina) - 1;
    if (this.pagina < maxPagina) {
      this.pagina++;
      this.cargarEmpresas();
    }
  }

  paginaAnterior() {
    if (this.pagina > 0) {
      this.pagina--;
      this.cargarEmpresas();
    }
  }

  contarResultados() {
    if (!this.pais) return;
    this.sectorService.contarNumeroResultados("", this.pais, "","").subscribe({
      next: (data) => {
        this.numeroResultados = data;
      },
      error: (err) => {
        console.error(`Error al contar el numero de resultados: `, err)
      }
    })
  }
}
