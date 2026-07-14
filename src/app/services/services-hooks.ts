import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { categoryResponse, ProductResponse } from '../model';

@Service()
export class ServicesHooks {
  private http = inject(HttpClient);
  private baseUrl = 'https://shopapi.stepacademy.ge/api';

  getCategories(): Observable<categoryResponse> {
    return this.http.get<categoryResponse>(`${this.baseUrl}/categories`);
  }

  getProducts(): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.baseUrl}/products`);
  }
}
