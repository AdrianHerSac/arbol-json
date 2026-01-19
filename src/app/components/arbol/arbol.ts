import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-arbol',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './arbol.html'
})
export class ArbolComponent implements OnInit {
  private http = inject(HttpClient);

  datosArbol = signal<any[]>([]);

  ccaaSeleccionada: any = null;
  provSeleccionada: any = null;
  poblacionSeleccionada: any = null;

  ngOnInit() {
    this.http.get<any[]>("https://raw.githubusercontent.com/frontid/ComunidadesProvinciasPoblaciones/refs/heads/master/arbol.json")
      .subscribe(data => {
        this.datosArbol.set(data);
      });
  }

  onCcaaChange() {
    this.provSeleccionada = null;
    this.poblacionSeleccionada = null;
  }

  onProvChange() {
    this.poblacionSeleccionada = null;
  }
}
