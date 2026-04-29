import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DepartamentoModel }  from "../models/departamento.model";
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DepartamentoService {
  private http = inject(HttpClient);
  private url = "https://jsonplaceholder.typicode.com/todos";

  get(): Observable<DepartamentoModel[]> {
    return this.http.get<DepartamentoModel[]>(this.url).pipe(
      catchError(erro => {
        console.log("Erro ao buscar departamentos:", erro);
        return throwError(() => new Error("Erro ao buscar departamentos."));
      })
    );
  }
}