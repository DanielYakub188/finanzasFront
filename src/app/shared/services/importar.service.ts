import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environments';

@Injectable({

  providedIn: 'root'
})

export class ImportarService {

  constructor(private http: HttpClient) { }

  sendImportCvs(selectedFile: File) {
    const formData = new FormData();
    formData.append('file', selectedFile);
    return this.http.post(`${environment.BaseApiUrl}excel/importar`, formData, {
      responseType: 'text'
    });
  }
}
