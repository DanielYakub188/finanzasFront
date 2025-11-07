import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TablaConsultaComponent } from '../../shared/components/tablaConsulta/tablaConsulta.component';
import { respuestaSector } from '../../shared/modells/respuestaSector-interface';
import { ActivatedRoute } from '@angular/router';
import { SectorMercadoService } from '../../shared/services/recogerInformacion/sector-mercado.service';

@Component({
  selector: 'app-sector-industria',
  standalone:true,
  imports:[CommonModule,TablaConsultaComponent],
  templateUrl: './sector-industria.component.html',
  styleUrls: ['./sector-industria.component.scss']
})
export class SectorIndustriaComponent implements OnInit {

  industriaName: string | null = null;
  empresasSector: respuestaSector[] = [];
  indice: number = 1;
  pagina: number = 0;

  numeroResultados: number = 0;
  resultadosPorPagina: number = 10;
  tieneMasPaginas: boolean = true;

  constructor(private route: ActivatedRoute, private sectorService: SectorMercadoService) { }

  ngOnInit() {
    
    this.pagina=0;
    this.industriaName = this.route.snapshot.paramMap.get('name');
    this.cargarEmpresas();
    this.contarResultados();
  }

  cargarEmpresas() {
    if (!this.industriaName) return;
    this.sectorService.recogerEmpresasPorIndustria(this.industriaName, this.pagina)
      .subscribe({
        next: (data) => {
          this.empresasSector = data

          // Actualiza si hay más páginas disponibles
          const maxPagina = Math.ceil(this.numeroResultados / this.resultadosPorPagina) - 1;
          this.tieneMasPaginas = this.pagina < maxPagina;
        },
        error: (error) => {
          console.error(`Error al cargar la tabla de empresas por industria`, error)
        }
      });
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
    if (!this.industriaName) return;
    this.sectorService.contarNumeroResultados("", "", "",this.industriaName).subscribe({
      next: (data) => {
        this.numeroResultados = data;
      },
      error: (err) => {
        console.error(`Error al contar el numero de resultados: `, err)
      }
    })
  }
}
