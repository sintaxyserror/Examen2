// === IMPORTS NECESARIOS PARA POKÉMON ===
import { Component } from '@angular/core';
import { CarruselComponent } from "../../components/carrusel/carrusel.component";  // Componente hijo para navegación
import { ApiexamenService } from "../../services/apiexamen.service";              // Servicio para llamadas a la API de Pokémon
import { max } from 'rxjs';

@Component({
  selector: 'app-ejercicio3',
  imports: [CarruselComponent],  // Componente hijo que usa
  templateUrl: './ejercicio3.component.html',
  styleUrl: './ejercicio3.component.css'
})
export class Ejercicio3Component {
// === INYECCIÓN DE DEPENDENCIAS ===
public constructor(private apiExamenService: ApiexamenService) { }

// === VARIABLES DE CONFIGURACIÓN ===
public maximo: number = 10;        // Número máximo de pokémon por página
public pagina: number = 0;         // Página actual (base 0 para la API de Pokémon)

// === ARRAYS Y CONTADORES ===
public array: { name: string, image: string }[] = [];  // Array de pokémon para mostrar en el carrusel
contador: number = 0;              // Índice del pokémon actual en el carrusel
contadorPaginas: number = 0;       // Contador de páginas actual
maximoPaginas: number = 42;        // Máximo de páginas calculado dinámicamente


  // === MÉTODO PRINCIPAL PARA OBTENER POKÉMON ===
  /**
   * Método que obtiene pokémon de la API
   * 1. Llama al servicio con la página actual
   * 2. Procesa la respuesta para extraer nombre e imagen
   * 3. Calcula el máximo de páginas disponibles
   */
  public getResponse(): void {
    this.apiExamenService.getPokemon(this.pagina).subscribe(element => {
      console.log(element);
      
      // Procesar cada pokémon de la respuesta
      element.results.forEach((pokemon: any) => {
        console.log(pokemon);
        
        // Calcular máximo de páginas basado en total de pokémon (1302) dividido por máximo por página
        this.maximoPaginas = 1302/ this.maximo;
        
        // Agregar pokémon al array para mostrar
        this.array.push({
          name: pokemon.name || 'Unknown',  // Nombre del pokémon
          // Construir URL de imagen usando el ID extraído de la URL del pokémon
          image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.url.split('/')[6]}.png`
        });
      });
    });
  }


// === VARIABLE DE CONTROL DE PÁGINA ===
currentPage: number = 1;  // Página actual para control interno

// === MÉTODO PARA CAMBIAR DE PÁGINA ===
/**
 * Método que se ejecuta cuando el carrusel emite un cambio de página
 * @param paginaSiguiente - Número de la nueva página a cargar
 */
public paginaSiguienteEpisodios(paginaSiguiente: number) {
  this.pagina = paginaSiguiente + 1;  // Actualizar página (convertir de base 0 a base 1)
  this.array = [];                    // Limpiar array de pokémon anteriores
  this.getResponse();                 // Cargar nuevos pokémon
}

// === MÉTODO DE INICIALIZACIÓN ===
/**
 * Método que se ejecuta al cargar el componente
 * Carga los primeros pokémon automáticamente
 */
public ngOnInit(): void {
  this.getResponse();  // Cargar pokémon iniciales
}

}

