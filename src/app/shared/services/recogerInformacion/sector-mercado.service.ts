import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { respuestaSector } from '../../modells/respuestaSector-interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { environment } from '../../../../environments/environments';
import { MapPaisesIndustriasSectores } from '../../modells/mapPaisesIndustriasSectores';

@Injectable({
  providedIn: 'root'
})
export class SectorMercadoService {

  constructor(private http: HttpClient) { }

  recogerEmpresasPorSector(sector: string, pagina: number = 0): Observable<respuestaSector[]> {
    const headers = new HttpHeaders({ sector, page: pagina.toString() });
    return this.http.get<respuestaSector[]>(`${environment.BaseApiUrl}sector/individual`, { headers });
  }
  recogerEmpresasPorPais(pais: string, pagina: number = 0): Observable<respuestaSector[]> {
    const headers = new HttpHeaders({ pais, page: pagina.toString() });
    return this.http.get<respuestaSector[]>(`${environment.BaseApiUrl}sector/pais`, { headers });
  }
  recogerEmpresasPorBolsa(bolsa: string, pagina: number = 0): Observable<respuestaSector[]> {
    const headers = new HttpHeaders({ bolsa, page: pagina.toString() });
    return this.http.get<respuestaSector[]>(`${environment.BaseApiUrl}sector/bolsa`, { headers });
  }

  recogerEmpresasPorPaisSector(sector: string, pais: string, pagina: number = 0,): Observable<respuestaSector[]> {
    const headers = new HttpHeaders({
      pais, sector, page: pagina.toString()
    });
    return this.http.get<respuestaSector[]>(`${environment.BaseApiUrl}sector/consulta`, { headers })

  }

  recogerEmpresasPorIndustria(industria: string, pagina: number = 0): Observable<respuestaSector[]> {
    const headers = new HttpHeaders({
      industria: industria,
      page: pagina.toString()
    })
    return this.http.get<respuestaSector[]>(`${environment.BaseApiUrl}sector/industria`, { headers })
  }

  contarNumeroResultados(sector: string, pais: string, bolsa: string, industria: string): Observable<number> {
    const headers = new HttpHeaders({
      pais, sector, bolsa, industria
    });
    return this.http.get<number>(`${environment.BaseApiUrl}sector/contar`, { headers })
  }

  contarNumeroResultadosAvanzado(paises: string[], sectores: string[], industrias: string[]) {
    const headers = new HttpHeaders({
      paises, sectores, industrias
    });
    return this.http.get<number>(`${environment.BaseApiUrl}consulta/count`, { headers })
  }
  recogerConsultaPaisSectorIndustria(
    sectores: string[],
    paises: string[],
    industrias: string[],
    pagina: number = 0,
    ordenarPor: string,
    direccionOrden: string
  ): Observable<respuestaSector[]> {

    const headers = new HttpHeaders({
      paises: paises.join(','),           // ✅ Enviar como texto
      sectores: sectores.join(','),       // ✅
      industrias: industrias.join(','),   // ✅
      ordenarPor: ordenarPor || '',
      direccionOrden: direccionOrden || '',
      page: pagina.toString()
    });

    console.log("📤 Enviando headers:", headers.keys().map(k => [k, headers.get(k)]));

    return this.http.get<respuestaSector[]>(
      `${environment.BaseApiUrl}consulta/extendida`,
      { headers } // ✅ Asegúrate de pasarlos correctamente
    );
  }
  recogerListaDatos() {
    return this.http.get<MapPaisesIndustriasSectores>(`${environment.BaseApiUrl}consulta/lista-datos`)
  }

}
