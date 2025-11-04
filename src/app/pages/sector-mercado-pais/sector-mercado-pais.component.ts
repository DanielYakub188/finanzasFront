import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SectorMercadoService } from '../../shared/services/recogerInformacion/sector-mercado.service';
import { paises } from '../../shared/utils/paises';
import { sectores } from '../../shared/utils/sectores';
import { respuestaSector } from '../../shared/modells/respuestaSector-interface';
import { TablaConsultaComponent } from '../../shared/components/tablaConsulta/tablaConsulta.component';

@Component({
  selector: 'app-sector-mercado-pais',
  standalone: true,
  imports: [CommonModule, FormsModule, TablaConsultaComponent],
  templateUrl: './sector-mercado-pais.component.html',
  styleUrls: ['./sector-mercado-pais.component.scss']
})
export class SectorMercadoPaisComponent implements OnInit {

  pagina: number = 0;
  paisSeleccionado: string = '';
  sectorSeleccionado: string = '';

  paises: string[] = Object.values(paises);
  paisesFiltrados: string[] = [];
  sectores: string[] = sectores;
  sectoresFiltrados: string[] = [];


  numeroResultados:number = 0;
  tieneMasPaginas: boolean = true;
  empresasSector: respuestaSector[] = [];
  resultadosPorPagina: number = 10;

  constructor(private sectorService: SectorMercadoService) { }

  ngOnInit(): void {
    this.sectoresFiltrados = this.sectores;
  }

  // === FILTRAR PAISES ===
  filtrarPaises() {
    const term = this.paisSeleccionado.trim().toLowerCase();
    if (term.length === 0) {
      this.paisesFiltrados = [];
      return;
    }
    this.paisesFiltrados = this.paises
      .filter(p => p.toLowerCase().includes(term))
      .slice(0, 5);
  }

  // === CARGAR EMPRESAS ===
  cargarEmpresas(resetPagina: boolean = false) {
    if (!this.paisSeleccionado && !this.sectorSeleccionado) return;

    // Si es una nueva búsqueda (clic en “Buscar”), reiniciamos a la página 0
    if (resetPagina) {
      this.pagina = 0;
    }

    this.sectorService.recogerEmpresasPorPaisSector(
      this.sectorSeleccionado,
      this.paisSeleccionado,
      this.pagina
    ).subscribe({
      next: (data) => {
        this.empresasSector = data;
        // si no hay datos, desactivar botón "Siguiente"
        this.tieneMasPaginas = data.length > 0;
      },
      error: (err) => {
        console.error('Error al cargar las empresas por consulta', err);
        this.tieneMasPaginas = false;
      }
    });


    // Actualiza si hay más páginas disponibles
    const maxPagina = Math.ceil(this.numeroResultados / this.resultadosPorPagina) - 1;
    this.tieneMasPaginas = this.pagina < maxPagina;
  }

  // === NAVEGAR A SIGUIENTE PÁGINA ===
  siguientePagina() {
    this.pagina++;
    this.cargarEmpresas(false);
  }

  // === NAVEGAR A PÁGINA ANTERIOR ===
  paginaAnterior() {
    if (this.pagina > 0) {
      this.pagina--;
      this.cargarEmpresas(false);
    }
  }
}
