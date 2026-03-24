import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Github } from '../models/github.interface';
import { RickandMorty } from '../models/rick.interface';
import { Pokemon } from '../models/pokemon.interface';
import { Episodios } from '../models/episodios.interface';

@Injectable({
  providedIn: 'root'
})
export class ApiexamenService {

  constructor(private http: HttpClient) { }

  public getData(palabra: string): Observable<Github> {
    return this.http.get<Github>(`https://api.github.com/search/users?q=${palabra}`);
  }

  public getRickAndMorty(numer:string): Observable<RickandMorty> {
    return this.http.get<RickandMorty>(`https://rickandmortyapi.com/api/character?page=${numer}`);
  }

  public getEpisodes(url: any): Observable<Episodios> {
    return this.http.get<Episodios>(url);
  }

  public getPokemon(pagina:number): Observable<Pokemon> {
    return this.http.get<Pokemon>(`https://pokeapi.co/api/v2/pokemon?offset=${pagina * 10}&limit=10`);
  }
}
