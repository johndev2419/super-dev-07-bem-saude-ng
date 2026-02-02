import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { RecepcionistaCriarRequestModel, RecepcionistaEditarRequestModel, RecepcionistaPesquisaRequestModel, RecepcionistaResponseModel } from '../models/recepcionista.models';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/enviroment';

@Injectable({
  providedIn: 'root',
})
export class RecepcionistaService {

  private httpClient = inject(HttpClient)

  getAll(): Observable<RecepcionistaResponseModel[]>{
    const url = `${environment.apiUrl}/recepcionistas`;
    return this.httpClient.get<RecepcionistaResponseModel[]>(url);

  }


  create(form: RecepcionistaCriarRequestModel): Observable<RecepcionistaResponseModel>{
    const url = `${environment.apiUrl}/recepcionistas`;
    return this.httpClient.post<RecepcionistaResponseModel>(url,form);

  }

  update(id:string, form : RecepcionistaEditarRequestModel): Observable<RecepcionistaResponseModel>{
    const url = `${environment.apiUrl}/recepcionistas/${id}`
    return this.httpClient.put<RecepcionistaResponseModel>(url,form);
  }


  getById(id: string): Observable<RecepcionistaPesquisaRequestModel>{
    const url = `${environment.apiUrl}/recepcionistas/${id}`;
    return this.httpClient.get<RecepcionistaPesquisaRequestModel>(url);
  }


  delete(id: string ): Observable<void> {
    const url = `${environment.apiUrl}/recepcionistas/${id}`;
    return this.httpClient.delete<void>(url); 
  }


}




// crud:
//  GET/PACIENTES  => BUSCAR TODOS
//  POST/PACIENTES  CADASTRAR
//  DELETE/ PACIENTES{ID} DELETAR POR ID
//  GET /PACIENTES{ID} BUSCAR POR ID 
// PUT /PACIENTES{ID} ATUALIZAR

