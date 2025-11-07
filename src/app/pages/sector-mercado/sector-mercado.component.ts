import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { respuestaSector } from '../../shared/modells/respuestaSector-interface';
import { SectorMercadoService } from '../../shared/services/recogerInformacion/sector-mercado.service';
import { CommonModule } from '@angular/common';
import { TablaConsultaComponent } from '../../shared/components/tablaConsulta/tablaConsulta.component';

@Component({
  selector: 'app-sector-mercado',
  standalone: true,
  imports: [CommonModule, TablaConsultaComponent],
  templateUrl: './sector-mercado.component.html',
  styleUrls: ['./sector-mercado.component.scss']
})
export class SectorMercadoComponent implements OnInit {

  sectorName: string | null = null;
  empresasSector: respuestaSector[] = [];
  indice: number = 1;
  pagina: number = 0;

  numeroResultados: number = 0;
  resultadosPorPagina: number = 10;
  tieneMasPaginas: boolean = true;

  constructor(private route: ActivatedRoute, private sectorService: SectorMercadoService) { }

  ngOnInit() {
    
    this.pagina=0;
    this.sectorName = this.route.snapshot.paramMap.get('name');
    this.cargarEmpresas();
    this.contarResultados();
  }

  cargarEmpresas() {
    if (!this.sectorName) return;
    this.sectorService.recogerEmpresasPorSector(this.sectorName, this.pagina)
      .subscribe({
        next: (data) => {
          this.empresasSector = data

          // Actualiza si hay más páginas disponibles
          const maxPagina = Math.ceil(this.numeroResultados / this.resultadosPorPagina) - 1;
          this.tieneMasPaginas = this.pagina < maxPagina;
        },
        error: (error) => {
          console.error(`Error al cargar la tabla de empresas`, error)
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
    if (!this.sectorName) return;
    this.sectorService.contarNumeroResultados(this.sectorName, "", "","").subscribe({
      next: (data) => {
        this.numeroResultados = data;
      },
      error: (err) => {
        console.error(`Error al contar el numero de resultados: `, err)
      }
    })
  }
}
