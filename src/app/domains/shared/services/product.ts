import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductModel } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);


  constructor() { }


getProducts(): Observable<ProductModel[]> {
  return this.http.get<ProductModel[]>('https://api.escuelajs.co/api/v1/products')
}



}
