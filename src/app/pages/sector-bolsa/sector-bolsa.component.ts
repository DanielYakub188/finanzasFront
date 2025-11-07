import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SectorMercadoService } from '../../shared/services/recogerInformacion/sector-mercado.service';
import { respuestaSector } from '../../shared/modells/respuestaSector-interface';
import { TablaConsultaComponent } from '../../shared/components/tablaConsulta/tablaConsulta.component';

@Component({
  selector: 'app-sector-bolsa',
  standalone: true,
  imports: [TablaConsultaComponent],
  templateUrl: './sector-bolsa.component.html',
  styleUrls: ['./sector-bolsa.component.scss']
})
export class SectorBolsaComponent implements OnInit {

  bolsaName: string | null = null;
  empresasSector: respuestaSector[] = [];
  pagina: number = 0;

  numeroResultados: number = 0;
  resultadosPorPagina: number = 10; // ⚙️ Ajusta según tu backend
  tieneMasPaginas: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private sectorService: SectorMercadoService
  ) {}

  ngOnInit() {
    
    this.pagina=0;
    this.bolsaName = this.route.snapshot.paramMap.get('name');
    this.contarResultados();
  }

  /**
   * Cargar empresas según la bolsa y la página actual
   */
  cargarEmpresas() {
    if (!this.bolsaName) return;

    this.sectorService.recogerEmpresasPorBolsa(this.bolsaName, this.pagina).subscribe({
      next: (data) => {
        this.empresasSector = data;
        // Actualiza si hay más páginas disponibles
        const maxPagina = Math.ceil(this.numeroResultados / this.resultadosPorPagina) - 1;
        this.tieneMasPaginas = this.pagina < maxPagina;
      },
      error: (error) => {
        console.error('Error al cargar la tabla de empresas', error);
      }
    });
  }

  /**
   * Contar el total de resultados disponibles
   */
  contarResultados() {
    if (!this.bolsaName) return;

    this.sectorService.contarNumeroResultados('', '', this.bolsaName,"").subscribe({
      next: (data) => {
        this.numeroResultados = data;
        // Reinicia a la primera página siempre que se cuenta
        this.pagina = 0;
        this.cargarEmpresas();
      },
      error: (err) => {
        console.error('Error al contar el número de resultados', err);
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

  /**
   * Ir a la página anterior
   */
  paginaAnterior() {
    if (this.pagina > 0) {
      this.pagina--;
      this.cargarEmpresas();
    }
  }
}
