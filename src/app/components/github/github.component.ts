import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';

/**
 * Componente hijo GithubComponent - Visualización de perfiles de usuarios de GitHub
 * Recibe datos del componente padre y permite visualizar información detallada de usuarios
 * Funcionalidades principales:
 * - Mostrar lista de usuarios de GitHub
 * - Ampliar información detallada de un usuario específico
 * - Modal/vista ampliada con nombre y avatar del usuario
 * - Cerrar vista ampliada
 */
@Component({
  selector: 'app-github',
  imports: [],
  templateUrl: './github.component.html',
  styleUrl: './github.component.css'
})
export class GithubComponent {
  
  // === PROPIEDADES DE ENTRADA (FROM PARENT) ===
  
  /** Petición o término de búsqueda recibido del componente padre */
  @Input() peticion: string = '';
  
  /** Array de datos de usuarios recibido del componente padre */
  @Input() data: { name: string, imagen: string }[] = [];
  
  /** Cadena relacionada con perfiles (no utilizada actualmente) */
  @Input() perfiles: string = '';

  // === PROPIEDADES LOCALES DEL COMPONENTE ===
  
  /** Nombre del usuario seleccionado para vista ampliada */
  nombre: string = '';
  
  /** URL de la foto/avatar del usuario seleccionado */  /** URL de la foto/avatar del usuario seleccionado */
  foto: string = '';
  
  /** Flag que controla si la vista ampliada está activa */
  ampliar : boolean = false;

  // === MÉTODOS DEL COMPONENTE ===
  
  /**
   * Método que se ejecuta al hacer clic en un usuario de la lista
   * Extrae la información del usuario y activa la vista ampliada
   * @param item Objeto con datos del usuario (name, imagen)
   */
  public getInfo(item: any) {
    // Extraer información del usuario seleccionado
    this.foto = item.imagen;    // URL del avatar
    this.nombre = item.name;    // Nombre de usuario
    
    // Activar vista ampliada/modal
    this.ampliar = true;
  }

  /**
   * Método para cerrar la vista ampliada/modal
   * Desactiva el flag que controla la visibilidad de la vista detallada
   */
  public cerrar() {
    this.ampliar = false;
  }

}
