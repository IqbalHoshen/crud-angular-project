import { Component, OnInit } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { Product } from '../../../../core/services/product';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzTableModule } from 'ng-zorro-antd/table';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, NzButtonModule, NzDividerModule, NzTableModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  list: any[] = [];

  constructor(
    private s: Product,
    private r: Router,
  ) {}

  ngOnInit() {
    this.s.load();
    this.list = this.s.getAll();
  }

  add() {
    this.r.navigate(['/form']);
  }
  edit(id: number) {
    this.r.navigate(['/form', id]);
  }
  del(id: number) {
    this.s.delete(id);
    this.list = this.s.getAll();
  }
}
