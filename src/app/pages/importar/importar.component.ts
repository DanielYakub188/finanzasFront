import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ImportarService } from '../../shared/services/importar.service';

@Component({
  selector: 'app-importar',
  standalone:true,
  imports:[CommonModule],
  templateUrl: './importar.component.html',
  styleUrls: ['./importar.component.scss']
})
export class ImportarComponent {

  selectedFile: File | null = null;
  showError = false;
  isDragOver = false;
  isLoading = false; // 🔹 Nueva variable para el overlay de carga
  terminado = false;
  error = false;
  constructor(private importarService: ImportarService) {}

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
    const file = event.dataTransfer?.files[0];
    if (file && file.name.endsWith('.xlsm')) {
      this.selectedFile = file;
      this.showError = false;
    } else {
      this.showError = true;
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file && file.name.endsWith('.xlsm')) {
      this.selectedFile = file;
      this.showError = false;
    } else {
      this.showError = true;
      this.selectedFile = null;
    }
  }

  uploadFile() {
    if (!this.selectedFile) {
      this.showError = true;
      return;
    }

    this.isLoading = true; // 🔹 Mostrar overlay de carga

    this.importarService.sendImportCvs(this.selectedFile).subscribe({
      next: (res) => {
        this.isLoading = false; // 🔹 Ocultar overlay
        this.terminado = true;
      },
      error: (err) => {
        console.error('Error al importar', err);
        this.isLoading = false; // 🔹 Ocultar overlay
        this.error = true;
      }
    });
  }
}