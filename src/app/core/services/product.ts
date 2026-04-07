import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Product {
  private url = environment.apiUrl + '/product';

  private products = signal<any[]>([]);
  readonly products$ = this.products.asReadonly();



  constructor(private http: HttpClient) {}

  load() {
    this.http.get<any[]>(this.url).subscribe({
      next: (res) => this.products.set(res),
      error: (err) => console.error('Failed to load products', err),
    });
  }

  getAll() {
    return this.products$;
  }

  getById(id: number) {
    return this.products().find((p) => p.oid === id);
  }

  delete(id: number) {
    this.http.delete(`${this.url}/${id}`).subscribe({
      next: () => {
        this.products.update((list) => list.filter((p) => p.oid !== id));
      },
      error: (err) => console.error('Delete failed', err),
    });
  }

  add(data: any) {
    this.http.post(this.url, data).subscribe({
      next: (res: any) => {
        this.products.update((list) => [...list, res]);
      },
      error: (err) => console.error('Add failed', err),
    });
  }

  update(id: number, data: any) {
    data.quantity =
      typeof data.quantity === 'number'
        ? Math.floor(data.quantity)
        : isNaN(Number(data.quantity))
          ? 0
          : Math.floor(Number(data.quantity));

    data.price =
      typeof data.price === 'number'
        ? Number(data.price.toFixed(2))
        : isNaN(Number(data.price))
          ? 0
          : Number(parseFloat(data.price).toFixed(2));

    if (data.quantity < 0) data.quantity = 0;
    if (data.price < 0) data.price = 0;
    this.http.put(`${this.url}/${id}`, data).subscribe({
      next: (res: any) => {
        this.products.update((list) => list.map((p) => (p.oid === id ? res : p)));
      },
      error: (err) => console.error('Update failed', err),
    });
  }
}
