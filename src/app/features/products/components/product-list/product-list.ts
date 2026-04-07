import { Component, OnInit, inject, signal } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzTableModule } from 'ng-zorro-antd/table';
import { Product } from '../../../../core/services/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, NzButtonModule, NzDividerModule, NzTableModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  private s = inject(Product);
  private r = inject(Router);

  list = this.s.getAll();

  ngOnInit() {
    this.s.load();
  }

  add() {
    this.r.navigate(['/form']);
  }

  edit(id: number) {
    this.r.navigate(['/form', id]);
  }

  del(id: number) {
    if (confirm('Delete this product?')) {
      this.s.delete(id);
    }
  }
}
