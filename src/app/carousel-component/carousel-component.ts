import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../product-card-component/product-card-component';


@Component({
  selector: 'app-carousel-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel-component.html',
  styleUrls: ['./carousel-component.css']
})
export class CarouselComponent {
  slides: Product[] = [
    { id: 1, name: 'Rolex Submariner', movement: 'Automático, 40mm', price: 10000, image: 'Rolex-mobile-banner.jpg' },
    { id: 2, name: 'Rolex Submariner', movement: 'Automático, 40mm', price: 10000, image: 'Rolex-mobile-banner.jpg' },
    { id: 3, name: 'Rolex Submariner', movement: 'Automático, 40mm', price: 10000, image: 'Rolex-mobile-banner.jpg' },
  ];
}