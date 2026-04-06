import { Component, OnInit, signal } from '@angular/core';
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
  imports: [CommonModule, FormsModule, NzInputModule, NzInputNumberModule, NzFormModule, NzButtonModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm implements OnInit {
  readonly size = signal<NzSizeLDSType>('default');

  data: any = { name: '', price: 0, quantity: 0 };
  id: any;

  constructor(
    private s: Product,
    private route: ActivatedRoute,
    private r: Router,
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.data = { ...this.s.getById(+this.id) };
      console.log('Loaded product for editing:', this.data);  
    }
  }

  save() {
    if (this.id) {
      this.s.update({ id: +this.id, ...this.data });
    } else {

      this.s.add(this.data);
    }
    this.r.navigate(['/']);
  }
}
