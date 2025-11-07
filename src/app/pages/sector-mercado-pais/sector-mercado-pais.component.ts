import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SectorMercadoService } from '../../shared/services/recogerInformacion/sector-mercado.service';
import { respuestaSector } from '../../shared/modells/respuestaSector-interface';
import { TablaConsultaComponent } from '../../shared/components/tablaConsulta/tablaConsulta.component';
import { MapPaisesIndustriasSectores } from '../../shared/modells/mapPaisesIndustriasSectores';

@Component({
  selector: 'app-sector-mercado-pais',
  standalone: true,
  imports: [CommonModule, FormsModule, TablaConsultaComponent],
  templateUrl: './sector-mercado-pais.component.html',
  styleUrls: ['./sector-mercado-pais.component.scss']
})
export class SectorMercadoPaisComponent implements OnInit {

  pagina: number = 0;

  // Selecciones actuales
  paisSeleccionado: string = '';
  sectorSeleccionado: string = '';
  industriaSeleccionada: string = '';

  paisesSeleccionados: string[] = [];
  sectoresSeleccionados: string[] = [];
  industriasSeleccionadas: string[] = [];

  // Datos para selects
  listaDatos: MapPaisesIndustriasSectores = {
    paises: [],
    industrias: [],
    sectores: []
  };

  // Resultados
  numeroResultados: number = 0;
  tieneMasPaginas: boolean = true;
  empresasSector: respuestaSector[] = [];
  resultadosPorPagina: number = 10;

  // Orden
  ordenarPor: string = "";
  direccionOrden: string = "";

  constructor(private sectorService: SectorMercadoService) {}

  ngOnInit(): void {
    this.contar();
    this.recogerListaDeDatos();
  }

  recogerListaDeDatos() {
    this.sectorService.recogerListaDatos().subscribe({
      next: (data) => {
        this.listaDatos = data;
      },
      error: (err) => {
        console.error('Error al recoger la lista de datos', err);
      }
    });
  }

  cargarEmpresas() {
    // 🔹 Reinicia la paginación al hacer una nueva búsqueda
    this.pagina = 0;

    this.sectorService.recogerConsultaPaisSectorIndustria(
      this.sectoresSeleccionados,
      this.paisesSeleccionados,
      this.industriasSeleccionadas,
      this.pagina,
      this.ordenarPor,
      this.direccionOrden
    ).subscribe({
      next: (data) => {
        this.empresasSector = data;
        this.tieneMasPaginas = data.length >= this.resultadosPorPagina;
      },
      error: (err) => {
        console.error('Error al cargar empresas', err);
      }
    });

    this.contar();
  }

  contar() {
    this.sectorService.contarNumeroResultadosAvanzado(
      this.paisesSeleccionados,
      this.sectoresSeleccionados,
      this.industriasSeleccionadas
    ).subscribe({
      next: (data) => {
        this.numeroResultados = data;
      },
      error: (err) => {
        console.error('Error al contar resultados', err);
      }
    });
  }

  // 🔹 Paginación
  siguientePagina() {
    this.pagina++;
    this.cargarPaginaActual();
  }

  paginaAnterior() {
    if (this.pagina > 0) {
      this.pagina--;
      this.cargarPaginaActual();
    }
  }

  // 🔹 Cargar página actual (sin reiniciar)
  private cargarPaginaActual() {
    this.sectorService.recogerConsultaPaisSectorIndustria(
      this.sectoresSeleccionados,
      this.paisesSeleccionados,
      this.industriasSeleccionadas,
      this.pagina,
      this.ordenarPor,
      this.direccionOrden
    ).subscribe({
      next: (data) => {
        this.contar()
        this.empresasSector = data;
        this.tieneMasPaginas = data.length >= this.resultadosPorPagina;
      },
      error: (err) => {
        console.error('Error al cambiar de página', err);
      }
    });
  }

  // 🔹 Selección de filtros
  onSeleccionarPais(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    if (value && !this.paisesSeleccionados.includes(value)) {
      this.paisesSeleccionados.push(value);
    }
    this.paisSeleccionado = ''; // resetea el select
  }

  onSeleccionarSector(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    if (value && !this.sectoresSeleccionados.includes(value)) {
      this.sectoresSeleccionados.push(value);
    }
    this.sectorSeleccionado = '';
  }

  onSeleccionarIndustria(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    if (value && !this.industriasSeleccionadas.includes(value)) {
      this.industriasSeleccionadas.push(value);
    }
    this.industriaSeleccionada = '';
  }

  // 🔹 Eliminar filtros
  eliminarPais(pais: string) {
    this.paisesSeleccionados = this.paisesSeleccionados.filter(p => p !== pais);
  }

  eliminarSector(sector: string) {
    this.sectoresSeleccionados = this.sectoresSeleccionados.filter(s => s !== sector);
  }

  eliminarIndustria(industria: string) {
    this.industriasSeleccionadas = this.industriasSeleccionadas.filter(i => i !== industria);
  }

  limpiarFiltros() {
    this.paisesSeleccionados = [];
    this.sectoresSeleccionados = [];
    this.industriasSeleccionadas = [];
    this.empresasSector = [];
    this.numeroResultados = 0;
    this.pagina = 0;
  }
}
