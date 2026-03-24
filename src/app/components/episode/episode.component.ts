// === IMPORTS NECESARIOS PARA EL COMPONENTE EPISODE ===
import { Component, OnInit } from '@angular/core';
import { Input } from '@angular/core';     // Para recibir datos del componente padre
import { Output } from '@angular/core';    // Para enviar eventos al componente padre
import { EventEmitter } from '@angular/core';  // Para crear eventos personalizados

@Component({
  selector: 'app-episode',
  imports: [],
  templateUrl: './episode.component.html',
  styleUrl: './episode.component.css'
})
export class EpisodeComponent implements OnInit {
  // === PROPIEDADES DE ENTRADA (@Input) ===
  // Estas propiedades reciben datos del componente padre
  @Input() name: string = '';                    // Nombre del episodio (ej: "Pilot")
  @Input() air_date: string = '';                // Fecha de emisión (ej: "December 2, 2013")
  @Input() episode: string = '';                 // Código del episodio (ej: "S01E01")
  @Input() totalEpisodios: number = 0;           // Total de episodios que tiene el personaje
  @Input() indiceActual: number = 0;             // Índice del episodio que se está mostrando
  @Input() mostrarEpisodios: boolean = false;    // Control de visibilidad de los episodios

  // === EVENTOS DE SALIDA (@Output) ===
  // Estos eventos envían información al componente padre
  @Output() cambioEpisodio: EventEmitter<number> = new EventEmitter<number>();      // Emite cuando se cambia de episodio
  @Output() paginaSiguiente: EventEmitter<number> = new EventEmitter<number>();     // Evento de paginación (legacy)
  
  // === VARIABLES LOCALES ===
  contador: number = 0;        // Contador local (legacy, no se usa actualmente)
  maximoPaginas: number = 3;   // Máximo de páginas (legacy, no se usa actualmente)
  // === MÉTODO PARA NAVEGAR AL SIGUIENTE EPISODIO ===
  /**
   * Método que se ejecuta al presionar el botón "SIGUIENTE"
   * Verifica que no sea el último episodio antes de emitir el evento
   */
  public siguientePagina(): void {
    // Verificar que NO estemos en el último episodio
    if (this.indiceActual < this.totalEpisodios - 1) {
      // Emitir evento al padre con el nuevo índice (índice actual + 1)
      this.cambioEpisodio.emit(this.indiceActual + 1);
    }
    // Si ya es el último episodio, no hace nada
  }

  // === MÉTODO PARA NAVEGAR AL EPISODIO ANTERIOR ===
  /**
   * Método que se ejecuta al presionar el botón "ANTERIOR"
   * Verifica que no sea el primer episodio antes de emitir el evento
   */
  public anteriorPagina(): void {
    // Verificar que NO estemos en el primer episodio
    if (this.indiceActual > 0) {
      // Emitir evento al padre con el nuevo índice (índice actual - 1)
      this.cambioEpisodio.emit(this.indiceActual - 1);
    }
    // Si ya es el primer episodio, no hace nada
  }    // === MÉTODO DE INICIALIZACIÓN ===
    /**
     * Método que se ejecuta cuando el componente se inicializa
     * Útil para debugging - muestra qué datos recibió el componente
     */
    ngOnInit() {
    console.log('EpisodeComponent recibió:', {
      name: this.name,           // Nombre del episodio
      air_date: this.air_date,   // Fecha de emisión
      episode: this.episode      // Código del episodio
    });
  }
}
