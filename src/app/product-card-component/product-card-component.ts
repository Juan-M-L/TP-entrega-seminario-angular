import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Product {
  id: number;
  name: string;
  movement: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card-component.html',
  styleUrls: ['./product-card-component.css']
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
}