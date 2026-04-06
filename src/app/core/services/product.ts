import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Product {
  private url = environment.apiUrl + '/product';

  products: any[] = [];

  constructor(private http: HttpClient) {}

  load() {
    this.http.get<any[]>(this.url).subscribe((data) => {
      this.products = data;
    });
  }

  getAll() {
    return this.products;
  }


  getById(id: number) {
  return this.http.get<any>(`${this.url}/${id}`);
}

  add(p: any) {
  this.http.post<any>(this.url, p).subscribe(
    (res) => {
      console.log('Product added successfully', res);
      this.products.push(res);
    },
    (err) => {
      console.error('Error adding product', err);
    }
  );
}

  update(p: any) {
  this.http.put<any>(`${this.url}/${p.id}`, p).subscribe(
    (res) => {
      console.log('Product updated successfully', res);
      // update local array
      const i = this.products.findIndex((x) => x.id === p.id);
      if (i !== -1) this.products[i] = p;
    },
    (err) => {
      console.error('Error updating product', err);
    }
  );
}

  delete(id: number) {
  this.http.delete(`${this.url}/${id}`).subscribe(
    () => {
      console.log('Product deleted successfully');
      // remove from local array
      this.products = this.products.filter((p) => p.id !== id);
    },
    (err) => {
      console.error('Error deleting product', err);
    }
  );
}
}
