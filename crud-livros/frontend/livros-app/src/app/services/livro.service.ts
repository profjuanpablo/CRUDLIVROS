import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { Livro } from '../models/livro';

@Injectable({
  providedIn: 'root'
})

export class LivroService {

  // URL DA API
  private api = 'http://localhost:5182/api/livros';

  constructor(private http: HttpClient)
  {

  }

  // GET
  listar(): Observable<Livro[]>
  {
    return this.http.get<Livro[]>(this.api);
  }

  // POST
  adicionar(livro: Livro)
  {
    return this.http.post(this.api, livro);
  }

  // PUT
  atualizar(id: number, livro: Livro)
  {
    return this.http.put(`${this.api}/${id}`, livro);
  }

  // DELETE
  remover(id: number)
  {
    return this.http.delete(`${this.api}/${id}`);
  }
}
