import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  http=inject(HttpClient);
  api=environment.apiUrl;
  register(){
    const url =this.api;
    return this.http.get(url);
  }
}
