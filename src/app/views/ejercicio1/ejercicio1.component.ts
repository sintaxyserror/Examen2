import { Component } from '@angular/core';
import { ApiexamenService } from '../../services/apiexamen.service';
import { GithubComponent } from '../../components/github/github.component';

/**
 * Componente para el ejercicio 1 - Búsqueda de usuarios de GitHub
 * Permite buscar usuarios en GitHub y mostrar sus perfiles
 * Funcionalidades principales:
 * - Búsqueda de usuarios por nombre/término
 * - Filtrado de resultados por coincidencia de inicio de palabra
 * - Limitación de resultados mostrados (máximo 6)
 * - Comunicación con componente hijo GithubComponent
 */
@Component({
  selector: 'app-ejercicio1',
  imports: [GithubComponent],
  templateUrl: './ejercicio1.component.html',
  styleUrl: './ejercicio1.component.css'
})
export class Ejercicio1Component {
  
  /**
   * Constructor del componente
   * @param apiExamenService Servicio para realizar consultas a la API de GitHub
   */
  public constructor(private apiExamenService: ApiexamenService) { }
  
  // === PROPIEDADES DEL COMPONENTE ===
  
  /** Cadena de texto para la petición (actualmente no utilizada) */
  public peticion: string = " ";
  
  /** Número máximo de usuarios a mostrar en los resultados */
  public max: number = 6;
    /** Array que almacena los usuarios encontrados con nombre e imagen */
  public array: {name: string, imagen: string}[] = [];
  
  /** Palabra o término de búsqueda actual (por defecto 'angular') */
  public palabra: string = 'angular';

  // === MÉTODOS PRINCIPALES ===
  
  /**
   * Método que establece una nueva palabra de búsqueda y ejecuta la consulta
   * Reinicia el array de resultados y realiza una nueva búsqueda
   * @param peticion Nueva palabra o término a buscar
   */
  public setPeticion(peticion: string): void {
    // Actualizar la palabra de búsqueda
    this.palabra = peticion;
    
    // Limpiar resultados anteriores
    this.array = [];
    
    // Ejecutar nueva búsqueda
    this.getResponse();
  }
  
  /**
   * Método principal que consulta la API de GitHub para buscar usuarios
   * Filtra los resultados por coincidencia de inicio de palabra y limita a max usuarios
   * Procesa la respuesta y almacena nombre e imagen de avatar de cada usuario
   */
  public getResponse(): void {
    this.apiExamenService.getData(this.palabra).subscribe(element => {
      console.log(element);
      
      // Procesar cada elemento de la respuesta
      element.items?.forEach(item => {
        // Verificar que no excedamos el máximo y que el login coincida con el inicio de la palabra buscada
        if(this.array.length < this.max && item.login?.toLocaleLowerCase().startsWith(this.palabra.toLowerCase())) {
          this.array.push({
            name: item.login || '',           // Nombre de usuario de GitHub
            imagen: item?.avatar_url || ''    // URL del avatar del usuario
          });
        }
      });
      
      console.log(this.array);
    });
  }
  
  /**
   * Método de inicialización del componente
   * Se ejecuta después de que Angular inicializa las propiedades del componente
   * Realiza la búsqueda inicial con la palabra por defecto
   */
  ngOnInit(): void {
    this.getResponse();
  }

}
