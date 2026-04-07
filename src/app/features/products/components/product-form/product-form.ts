import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../../../core/services/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import type { NzSizeLDSType } from 'ng-zorro-antd/core/types';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzButtonModule } from 'ng-zorro-antd/button';
@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzInputModule,
    NzInputNumberModule,
    NzFormModule,
    NzButtonModule,
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})

export class ProductForm implements OnInit {
  readonly size = signal<NzSizeLDSType>('default');

  data = signal({ name: '', price: 0, quantity: 0 });
  id: number | null = null;

  private s = inject(Product);
  private route = inject(ActivatedRoute);
  private r = inject(Router);

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id')
      ? +this.route.snapshot.paramMap.get('id')!
      : null;

    if (this.id) {
      const product = this.s.getById(this.id);
      if (product) {
        this.data.set({ ...product });
      } else {
        console.warn('Product not found in local cache');
      }
    }
  }

  save() {
    const currentData = this.data();

    if (this.id) {
      this.s.update(this.id, currentData);
    } else {
      this.s.add(currentData);
    }

    this.r.navigate(['/']);
  }
}
