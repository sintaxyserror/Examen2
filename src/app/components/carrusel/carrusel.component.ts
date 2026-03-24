// === IMPORTS NECESARIOS PARA EL COMPONENTE CARRUSEL ===
import { Component } from '@angular/core';
import { Input } from '@angular/core';     // Para recibir datos del componente padre
import { Output } from '@angular/core';    // Para enviar eventos al componente padre
import { EventEmitter } from '@angular/core';  // Para crear eventos personalizados

@Component({
  selector: 'app-carrusel',
  imports: [],
  templateUrl: './carrusel.component.html',
  styleUrl: './carrusel.component.css'
})
export class CarruselComponent {

  // === PROPIEDADES DE ENTRADA (@Input) ===
  // Estas propiedades reciben datos del componente padre
  @Input() array: { name: string, image: string }[] = [];  // Array de personajes para mostrar
  @Input() contador: number = 0;                           // Índice del personaje actual
  @Input() contadorPaginas: number = 0;                    // Contador de páginas actual
  @Input() maximoPaginas: number = 0;                      // Máximo de páginas disponibles
  
  // === EVENTOS DE SALIDA (@Output) ===
  // Estos eventos envían información al componente padre
  @Output() paginaSiguiente: EventEmitter<number> = new EventEmitter<number>();      // Emite cuando cambia de página
  @Output() personajeCambiado: EventEmitter<number> = new EventEmitter<number>();    // Emite cuando cambia de personaje
  @Output() mostrarEpisodios: EventEmitter<boolean> = new EventEmitter<boolean>();   // Emite para mostrar episodios

// === MÉTODO PARA ACTIVAR LA VISTA DE EPISODIOS ===
/**
 * Método que activa la visualización de episodios
 * Emite true al componente padre para mostrar los episodios
 */
public cambiarEpisodios(): void {
  this.mostrarEpisodios.emit(true);  // Notificar al padre que muestre los episodios
}


  // === MÉTODO PARA NAVEGAR AL SIGUIENTE PERSONAJE ===
  /**
   * Método que se ejecuta al presionar botón "siguiente personaje"
   * Implementa navegación circular (vuelve al primero después del último)
   */
  public siguientePersonaje(): void {
    if (this.contador < this.array.length - 1) {
      this.contador++;                        // Incrementar si no es el último
      console.log(this.contador);
    } else if (this.contador === this.array.length - 1) {
      this.contador = 0;                      // Volver al primero si es el último
    }
     this.personajeCambiado.emit(this.contador);  // Notificar al padre el cambio
  }

  // === MÉTODO PARA NAVEGAR AL PERSONAJE ANTERIOR ===
  /**
   * Método que se ejecuta al presionar botón "personaje anterior"
   * Implementa navegación circular (va al último desde el primero)
   */
  public anteriorPersonaje(): void {
    if (this.contador > 0) {
      this.contador--;                        // Decrementar si no es el primero
    } else if (this.contador === 0) {
      this.contador = this.array.length - 1;  // Ir al último si es el primero
    }
     this.personajeCambiado.emit(this.contador);  // Notificar al padre el cambio
  }
  // === MÉTODO PARA NAVEGAR A LA SIGUIENTE PÁGINA ===
  /**
   * Método que se ejecuta al presionar botón "siguiente página"
   * Implementa navegación circular entre páginas de personajes
   */
  public siguientePagina(): void {
    if (this.contadorPaginas < this.maximoPaginas - 1) {
      this.contadorPaginas++;                 // Incrementar si no es la última página
    } else if (this.contadorPaginas === this.maximoPaginas - 1) {
      this.contadorPaginas = 0;               // Volver a la primera si es la última
    }
    this.paginaSiguiente.emit(this.contadorPaginas);  // Notificar al padre el cambio
  }

  // === MÉTODO PARA NAVEGAR A LA PÁGINA ANTERIOR ===
  /**
   * Método que se ejecuta al presionar botón "página anterior"
   * Implementa navegación circular entre páginas de personajes
   */
  public anteriorPagina(): void {
    if (this.contadorPaginas > 0) {
      this.contadorPaginas--;                 // Decrementar si no es la primera página
    }else if (this.contadorPaginas === 0) {
      this.contadorPaginas = this.maximoPaginas - 1;  // Ir a la última si es la primera
    }
    this.paginaSiguiente.emit(this.contadorPaginas);  // Notificar al padre el cambio
  }

}
