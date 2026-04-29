import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { CargoModel } from "../models/cargo.model";
import { catchError,Observable,throwError } from "rxjs";

@Injectable ({providedIn:"root"})
export class CargoService {
    private http=inject(HttpClient);
    private url= "http://jsonplaceholder.typicode.com/posts";

   get():Observable<CargoModel[]>{
    return this.http.get<CargoModel[]>(this.url).pipe(
        catchError(Error=>{
            console.log("Erro ao buscar cargo:",Error);
            return throwError(()=>Error("Error ao buscar cargo."));
        })
    )
   }

}