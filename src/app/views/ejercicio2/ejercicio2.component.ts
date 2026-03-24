// === IMPORTS NECESARIOS ===
import { Component } from '@angular/core';
import { ApiexamenService } from '../../services/apiexamen.service';  // Servicio para llamadas a la API
import { HttpClient } from '@angular/common/http';
import { CarruselComponent } from "../../components/carrusel/carrusel.component";  // Componente hijo para navegación
import { EpisodeComponent } from "../../components/episode/episode.component";    // Componente hijo para episodios
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-ejercicio2',
  imports: [CarruselComponent, EpisodeComponent],  // Componentes hijos que usa
  templateUrl: './ejercicio2.component.html',
  styleUrl: './ejercicio2.component.css'
})
export class Ejercicio2Component {
 // === INYECCIÓN DE DEPENDENCIAS ===
 public constructor(private apiExamenService: ApiexamenService) { }
 
 // === VARIABLES DE ESTADO ===
 // Arrays para almacenar datos
 array: {name: string, image: string, episodes: any []}[] = [];     // Personajes mostrados en el carrusel
 arrayEpisodios: {name: string, air_date: string, episode: string}[] = [];  // Información del episodio actual
 arrayEpisodes: any[] = [];  // URLs de todos los episodios de cada personaje
 
 // Variables de control de navegación
 pagina: number = 1;              // Página actual de personajes (1-42)
 contador: number = 0;            // Índice del personaje actual (0-19)
 contadorPaginas: number = 0;     // Contador para páginas (no usado actualmente)
 maximoPaginas: number = 42;      // Total de páginas disponibles en la API
 
 // Variables específicas para episodios
 episodios: string = '';                    // URL del episodio actual que se está mostrando
 indiceEpisodioActual: number = 0;          // Índice del episodio actual del personaje (0-N)
 
 // Variable de control de visibilidad
 cambiar: boolean = false;        // Controla si mostrar o no los episodios

 // === MÉTODO PRINCIPAL PARA CARGAR PERSONAJES ===
 /**
  * Método que obtiene los personajes de Rick and Morty de la API
  * 1. Carga los personajes de la página actual
  * 2. Extrae las URLs de episodios de cada personaje
  * 3. Carga automáticamente el primer episodio del primer personaje
  */
 public getRickAndMorty() {
   this.apiExamenService.getRickAndMorty(this.pagina.toString()).subscribe(response => {
    // PASO 1: Llenar array de personajes para mostrar en el carrusel
    response.results?.forEach(character => {
      this.array.push({
        name: character.name || 'Unknown',      // Nombre del personaje
        image: character.image || '',           // URL de la imagen
        episodes: character.episode || []       // Array de URLs de episodios
      })
    })
    
    // PASO 2: Extraer solo las URLs de episodios para navegación
    response.results?.map(character => {
      this.arrayEpisodes.push({
        episodes: character.episode || []       // Solo las URLs de episodios
      });
    });
    console.log(this.arrayEpisodes);
    
    // PASO 3: Cargar el primer episodio del primer personaje automáticamente
    if (this.arrayEpisodes.length > 0) {
      // Asegurar que el contador está en un rango válido
      this.contador = Math.min(this.contador, this.arrayEpisodes.length - 1);
      this.indiceEpisodioActual = 0; // Siempre empezar con el primer episodio
      
      // Verificar que el personaje actual tiene episodios antes de cargar
      if (this.arrayEpisodes[this.contador] && this.arrayEpisodes[this.contador].episodes.length > 0) {
        // Obtener la URL del primer episodio del primer personaje
        this.episodios = this.arrayEpisodes[this.contador].episodes[this.indiceEpisodioActual];
        
        // PASO 4: Cargar información detallada del episodio desde la API
        this.apiExamenService.getEpisodes(this.episodios).subscribe(response => {
          console.log(' respuesta que me interesa:', response);
          this.arrayEpisodios = []; // Limpiar array antes de llenarlo
          
          // La respuesta ES directamente el episodio (no tiene .results)
          this.arrayEpisodios.push({
            name: (response as any).name || 'Unknown',        // Nombre del episodio
            air_date: (response as any).air_date || '',       // Fecha de emisión
            episode: (response as any).episode || ''          // Código del episodio (ej: S01E01)
          });
          
          console.log('Episodios:', this.arrayEpisodios);
        });
      }
    }
   });
 } // === MÉTODO PARA CAMBIAR DE PERSONAJE ===
 /**
  * Método que se ejecuta cuando el carrusel emite un cambio de personaje
  * @param nuevoContador - Índice del nuevo personaje seleccionado
  */
 public actualizarPersonaje(nuevoContador: number) {
   this.contador = nuevoContador;           // Actualizar índice del personaje actual
   this.indiceEpisodioActual = 0;           // IMPORTANTE: Resetear a primer episodio del nuevo personaje
   
   // Verificar que tenemos episodios y que el índice es válido
   if (this.arrayEpisodes.length > 0 && this.contador < this.arrayEpisodes.length) {
     // Obtener la URL del primer episodio del nuevo personaje
     this.episodios = this.arrayEpisodes[this.contador].episodes[this.indiceEpisodioActual];
     
     // Cargar información detallada del primer episodio del nuevo personaje
     this.apiExamenService.getEpisodes(this.episodios).subscribe(response => {
       console.log('Episodio actualizado:', response);
       this.arrayEpisodios = []; // Limpiar array antes de llenarlo
       
       // Guardar información del episodio (response ES directamente el episodio)
       this.arrayEpisodios.push({
         name: (response as any).name || 'Unknown',        // Nombre del episodio
         air_date: (response as any).air_date || '',       // Fecha de emisión
         episode: (response as any).episode || ''          // Código del episodio
       });
     });
   }
 }  // === MÉTODO DE INICIALIZACIÓN ===
  /**
   * Método que se ejecuta al cargar el componente
   * Inicializa todas las variables y carga los datos iniciales
   */
  public ngOnInit() {
  // Inicializar variables de estado
  this.pagina = 1;                    // Empezar en la primera página
  this.contador = 0;                  // Empezar con el primer personaje
  this.indiceEpisodioActual = 0;      // Empezar con el primer episodio
  
  // Limpiar todos los arrays (por seguridad)
  this.array = [];                    // Array de personajes
  this.arrayEpisodes = [];            // Array de URLs de episodios
  this.arrayEpisodios = [];           // Array de información de episodios
  
  // Cargar datos iniciales
  this.getRickAndMorty();             // Llamar método principal para cargar datos
 }// === MÉTODO PARA CAMBIAR DE PÁGINA ===
/**
 * Método que se ejecuta cuando el carrusel emite un cambio de página
 * @param paginaSiguiente - Número de la nueva página a cargar
 */
public paginaSiguiente(paginaSiguiente: number) {
  this.pagina = paginaSiguiente + 1;       // Actualizar número de página (API usa base 1)
  
  // IMPORTANTE: Limpiar todos los arrays para evitar mezclar datos
  this.array = [];                         // Limpiar personajes de página anterior
  this.arrayEpisodes = [];                 // Limpiar episodios de página anterior
  this.arrayEpisodios = [];                // Limpiar información de episodios mostrada
  
  // IMPORTANTE: Resetear todos los contadores para la nueva página
  this.contador = 0;                       // Empezar con el primer personaje de la nueva página
  this.indiceEpisodioActual = 0;           // Empezar con el primer episodio del primer personaje
  
  this.getRickAndMorty();                  // Cargar personajes de la nueva página
 }


 public getEpisodes() {
  this.apiExamenService.getEpisodes(this.currentPage.toString()).subscribe(response => {

  })
}
currentPage: number = 1;
public paginaSiguienteEpisodios(paginaSiguiente: number) {
  this.currentPage = paginaSiguiente + 1;
  this.array = [];
  this.getEpisodes();
}

// === MÉTODO PARA NAVEGAR ENTRE EPISODIOS ===
/**
 * Método que se ejecuta cuando el componente Episode emite un cambio de episodio
 * Permite navegar entre diferentes episodios del mismo personaje
 * @param nuevoIndice - Nuevo índice del episodio a mostrar
 */
public cambiarEpisodio(nuevoIndice: number) {
   this.indiceEpisodioActual = nuevoIndice;  // Actualizar índice del episodio actual
   
   // Verificar que tenemos datos válidos antes de proceder
   if (this.arrayEpisodes.length > 0 && this.contador < this.arrayEpisodes.length) {
     // Obtener la URL del episodio específico del personaje actual
     this.episodios = this.arrayEpisodes[this.contador].episodes[this.indiceEpisodioActual];
     
     // Cargar información detallada del nuevo episodio
     this.apiExamenService.getEpisodes(this.episodios).subscribe(response => {
       console.log('Episodio cambiado:', response);
       this.arrayEpisodios = []; // Limpiar array antes de llenarlo
       
       // Guardar nueva información del episodio
       this.arrayEpisodios.push({
         name: (response as any).name || 'Unknown',        // Nombre del episodio
         air_date: (response as any).air_date || '',       // Fecha de emisión
         episode: (response as any).episode || ''          // Código del episodio
       });
     });
   }
 }

 // === MÉTODO PARA CONTROL DE VISIBILIDAD ===
 /**
  * Método que controla si mostrar o no los episodios
  * @param event - boolean que indica si mostrar episodios
  */
 public cambiarEpisodios(event: boolean): void {
   this.cambiar = event;  // Actualiza la variable de control de visibilidad
 }

}
