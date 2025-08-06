import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment.development';
import { sistema } from '../models/sistema';
import { response } from '../models/response';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SistemaService {

  private apiUrl = `${environment.UrlApi}/Sistemas`

  constructor(private http: HttpClient) { }

  RecuperarSistemas(): Observable<response<sistema[]>>{
    return this.http.get<response<sistema[]>>(this.apiUrl);
  }
}
